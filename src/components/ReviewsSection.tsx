"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { toast } from "react-hot-toast";
import { containsBadWords } from "@/lib/badwords";

interface Review {
    id: string;
    user_name: string;
    rating: number;
    comment: string;
    created_at: string;
}

export default function ReviewsSection() {
    const [reviews, setReviews] = useState<Review[]>([]);
    const [name, setName] = useState("");
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [showSuccess, setShowSuccess] = useState(false);

    useEffect(() => {
        fetchReviews();
    }, []);

    async function fetchReviews() {
        try {
            const { data, error } = await supabase
                .from("reviews")
                .select("*")
                .order("created_at", { ascending: false })
                .limit(10);

            if (error) throw error;
            setReviews(data && data.length > 0 ? data : []);
        } catch (error) {
            console.error("Errore nel caricamento delle recensioni:", error);
            setReviews([]);
        } finally {
            setIsLoading(false);
        }
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!name || !comment) {
            toast.error("Per favore, compila tutti i campi!");
            return;
        }

        setIsSubmitting(true);
        try {
            // Controllo parolacce
            if (containsBadWords(comment) || containsBadWords(name)) {
                toast.error("Il tuo messaggio contiene parole non appropriate. Per favore, usa un linguaggio consono! 😇");
                setIsSubmitting(false);
                return;
            }

            const { error } = await supabase.from("reviews").insert([
                { user_name: name, rating, comment }
            ]);

            if (error) throw error;

            setShowSuccess(true);
            setName("");
            setComment("");
            setRating(5);
            fetchReviews();
        } catch (error) {
            console.error("Errore nell'invio della recensione:", error);
            toast.error("Errore nell'invio. Riprova più tardi.");
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <section className="py-20 px-6 max-w-7xl mx-auto w-full">
            <div className="text-center mb-16 relative">
                <h2 className="text-4xl font-black text-slate-800 mb-4 uppercase tracking-tight">Cosa dicono di Geniotto 💬</h2>
                <p className="text-slate-500 font-bold max-w-2xl mx-auto italic mb-8">
                    &quot;Il parere dei genitori e degli studenti è la nostra forza più grande!&quot;
                </p>
                
                {/* Tasto scorrimento mobile */}
                <button 
                    onClick={() => document.getElementById('review-form')?.scrollIntoView({ behavior: 'smooth' })}
                    className="md:hidden inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-black text-xs uppercase tracking-widest shadow-xl shadow-blue-100 animate-bounce"
                >
                    Scrivi la tua recensione ✍️
                </button>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-start">
                {/* Visualizzazione Recensioni */}
                <div className="flex flex-col gap-6">
                    {isLoading ? (
                        <div className="flex flex-col gap-4 animate-pulse">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="h-32 bg-slate-100 rounded-3xl w-full" />
                            ))}
                        </div>
                    ) : reviews.length === 0 ? (
                        <div className="bg-white/60 glass p-8 rounded-[2rem] border border-white/50 shadow-sm text-center">
                            <p className="text-slate-600 font-bold mb-2">Non ci sono ancora recensioni pubblicate.</p>
                            <p className="text-slate-400 text-sm font-medium">
                                Se hai provato Geniotto, puoi lasciare la tua opinione usando il modulo qui accanto.
                            </p>
                        </div>
                    ) : (
                        reviews.map((rev) => (
                            <div key={rev.id} className="bg-white/60 glass p-6 rounded-[2rem] border border-white/50 shadow-xl hover:scale-[1.02] transition-transform">
                                <div className="flex justify-between items-center mb-3">
                                    <span className="font-black text-slate-800 text-lg uppercase tracking-tight">{rev.user_name}</span>
                                    <div className="flex gap-0.5">
                                        {[...Array(5)].map((_, i) => (
                                            <span key={i} className={i < rev.rating ? "text-amber-400" : "text-slate-200"}>★</span>
                                        ))}
                                    </div>
                                </div>
                                <p className="text-slate-600 font-medium leading-relaxed italic">&quot;{rev.comment}&quot;</p>
                                <div className="mt-4 text-[9px] font-black text-slate-300 uppercase tracking-widest">
                                    {new Date(rev.created_at).toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" })}
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Modulo di Invio */}
                <div id="review-form" className="bg-white/80 backdrop-blur-2xl p-8 rounded-[2.5rem] shadow-2xl border border-white/40 sticky top-32 lg:p-10">
                    {showSuccess ? (
                        <div className="py-12 text-center animate-in zoom-in duration-500">
                            <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">
                                ❤️
                            </div>
                            <h3 className="text-2xl font-black text-slate-800 mb-4 uppercase tracking-tight">Grazie mille!</h3>
                            <p className="text-slate-500 font-bold mb-8">
                                Il tuo feedback è stato salvato. <br />
                                Sei parte della famiglia di Geniotto! 🐺
                            </p>
                            <button 
                                onClick={() => setShowSuccess(false)}
                                className="text-primary font-black uppercase text-xs tracking-widest hover:underline"
                            >
                                Scrivi un&apos;altra recensione
                            </button>
                        </div>
                    ) : (
                        <>
                            <h3 className="text-2xl font-black text-slate-800 mb-6 uppercase tracking-tight">Lascia la tua opinione ✨</h3>
                            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                                <div className="flex flex-col gap-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-2">Il tuo nome</label>
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Esempio: Marco o Mamma Chiara"
                                        className="bg-white/50 border-2 border-slate-100 rounded-2xl py-4 px-6 text-sm font-bold focus:border-primary/20 focus:outline-none transition-all placeholder:text-slate-300"
                                        required
                                    />
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-2">Valutazione</label>
                                    <div className="flex gap-3 bg-white/50 p-4 rounded-2xl border-2 border-slate-100 justify-center">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <button
                                                key={star}
                                                type="button"
                                                onClick={() => setRating(star)}
                                                className={`text-3xl transition-all hover:scale-125 ${star <= rating ? "text-amber-400" : "text-slate-200"}`}
                                            >
                                                ★
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-2">Cosa ne pensi di Geniotto?</label>
                                    <textarea
                                        value={comment}
                                        onChange={(e) => setComment(e.target.value)}
                                        placeholder="Scrivi qui la tua esperienza..."
                                        className="bg-white/50 border-2 border-slate-100 rounded-2xl py-4 px-6 text-sm font-bold focus:border-primary/20 focus:outline-none transition-all min-h-[120px] resize-none placeholder:text-slate-300"
                                        required
                                    />
                                </div>

                                <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 text-xs text-slate-600 font-medium leading-relaxed">
                                    <p>
                                        <strong>Informativa sulla pubblicazione:</strong> inviando il modulo, il nome inserito, la valutazione e il commento saranno salvati nel database e pubblicati pubblicamente sulla home page di Il Mio Geniotto. Per tutelare la tua privacy (in particolare quella dei minori), ti invitiamo a non inserire dati personali sensibili, recapiti o cognomi completi, utilizzando ad esempio solo il nome di battesimo o uno pseudonimo.
                                    </p>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="bg-primary hover:bg-blue-600 disabled:opacity-50 text-white py-5 rounded-[1.5rem] font-black shadow-xl shadow-blue-100 hover:scale-[1.02] active:scale-95 transition-all uppercase tracking-widest text-sm mt-2 flex items-center justify-center gap-3"
                                >
                                    {isSubmitting ? "Invio in corso..." : "Invia Recensione 🚀"}
                                </button>
                            </form>
                        </>
                    )}
                </div>
            </div>
        </section>
    );
}
