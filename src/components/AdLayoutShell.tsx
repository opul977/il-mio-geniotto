"use client";

export default function AdLayoutShell({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex min-h-screen w-full">
            <main className="flex-1 w-full max-w-full overflow-x-hidden">
                {children}
            </main>
        </div>
    );
}
