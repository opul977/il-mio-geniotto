"use client";

import Navbar from "@/components/Navbar";

export default function PrivacyPage() {
    return (
        <main className="min-h-screen mesh-gradient-light flex flex-col">
            <Navbar />
            <div className="flex-1 max-w-4xl mx-auto w-full pt-32 pb-20 px-6">
                <div className="bg-white/80 glass rounded-[2.5rem] p-8 md:p-12 shadow-2xl border border-white/50">
                    <h1 className="text-4xl font-black text-slate-900 mb-8 uppercase tracking-tighter italic">Privacy Policy</h1>

                    <div className="space-y-6 text-slate-600 font-medium leading-relaxed">
                        <section>
                            <h2 className="text-xl font-black text-slate-800 mb-3">1. Informazioni Generali</h2>
                            <p>
                                Benvenuto su Il Mio Geniotto (ilmiogeniotto.it), progetto gestito da <strong>wolf.G AI</strong>.
                                Questa Privacy Policy descrive quali dati vengono trattati dal sito e dall&apos;applicazione in base al loro effettivo funzionamento.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-black text-slate-800 mb-3">2. Dati raccolti e servizi utilizzati nel codice</h2>
                            <p>
                                In base alle funzionalità attive nella piattaforma, vengono trattate le seguenti informazioni:
                            </p>
                            <ul className="list-disc pl-6 mt-2 space-y-2">
                                <li><strong>Autenticazione e profilo:</strong> accesso tramite Google OAuth (sessione JWT) oppure registrazione diretta con nome, indirizzo email, password protetta tramite hash <code>bcrypt</code> e token di verifica email salvati sul database Supabase (tabella <code>profiles</code>), con invio dell&apos;email di verifica tramite servizio SMTP (Nodemailer).</li>
                                <li><strong>Chat, immagini e livello scolastico:</strong> i messaggi di testo, il livello scolastico selezionato (<code>primary</code>, <code>middle</code>, <code>highschool</code>), le eventuali immagini caricate e gli ultimi messaggi della conversazione vengono inviati alle API <strong>Google Gemini</strong> per generare le risposte. La cronologia (inclusi i dati delle immagini) è salvata sul database Supabase (<code>chat_messages</code>, associata all&apos;account o all&apos;indirizzo IP per gli ospiti) e nella memoria locale del browser (<code>localStorage</code>). Nota: la funzione &quot;Elimina chat&quot; / &quot;Svuota&quot; nella chat web rimuove i dati solo dal browser (<code>localStorage</code>) e non dal database server.</li>
                                <li><strong>Dettatura vocale:</strong> se attivata dall&apos;utente nella chat, la trascrizione vocale utilizza le API di riconoscimento vocale del browser (Web Speech API) previa autorizzazione del microfono sul dispositivo.</li>
                                <li><strong>Gestione gettoni giornalieri e IP ospiti:</strong> per gli utenti registrati e per gli ospiti vengono registrati i gettoni residui e la data di ultimo utilizzo (<code>user_usage</code> e <code>guest_usage</code> su Supabase; per gli ospiti viene utilizzato l&apos;indirizzo IP rilevato dalla richiesta).</li>
                                <li><strong>Recensioni pubblicate:</strong> il modulo recensioni in home raccoglie il nome inserito dall&apos;utente, la valutazione in stelle e il testo del commento salvandoli su Supabase (<code>reviews</code>) per la visualizzazione pubblica.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-xl font-black text-slate-800 mb-3">3. Google AdSense e Tutela dei Minori</h2>
                            <p>
                                Utilizziamo Google AdSense per mostrare annunci pubblicitari esclusivamente sulle pagine con contenuti
                                editoriali e solo dopo che l&apos;utente ha espresso il proprio consenso tramite il banner cookie.
                                Le schermate di chat privata, login, registrazione e amministrazione sono escluse dalla pubblicità.
                            </p>
                            <p className="mt-2">
                                Poiché il servizio comprende percorsi dedicati anche agli studenti della scuola primaria, il sito richiede
                                l&apos;erogazione di annunci non personalizzati. Puoi gestire le impostazioni pubblicitarie di Google
                                visitando le{" "}
                                <a
                                    href="https://adssettings.google.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-primary underline"
                                >
                                    Impostazioni annunci
                                </a>{" "}
                                e consultare la nostra{" "}
                                <a href="/cookie-policy" className="text-primary underline">
                                    Cookie Policy
                                </a>
                                .
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-black text-slate-800 mb-3">4. Cookie</h2>
                            <p>
                                Utilizziamo i cookie per migliorare l&apos;esperienza dell&apos;utente e per fini pubblicitari. Per maggiori dettagli,
                                consulta la nostra <a href="/cookie-policy" className="text-primary underline">Cookie Policy</a>.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-black text-slate-800 mb-3">5. Sicurezza</h2>
                            <p>
                                Nessun metodo di trasmissione o archiviazione su Internet può garantire una sicurezza assoluta al 100%.
                                Invitiamo gli utenti a non inserire nelle conversazioni dati sensibili o informazioni personali non necessarie.
                            </p>
                        </section>

                        <section id="delete-account" className="bg-red-50/50 border-2 border-red-100 p-6 rounded-2xl mt-8">
                            <h2 className="text-xl font-black text-red-600 mb-3 flex items-center gap-2">
                                <span>🗑️</span> 6. Richiesta di Eliminazione Account e Dati
                            </h2>
                            <p className="mb-4">
                                Rispettiamo il tuo diritto alla cancellazione dei dati. Puoi richiedere l&apos;eliminazione completa del tuo account Geniotto AI e di tutti i dati associati in qualsiasi momento.
                            </p>

                            <h3 className="font-bold text-slate-800 mt-4 mb-2">Come richiedere l&apos;eliminazione:</h3>
                            <ul className="bg-white/60 border-l-4 border-red-400 p-4 rounded-r-xl mb-4 space-y-2">
                                <li><strong>Via email:</strong> Invia una richiesta di cancellazione a:<br/>
                                    <span className="bg-primary/10 text-primary px-2 py-1 rounded font-bold inline-block mt-1 mb-1">giupy.wolf77@gmail.com</span><br/>
                                    con oggetto <em>&quot;Richiesta eliminazione account Geniotto&quot;</em> indicando l&apos;indirizzo email di registrazione.
                                </li>
                            </ul>

                            <h3 className="font-bold text-slate-800 mt-4 mb-2">Dati oggetto di eliminazione su richiesta:</h3>
                            <ul className="mb-4 space-y-1">
                                <li>• Account utente e credenziali salvate su Supabase (<code>profiles</code>, <code>user_usage</code>)</li>
                                <li>• Cronologia conversazioni e immagini associate all&apos;account (<code>chat_messages</code>)</li>
                            </ul>

                            <p className="text-sm italic text-slate-500">
                                Nota: i dati salvati localmente nel browser dell&apos;utente (<code>localStorage</code>) possono essere rimossi direttamente dalle impostazioni del browser o tramite i controlli della chat.
                            </p>
                        </section>

                        <section className="mt-8">
                            <h2 className="text-xl font-black text-slate-800 mb-3">7. Contatti</h2>
                            <p>
                                Per qualsiasi domanda riguardante questa Privacy Policy o per esercitare i tuoi diritti, puoi contattarci all&apos;indirizzo email: <span className="font-bold text-primary">giupy.wolf77@gmail.com</span>
                            </p>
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
