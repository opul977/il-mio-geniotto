"use client";

import Navbar from "@/components/Navbar";
import { openCookiePreferences } from "@/lib/consent";

export default function CookiePolicyPage() {
    return (
        <main className="min-h-screen mesh-gradient-light flex flex-col">
            <Navbar />
            <div className="flex-1 max-w-4xl mx-auto w-full pt-32 pb-20 px-6">
                <div className="bg-white/80 glass rounded-[2.5rem] p-8 md:p-12 shadow-2xl border border-white/50">
                    <h1 className="text-4xl font-black text-slate-900 mb-8 uppercase tracking-tighter italic">Cookie Policy</h1>

                    <div className="space-y-6 text-slate-600 font-medium leading-relaxed">
                        <section>
                            <h2 className="text-xl font-black text-slate-800 mb-3">Titolare e ambito di applicazione</h2>
                            <p>
                                La presente Cookie Policy riguarda il sito Il Mio Geniotto (ilmiogeniotto.it), progetto educativo senza
                                scopo di lucro gestito da <strong>Giuseppe Lupo</strong> tramite il marchio <strong>wolf.G AI</strong>{" "}
                                (<strong>Luogo di gestione — Palermo, Italia</strong>). Per maggiori informazioni sul trattamento dei dati
                                personali e sui recapiti di contatto, consulta la nostra{" "}
                                <a href="/privacy" className="text-primary underline font-bold">
                                    Privacy Policy
                                </a>
                                .
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-black text-slate-800 mb-3">Cosa sono i Cookie e l&apos;archiviazione locale?</h2>
                            <p>
                                I cookie sono piccoli file di testo salvati sul tuo dispositivo quando visiti un sito web.
                                Oltre ai cookie, il sito utilizza l&apos;archiviazione locale del browser (<code>localStorage</code>)
                                per memorizzare la presa visione dell&apos;informativa e la copia locale della cronologia delle conversazioni nella chat.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-black text-slate-800 mb-3">Tipi di Cookie e tecnologie che utilizziamo</h2>
                            <ul className="list-disc pl-6 space-y-4 text-slate-600">
                                <li>
                                    <strong>Cookie Tecnici / Essenziali (NextAuth):</strong> Il sito utilizza esclusivamente cookie tecnici
                                    gestiti da <strong>NextAuth</strong>, strettamente necessari per il login, il mantenimento della sessione
                                    di autenticazione (JWT) e la sicurezza dell&apos;account. Trattandosi di cookie strettamente necessari
                                    all&apos;erogazione del servizio richiesto, non richiedono il consenso preventivo dell&apos;utente.
                                </li>
                                <li>
                                    <strong>Archiviazione Locale del browser (<code>localStorage</code>):</strong> Distinta dai cookie HTTP,
                                    la memoria locale del browser viene usata esclusivamente per salvare la presa visione del banner
                                    informativo (chiave <code>geniotto_cookie_consent_v1</code>) e la cronologia locale delle conversazioni
                                    della chat (chiave <code>geniotto_conversations_v2</code>). Questi dati rimangono sul dispositivo
                                    finché l&apos;utente non li rimuove tramite i controlli della chat o dalle impostazioni del browser.
                                </li>
                                <li>
                                    <strong>Nessun cookie pubblicitario, di profilazione o analitico di terze parti:</strong> Il sito{" "}
                                    <strong>non utilizza</strong> cookie pubblicitari, reti di annunci di terze parti, strumenti di
                                    profilazione né cookie analitici di terze parti.
                                </li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-xl font-black text-slate-800 mb-3">Gestione tramite browser e informativa</h2>
                            <p className="mb-4">
                                Poiché il sito utilizza solo cookie tecnici essenziali e <code>localStorage</code>, non è necessario
                                esprimere consensi pubblicitari o di profilazione. Puoi comunque bloccare o eliminare i cookie e i dati
                                locali del sito in qualsiasi momento dalle impostazioni del tuo browser; disabilitando i cookie tecnici
                                potresti tuttavia non riuscire ad accedere alle aree autenticate del sito.
                            </p>
                            <button
                                type="button"
                                onClick={openCookiePreferences}
                                className="bg-primary text-white px-6 py-3 rounded-2xl font-black text-sm shadow-md hover:bg-blue-600 transition-all"
                            >
                                Rivedi informativa cookie
                            </button>
                        </section>

                        <p className="text-sm italic pt-8 border-t border-slate-100">
                            Ultimo aggiornamento: 22 Dicembre 2026
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
}
