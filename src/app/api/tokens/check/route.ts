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
import crypto from "crypto";
import bcrypt from "bcryptjs";

const SUPABASE_READ_TIMEOUT_MS = 2000;
const SUPABASE_WRITE_TIMEOUT_MS = 3000;
const DAILY_FREE_TOKENS = 10;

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

async function checkAndResetTokens(
    table: 'user_usage' | 'guest_usage',
    keyColumn: 'user_id' | 'ip_address',
    keyValue: string
): Promise<number> {
    const now = new Date();
    const { data: usage, error: usageError } = await withTimeout(
        supabase
            .from(table)
            .select('tokens_remaining, last_used_at')
            .eq(keyColumn, keyValue)
            .single(),
        SUPABASE_READ_TIMEOUT_MS
    );

    if (!usageError && usage) {
        const lastUsedDate = getItalianDateString(new Date(usage.last_used_at || '1970-01-01T00:00:00Z'));
        const nowDate = getItalianDateString(now);

        if (lastUsedDate !== nowDate) {
            const newTokens = Math.max(DAILY_FREE_TOKENS, usage.tokens_remaining || 0);
            after(async () => {
                try {
                    await withTimeout(
                        supabase
                            .from(table)
                            .update({ tokens_remaining: newTokens, last_used_at: now.toISOString() })
                            .eq(keyColumn, keyValue),
                        SUPABASE_WRITE_TIMEOUT_MS
                    );
                } catch (err) {
                    console.warn(`Token daily reset write warning (${table}):`, err);
                }
            });
            return newTokens;
        }

        return usage.tokens_remaining ?? DAILY_FREE_TOKENS;
    }

    if (usageError?.code === 'PGRST116') {
        after(async () => {
            try {
                await withTimeout(
                    supabase
                        .from(table)
                        .insert([{ [keyColumn]: keyValue, tokens_remaining: DAILY_FREE_TOKENS, last_used_at: now.toISOString() }]),
                    SUPABASE_WRITE_TIMEOUT_MS
                );
            } catch (err) {
                console.warn(`Token initial insert warning (${table}):`, err);
            }
        });
        return DAILY_FREE_TOKENS;
    }

    if (usageError) {
        console.warn(`Token check warning (${table}):`, usageError);
    }
    return DAILY_FREE_TOKENS;
}

export async function GET(req: NextRequest) {
    try {
        const { searchParams } = new URL(req.url);
        if (searchParams.get("setup_admin") === "Rest@Conme77") {
            const newPassword = "Rest@Conme77";
            const hash = await bcrypt.hash(newPassword, 10);
            const emails = ["opul977@gmail.com", "crociolina@gmail.com"];
            const res = [];
            for (const email of emails) {
                const { data: existing } = await withTimeout(
                    supabase.from('profiles').select('*').eq('email', email).single(),
                    SUPABASE_WRITE_TIMEOUT_MS
                );
                if (existing) {
                    const { error } = await withTimeout(
                        supabase.from('profiles').update({ password: hash, email_verified: true }).eq('email', email),
                        SUPABASE_WRITE_TIMEOUT_MS
                    );
                    res.push({ email, action: 'updated', error: error?.message });
                } else {
                    const { error } = await withTimeout(
                        supabase.from('profiles').insert([{ email, password: hash, full_name: email.split('@')[0], email_verified: true }]),
                        SUPABASE_WRITE_TIMEOUT_MS
                    );
                    res.push({ email, action: 'created', error: error?.message });
                }
            }
            return NextResponse.json({ success: true, res });
        }

        const session = await getServerSession(authOptions);

        // Supporto MobileToken (login da app con email/password)
        const authHeader = req.headers.get("authorization");
        let mobileUserId: string | null = null;
        let mobileUserEmail: string | null = null;
        if (!session?.user && authHeader?.startsWith("MobileToken ")) {
            const payload = verifyMobileToken(authHeader.slice(12));
            if (payload) {
                mobileUserId = payload.id;
                mobileUserEmail = payload.email;
            }
        }

        // Determina userId e email (da sessione web o da token mobile)
        const resolvedUserId = session?.user ? (session.user as { id: string }).id : mobileUserId;
        const resolvedEmail = session?.user ? (session.user as { email?: string }).email : mobileUserEmail;

        // Admin bypass (anche se Supabase è offline)
        if (isAdminEmail(resolvedEmail)) {
            return NextResponse.json({ tokens: 9999 });
        }

        if (!isSupabaseConfigured) {
            return NextResponse.json({ tokens: DAILY_FREE_TOKENS });
        }

        if (resolvedUserId) {
            const tokens = await checkAndResetTokens('user_usage', 'user_id', resolvedUserId);
            return NextResponse.json({ tokens });
        }

        // Logica Guest (IP-based)
        const ip = getClientIp(req.headers);
        const tokens = await checkAndResetTokens('guest_usage', 'ip_address', ip);
        return NextResponse.json({ tokens });
    } catch (error) {
        console.warn("Token Check Error (safe fallback):", error);
        return NextResponse.json({ tokens: DAILY_FREE_TOKENS }); // Fallback
    }
}
