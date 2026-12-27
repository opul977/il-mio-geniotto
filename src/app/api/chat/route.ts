import { NextRequest, NextResponse, after } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import {
    supabase,
    isSupabaseConfigured,
    withTimeout,
    getItalianDateString,
    isAdminEmail,
    getClientIp,
} from "@/lib/supabase";
import { containsBadWords } from "@/lib/badwords";
import { generateGeniottoStream } from "@/lib/gemini";
import crypto from "crypto";

const SUPABASE_READ_TIMEOUT_MS = 2000;
const SUPABASE_WRITE_TIMEOUT_MS = 4000;
const DAILY_FREE_TOKENS = 10;

// Verifica il token mobile generato da /api/auth/login-app
function verifyMobileToken(token: string): { id: string; email: string } | null {
    try {
        const secret = process.env.NEXTAUTH_SECRET || "fallback-secret-12345";
        const [payload, signature] = token.split('.');
        if (!payload || !signature) return null;
        const expectedSig = crypto.createHmac('sha256', secret).update(payload).digest('base64');
        if (signature !== expectedSig) return null;
        return JSON.parse(Buffer.from(payload, 'base64').toString('utf-8'));
    } catch {
        return null;
    }
}

export async function POST(req: NextRequest) {
    try {
        const { message, image, images, level, history } = await req.json();

        // Normalizza elenco immagini (supporta sia array 'images' che singola 'image')
        const imageList: string[] = Array.isArray(images) && images.length > 0
            ? images.filter((img: unknown): img is string => typeof img === 'string' && img.length > 0)
            : (image && typeof image === 'string' && image.length > 0 ? [image] : []);

        // Controllo parolacce / profanity
        if (message && containsBadWords(message)) {
            return NextResponse.json({
                error: "Il tuo messaggio contiene parole non appropriate. Per favore, usa un linguaggio consono! 😇",
                code: "PROFANITY_DETECTED"
            }, { status: 400 });
        }

        const session = await getServerSession(authOptions);
        const apiKey = process.env.GEMINI_API_KEY;

        let userId: string | null = null;
        let userEmail: string | null = null;
        let guestIp: string | null = null;
        let currentTokens = DAILY_FREE_TOKENS;
        const now = new Date();

        // Controlla se arriva un MobileToken dall'app
        const authHeader = req.headers.get("authorization");
        if (!session?.user && authHeader?.startsWith("MobileToken ")) {
            const mobilePayload = verifyMobileToken(authHeader.slice(12));
            if (mobilePayload) {
                userId = mobilePayload.id;
                userEmail = mobilePayload.email;
            }
        }

        if (session?.user) {
            userId = (session.user as { id: string }).id;
            userEmail = (session.user as { email?: string }).email || null;
        }

        const isAdmin = isAdminEmail(userEmail);

        if (isAdmin) {
            currentTokens = 9999;
        } else {
            if (!userId) {
                guestIp = getClientIp(req.headers);
            }

            if (isSupabaseConfigured) {
                try {
                    const table = userId ? 'user_usage' : 'guest_usage';
                    const keyCol = userId ? 'user_id' : 'ip_address';
                    const keyVal = userId || guestIp!;

                    const { data: usage, error: usageError } = await withTimeout(
                        supabase
                            .from(table)
                            .select('tokens_remaining, last_used_at')
                            .eq(keyCol, keyVal)
                            .single(),
                        SUPABASE_READ_TIMEOUT_MS
                    );

                    if (!usageError && usage) {
                        const lastUsedDate = getItalianDateString(new Date(usage.last_used_at || '1970-01-01T00:00:00Z'));
                        const nowDate = getItalianDateString(now);

                        if (lastUsedDate !== nowDate) {
                            currentTokens = Math.max(DAILY_FREE_TOKENS, usage.tokens_remaining || 0);
                        } else {
                            currentTokens = usage.tokens_remaining ?? DAILY_FREE_TOKENS;
                        }
                    } else if (usageError?.code === 'PGRST116') {
                        currentTokens = DAILY_FREE_TOKENS;
                        after(async () => {
                            try {
                                await withTimeout(
                                    supabase
                                        .from(table)
                                        .insert([{ [keyCol]: keyVal, tokens_remaining: DAILY_FREE_TOKENS - 1, last_used_at: now.toISOString() }]),
                                    SUPABASE_WRITE_TIMEOUT_MS
                                );
                            } catch (err) {
                                console.warn(`Token initial insert warning (${table}):`, err);
                            }
                        });
                    }

                    if (currentTokens <= 0) {
                        if (!userId) {
                            return NextResponse.json({
                                error: "Hai esaurito le tue 10 prove gratuite da ospite! 🎁 Registrati ora per riceverne SUBITO altre 10 e continuare!",
                                code: "GUEST_LIMIT_REACHED"
                            }, { status: 403 });
                        }
                        return NextResponse.json({
                            error: "Hai esaurito i tuoi messaggi gratuiti di oggi! I gettoni si ricaricano automaticamente domani. 🚀",
                            code: "USER_LIMIT_REACHED"
                        }, { status: 403 });
                    }

                    // Decremento gettoni in background tramite after() senza rallentare l'inizio dello streaming
                    if (usageError?.code !== 'PGRST116') {
                        const nextTokens = Math.max(0, currentTokens - 1);
                        after(async () => {
                            try {
                                await withTimeout(
                                    supabase
                                        .from(table)
                                        .update({ tokens_remaining: nextTokens, last_used_at: now.toISOString() })
                                        .eq(keyCol, keyVal),
                                    SUPABASE_WRITE_TIMEOUT_MS
                                );
                            } catch (err) {
                                console.warn(`Token decrement warning (${table}):`, err);
                            }
                        });
                    }
                } catch (dbUsageError) {
                    console.warn("Supabase check/decrement warning (safe fallback):", dbUsageError);
                    currentTokens = DAILY_FREE_TOKENS;
                }
            }
        }

        if (!apiKey) {
            console.error("ERRORE: GEMINI_API_KEY non configurata!");
            return NextResponse.json({ error: "Configurazione IA mancante. Controlla le variabili d'ambiente." }, { status: 500 });
        }

        const { result, modelUsed } = await generateGeniottoStream({
            apiKey,
            message,
            imageList,
            level,
            history,
        });

        const savedImageUrl = imageList.length > 1 ? JSON.stringify(imageList) : (imageList[0] || null);

        // Promise risolta al termine dello streaming, così after() su Vercel mantiene attiva l'esecuzione
        // fino al salvataggio completo di domanda e risposta senza ritardare la chiusura dello stream HTTP.
        let resolveStreamText!: (text: string | null) => void;
        const streamTextPromise = new Promise<string | null>((resolve) => {
            resolveStreamText = resolve;
        });

        after(async () => {
            if (!isSupabaseConfigured || (!userId && !guestIp)) return;

            const ownerFilter = userId ? { user_id: userId } : { guest_ip: guestIp };

            try {
                await withTimeout(
                    supabase.from('chat_messages').insert([{
                        ...ownerFilter,
                        role: 'user',
                        content: message,
                        image_url: savedImageUrl,
                        level: level
                    }]),
                    SUPABASE_WRITE_TIMEOUT_MS
                );
            } catch (dbUserMsgError) {
                console.warn("Salvataggio messaggio utente su DB non riuscito:", dbUserMsgError);
            }

            try {
                const fullResponse = await streamTextPromise;
                if (fullResponse && fullResponse.trim().length > 0) {
                    await withTimeout(
                        supabase.from('chat_messages').insert([{
                            ...ownerFilter,
                            role: 'assistant',
                            content: fullResponse,
                            level: level
                        }]),
                        SUPABASE_WRITE_TIMEOUT_MS
                    );
                }
            } catch (dbAiMsgError) {
                console.warn("Salvataggio risposta IA su DB non riuscito:", dbAiMsgError);
            }
        });

        const stream = new ReadableStream({
            async start(controller) {
                const encoder = new TextEncoder();
                let fullResponse = "";

                try {
                    for await (const chunk of result.stream) {
                        let chunkText = chunk.text();
                        fullResponse += chunkText;

                        // SANITIZZAZIONE AGGRESSIVA LATO SERVER
                        chunkText = chunkText
                            .replace(/\$/g, '')
                            .replace(/\\times/g, '×')
                            .replace(/\\div/g, '÷')
                            .replace(/\\cdot/g, '·');

                        controller.enqueue(encoder.encode(chunkText));
                    }

                    resolveStreamText(fullResponse);
                    controller.close();
                } catch (e) {
                    resolveStreamText(fullResponse || null);
                    controller.error(e);
                }
            },
        });

        return new Response(stream, {
            headers: {
                "Content-Type": "text/plain; charset=utf-8",
                "Transfer-Encoding": "chunked",
                "X-Geniotto-Status": "streaming",
                "X-Geniotto-Model": modelUsed,
            },
        });
    } catch (error) {
        console.error("Critical API Error:", error);
        return NextResponse.json({
            error: "Geniotto ha un piccolo ritardo.",
            details: error instanceof Error ? error.message : "Riprova tra un attimo."
        }, { status: 500 });
    }
}
