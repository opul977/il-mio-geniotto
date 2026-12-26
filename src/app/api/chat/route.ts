import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { supabase } from "@/lib/supabase";
import { containsBadWords } from "@/lib/badwords";
import crypto from "crypto";

function withTimeout<T>(promise: PromiseLike<T>, ms: number): Promise<T> {
    return Promise.race([
        Promise.resolve(promise),
        new Promise<T>((_, reject) =>
            setTimeout(() => reject(new Error(`Timeout after ${ms}ms`)), ms)
        )
    ]);
}

function getItalianDateString(date: Date): string {
    return date.toLocaleDateString('en-CA', { timeZone: 'Europe/Rome' });
}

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
        let currentTokens = 10;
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

        const adminEmails = ["admin@geniotto.it", "admin2@geniotto.it", "admin@ilmiogeniotto.it", "opul977@gmail.com", "crociolina@gmail.com"];
        const isAdmin = userEmail && adminEmails.includes(userEmail);

        try {
            if (isAdmin) {
                currentTokens = 9999;
            } else if (userId) {
                const { data: usage, error: usageError } = await withTimeout(
                    supabase
                        .from('user_usage')
                        .select('tokens_remaining, last_used_at')
                        .eq('user_id', userId)
                        .single(),
                    2500
                );

                currentTokens = usage?.tokens_remaining ?? 10;
                if (!usageError && usage) {
                    const lastUsedDate = getItalianDateString(new Date(usage.last_used_at || '1970-01-01T00:00:00Z'));
                    const nowDate = getItalianDateString(now);
                    
                    if (lastUsedDate !== nowDate) {
                        currentTokens = Math.max(10, usage.tokens_remaining);
                        void withTimeout(
                            supabase
                                .from('user_usage')
                                .update({ tokens_remaining: currentTokens, last_used_at: now.toISOString() })
                                .eq('user_id', userId),
                            2500
                        ).catch(() => {});
                    }
                } else if (usageError?.code === 'PGRST116') {
                    void withTimeout(
                        supabase
                            .from('user_usage')
                            .insert([{ user_id: userId, tokens_remaining: 10, last_used_at: now.toISOString() }]),
                        2500
                    ).catch(() => {});
                    currentTokens = 10;
                }
            } else {
                const forwarded = req.headers.get("x-forwarded-for");
                guestIp = forwarded ? forwarded.split(',')[0].trim() : "127.0.0.1";
                const { data: usage, error: usageError } = await withTimeout(
                    supabase
                        .from('guest_usage')
                        .select('tokens_remaining, last_used_at')
                        .eq('ip_address', guestIp)
                        .single(),
                    2500
                );

                currentTokens = usage?.tokens_remaining ?? 10;
                if (!usageError && usage) {
                    const lastUsedDate = getItalianDateString(new Date(usage.last_used_at || '1970-01-01T00:00:00Z'));
                    const nowDate = getItalianDateString(now);
                    
                    if (lastUsedDate !== nowDate) {
                        currentTokens = Math.max(10, usage.tokens_remaining);
                        void withTimeout(
                            supabase
                                .from('guest_usage')
                                .update({ tokens_remaining: currentTokens, last_used_at: now.toISOString() })
                                .eq('ip_address', guestIp),
                            2500
                        ).catch(() => {});
                    }
                } else if (usageError?.code === 'PGRST116') {
                    void withTimeout(
                        supabase
                            .from('guest_usage')
                            .insert([{ ip_address: guestIp, tokens_remaining: 10, last_used_at: now.toISOString() }]),
                        2500
                    ).catch(() => {});
                    currentTokens = 10;
                }
            }

            // --- DECREMENTO ANTICIPATO ---
            if (!isAdmin) {
                if (currentTokens <= 0) {
                    if (!session) {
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

                // Sottrai il token sul DB senza bloccare l'avvio dello streaming
                if (userId) {
                    void withTimeout(
                        supabase
                            .from('user_usage')
                            .update({ tokens_remaining: currentTokens - 1, last_used_at: now.toISOString() })
                            .eq('user_id', userId),
                        2500
                    ).catch(() => {});
                } else if (guestIp) {
                    void withTimeout(
                        supabase
                            .from('guest_usage')
                            .update({ tokens_remaining: currentTokens - 1, last_used_at: now.toISOString() })
                            .eq('ip_address', guestIp),
                        2500
                    ).catch(() => {});
                }
            }
        } catch (dbUsageError) {
            console.warn("Supabase check/decrement warning (safe fallback):", dbUsageError);
            currentTokens = 10;
        }

        if (!apiKey) {
            console.error("ERRORE: GEMINI_API_KEY non configurata!");
            return NextResponse.json({ error: "Configurazione IA mancante. Controlla le variabili d'ambiente." }, { status: 500 });
        }

        const genAI = new GoogleGenerativeAI(apiKey.trim());

        // Prompt pedagogico calibrato per ogni livello
        let levelDirective = "";
        if (level === "primary") {
            levelDirective = "Sei un maestro per bambini delle elementari. Fornisci spiegazioni complete e dettagliate, ma usando un linguaggio semplice e chiaro. Usa esempi pratici facili da capire. Usa al massimo una o due emoji per messaggio.";
        } else if (level === "middle") {
            levelDirective = "Sei un tutor per ragazzi delle scuole medie. Fornisci spiegazioni dettagliate e complete, suddividendo il problema in passaggi logici. Incoraggia il ragionamento autonomo. Limita l'uso delle emoji.";
        } else {
            levelDirective = "Sei un assistente per studenti delle scuole superiori. Fornisci spiegazioni tecniche, approfondite e dettagliate. Cita fonti o principi se necessario. Non usare emoji eccessive.";
        }

        const systemPrompt = `${levelDirective} 
REGOLE FONDAMENTALI:
1. RISPOSTA DIRETTA E SOSTANZIOSA: Se l'utente fa una domanda o chiede un argomento, rispondi SUBITO con informazioni dettagliate e utili. NON fare domande generiche tipo "cosa vuoi sapere?" o "cosa stai studiando?". Se l'utente dice "voglio parlare degli Etruschi", inizia IMMEDIATAMENTE a spiegare chi erano gli Etruschi. Se l'utente chiede "chi erano?", rispondi basandoti sul contesto della conversazione.
2. SALUTI: Rispondi con un saluto amichevole SOLO se l'utente scrive ESCLUSIVAMENTE un saluto (es. "Ciao", "Buongiorno"). In tutti gli altri casi, rispondi con contenuti.
3. USA LA FORMATTAZIONE MARKDOWN: usa il **grassetto** per termini chiave. Usa le liste puntate per i passaggi logici.
4. DIVIETO ASSOLUTO SIMBOLO DOLLARO ($): NON usare mai i simboli del dollaro ($) e NON usare la notazione LaTeX. Scrivi le formule in testo semplice. Usa "x" o "×" per moltiplicare, ":" o "÷" per dividere.
5. SPIEGAZIONI MATEMATICHE (SOLO SE RICHIESTE): Solo quando risolvi divisioni o operazioni complesse, segui RIGOROSAMENTE questo esempio di layout per lo schema:
   
   **Esempio di Divisione: 2460 ÷ 23**
   
   *   **Schema Classico** (usando blocchi di codice):
   \`\`\`
     2460 | 23
    -23   |-------
     ---- | 106
       16 |
   \`\`\`
   
6. TONO: Sii sempre paziente e incoraggiante. Usa al massimo una o due emoji per messaggio.`;

        // Funzione per ottenere lo streaming con fallback intelligente
        const getStreamResult = async (modelName: string) => {
            const model = genAI.getGenerativeModel({ 
                model: modelName,
                systemInstruction: systemPrompt 
            });

            if (imageList.length > 0) {
                // Image analysis: support single or multiple images
                const imageParts = imageList.map(img => {
                    const parts = img.split(",");
                    const base64Data = parts[1] || parts[0];
                    const mimeMatch = parts[0].match(/:(.*?);/);
                    const mimeType = mimeMatch ? mimeMatch[1] : "image/jpeg";
                    return {
                        inlineData: {
                            data: base64Data,
                            mimeType: mimeType
                        }
                    };
                });
                const prompt = [
                    message || (imageList.length > 1 ? "Analizza queste immagini ed elabora una risposta completa." : "Cosa vedi in questa immagine?"),
                    ...imageParts
                ];
                return await model.generateContentStream(prompt);
            } else {
                // Text chat: use history for context
                const chatHistory = (history || []).slice(-10).map((m: { role: string; content: string }) => ({
                    role: m.role === 'user' ? 'user' : 'model',
                    parts: [{ text: m.content }],
                }));
                
                // Ensure history starts with user
                while (chatHistory.length > 0 && chatHistory[0].role !== 'user') {
                    chatHistory.shift();
                }

                const chat = model.startChat({ 
                    history: chatHistory,
                });
                
                return await chat.sendMessageStream(message);
            }
        };

        let result;
        try {
            result = await getStreamResult("gemini-3.1-flash-lite-preview");
        } catch (err) {
            console.warn("Switching to fallback model (gemini-3-flash-preview):", err);
            try {
                result = await getStreamResult("gemini-3-flash-preview");
            } catch (err2) {
                console.warn("Switching to second fallback (gemini-flash-lite-latest):", err2);
                result = await getStreamResult("gemini-flash-lite-latest");
            }
        }

        // Salva il messaggio dell'utente in background senza bloccare l'inizio dello streaming
        const savedImageUrl = imageList.length > 1 ? JSON.stringify(imageList) : (imageList[0] || null);
        const saveUserMessagePromise = (async () => {
            try {
                if (userId) {
                    await supabase.from('chat_messages').insert([{
                        user_id: userId,
                        role: 'user',
                        content: message,
                        image_url: savedImageUrl,
                        level: level
                    }]);
                } else if (guestIp) {
                    await supabase.from('chat_messages').insert([{
                        guest_ip: guestIp,
                        role: 'user',
                        content: message,
                        image_url: savedImageUrl,
                        level: level
                    }]);
                }
            } catch (dbUserMsgError) {
                console.warn("Salvataggio messaggio utente su DB non riuscito:", dbUserMsgError);
            }
        })();

        const stream = new ReadableStream({
            async start(controller) {
                const encoder = new TextEncoder();

                try {
                    let fullResponse = "";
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

                    // Salva la risposta dell'assistente (in try/catch sicuro)
                    await saveUserMessagePromise;
                    try {
                        if (userId) {
                            await supabase.from('chat_messages').insert([{ user_id: userId, role: 'assistant', content: fullResponse, level: level }]);
                        } else if (guestIp) {
                            await supabase.from('chat_messages').insert([{ guest_ip: guestIp, role: 'assistant', content: fullResponse, level: level }]);
                        }
                    } catch (dbAiMsgError) {
                        console.warn("Salvataggio risposta IA su DB non riuscito:", dbAiMsgError);
                    }

                    controller.close();
                } catch (e) {
                    controller.error(e);
                }
            },
        });

        return new Response(stream, {
            headers: {
                "Content-Type": "text/plain; charset=utf-8",
                "Transfer-Encoding": "chunked",
                "X-Geniotto-Status": "streaming"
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
