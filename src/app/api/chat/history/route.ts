import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { supabase, isSupabaseConfigured, withTimeout, getClientIp } from "@/lib/supabase";
import crypto from "crypto";

const SUPABASE_HISTORY_TIMEOUT_MS = 2500;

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

export async function GET(req: NextRequest) {
    try {
        if (!isSupabaseConfigured) {
            return NextResponse.json({ messages: [], source: 'fallback', warning: 'DB temporarily offline' });
        }

        const session = await getServerSession(authOptions);
        const authHeader = req.headers.get("authorization");

        let userId: string | null = null;

        if (session?.user) {
            // Utente loggato via web (NextAuth)
            userId = (session.user as { id: string }).id;
        } else if (authHeader?.startsWith("MobileToken ")) {
            // Utente loggato via app mobile (MobileToken)
            const mobilePayload = verifyMobileToken(authHeader.slice(12));
            if (mobilePayload) userId = mobilePayload.id;
        } else if (authHeader?.startsWith("Bearer ")) {
            // Utente loggato via app mobile (Supabase token)
            const bearerToken = authHeader.slice(7);
            try {
                const { data: { user }, error } = await withTimeout(
                    supabase.auth.getUser(bearerToken),
                    SUPABASE_HISTORY_TIMEOUT_MS
                );
                if (!error && user) userId = user.id;
            } catch (authErr) {
                console.warn("Mobile auth check warning:", authErr);
            }
        }

        if (userId) {
            // Cronologia account — identica su web e app mobile
            const { data: messages, error } = await withTimeout(
                supabase
                    .from('chat_messages')
                    .select('role, content, image_url, created_at')
                    .eq('user_id', userId)
                    .order('created_at', { ascending: true })
                    .limit(200),
                SUPABASE_HISTORY_TIMEOUT_MS
            );

            if (error) {
                console.warn("Supabase history error (account):", error);
                return NextResponse.json({ messages: [], source: 'account', warning: 'DB temporarily offline' });
            }
            return NextResponse.json({ messages: messages || [], source: 'account' });
        }

        // Ospite: identificato dall'IP (funziona su web e app)
        const guestIp = getClientIp(req.headers);

        const { data: messages, error } = await withTimeout(
            supabase
                .from('chat_messages')
                .select('role, content, image_url, created_at')
                .eq('guest_ip', guestIp)
                .order('created_at', { ascending: true })
                .limit(100),
            SUPABASE_HISTORY_TIMEOUT_MS
        );

        if (error) {
            console.warn("Supabase history error (guest):", error);
            return NextResponse.json({ messages: [], source: 'guest_ip', warning: 'DB temporarily offline' });
        }
        return NextResponse.json({ messages: messages || [], source: 'guest_ip' });
    } catch (error) {
        console.warn("History Route Fallback:", error);
        return NextResponse.json({ messages: [], source: 'fallback', warning: "Impossibile recuperare cronologia server" });
    }
}
