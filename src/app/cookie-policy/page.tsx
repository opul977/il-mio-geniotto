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
                            <h2 className="text-xl font-black text-slate-800 mb-3">Cosa sono i Cookie e l&apos;archiviazione locale?</h2>
                            <p>
                                I cookie sono piccoli file di testo salvati sul tuo dispositivo quando visiti un sito web.
                                Oltre ai cookie, il sito utilizza l&apos;archiviazione locale del browser (<code>localStorage</code>)
                                per memorizzare le preferenze sul consenso e la cronologia locale delle conversazioni nella chat.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-black text-slate-800 mb-3">Tipi di Cookie e tecnologie che utilizziamo</h2>
                            <ul className="list-disc pl-6 space-y-4 text-slate-600">
                                <li>
                                    <strong>Cookie Tecnici / Essenziali e Archiviazione Locale (<code>localStorage</code>):</strong> I cookie
                                    tecnici gestiti da NextAuth sono necessari per il login, la sessione di autenticazione e la sicurezza
                                    dell&apos;account. Le preferenze sul consenso (<code>geniotto_cookie_consent_v1</code>) e la cronologia
                                    locale delle conversazioni (<code>geniotto_conversations_v2</code>) sono invece memorizzate localmente nel
                                    browser tramite <code>localStorage</code>.
                                </li>
                                <li>
                                    <strong>Tecnologie Pubblicitarie di Terze Parti (Google AdSense):</strong> Attivate{" "}
                                    <strong>esclusivamente previo consenso esplicito</strong> dell&apos;utente e solo sulle pagine
                                    con contenuti editoriali (sono escluse le schermate di chat privata, login, registrazione e amministrazione).
                                    Per la tutela dei minori, il sito richiede a Google l&apos;erogazione di annunci non personalizzati.
                                </li>
                                <li>
                                    <strong>Cookie Analitici:</strong> Attualmente il sito non installa cookie analitici o di profilazione
                                    statistica di terze parti.
                                </li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-xl font-black text-slate-800 mb-3">Gestione delle preferenze e Google AdSense</h2>
                            <p className="mb-4">
                                Puoi modificare o revocare il consenso in qualsiasi momento tramite il pannello delle preferenze
                                oppure dalle impostazioni del tuo browser. Disabilitando i cookie tecnici potresti non riuscire ad
                                accedere alle aree autenticate del sito.
                            </p>
                            <p className="mb-4">
                                Per maggiori informazioni su come Google utilizza i dati pubblicitari, consulta le{" "}
                                <a
                                    href="https://policies.google.com/technologies/ads"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-primary underline font-bold"
                                >
                                    Norme sulla pubblicità di Google
                                </a>{" "}
                                e le{" "}
                                <a
                                    href="https://adssettings.google.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-primary underline font-bold"
                                >
                                    Impostazioni annunci di Google
                                </a>
                                .
                            </p>
                            <button
                                type="button"
                                onClick={openCookiePreferences}
                                className="bg-primary text-white px-6 py-3 rounded-2xl font-black text-sm shadow-md hover:bg-blue-600 transition-all"
                            >
                                Modifica preferenze cookie
                            </button>
                        </section>

                        <p className="text-sm italic pt-8 border-t border-slate-100">
                            Ultimo aggiornamento: 11 Dicembre 2026
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
}
