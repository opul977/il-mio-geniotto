"use client";

import Link from "next/link";

interface RewardAdModalProps {
    isOpen: boolean;
    onClose: () => void;
    onReward?: (newTokens: number) => void;
}

export default function RewardAdModal({ isOpen, onClose }: RewardAdModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 w-full max-w-lg overflow-hidden relative">
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-600 transition-colors"
                    aria-label="Chiudi"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                <div className="p-8 md:p-12 text-center space-y-6">
                    <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center text-4xl mx-auto">
                        ⏳
                    </div>
                    <h2 className="text-3xl font-black text-slate-800">Gettoni giornalieri esauriti</h2>
                    <p className="text-slate-500 font-bold leading-relaxed px-2">
                        Hai utilizzato i tuoi gettoni gratuiti di oggi. I gettoni si ricaricano automaticamente
                        ogni giorno a mezzanotte (ora italiana).
                    </p>

                    <div className="flex flex-col gap-3 pt-2">
                        <Link
                            href="/articoli"
                            onClick={onClose}
                            className="w-full bg-primary text-white py-4 rounded-[2rem] font-black text-base shadow-lg shadow-blue-200 hover:bg-blue-600 transition-all"
                        >
                            Esplora le Guide di Studio 📚
                        </Link>
                        <button
                            type="button"
                            onClick={onClose}
                            className="w-full bg-slate-100 text-slate-700 py-4 rounded-[2rem] font-black text-base hover:bg-slate-200 transition-all"
                        >
                            Chiudi
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
