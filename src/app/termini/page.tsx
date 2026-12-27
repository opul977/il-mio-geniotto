import Navbar from "@/components/Navbar";

export default function TerminiPage() {
    return (
        <main className="min-h-screen mesh-gradient-light flex flex-col">
            <Navbar />
            
            <div className="flex-1 max-w-4xl mx-auto w-full pt-32 pb-24 px-6">
                <div className="bg-white/80 backdrop-blur-md rounded-[3rem] p-8 sm:p-12 shadow-2xl border border-white/50">
                    <div className="mb-12">
                        <span className="bg-rose-100 text-rose-600 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 inline-block">
                            Documentazione Legale
                        </span>
                        <h1 className="text-4xl sm:text-5xl font-black text-slate-800 tracking-tight leading-tight mb-4">
                            Termini e Condizioni
                        </h1>
                        <p className="text-slate-500 font-medium">Ultimo aggiornamento: 26 Dicembre 2026</p>
                    </div>

                    <div className="prose prose-slate max-w-none space-y-8 text-slate-600 font-medium leading-relaxed">
                        <section>
                            <h2 className="text-2xl font-black text-slate-800 mb-4">1. Accettazione dei Termini</h2>
                            <p>
                                Accedendo e utilizzando il sito web <strong>Il Mio Geniotto</strong> (<code>ilmiogeniotto.it</code>), progetto con finalità educativa senza scopo di lucro gestito dal Titolare <strong>Giuseppe Lupo</strong> con il marchio <strong>wolf.G AI</strong> (Luogo di gestione — Palermo, Italia), si accettano i presenti Termini e Condizioni di utilizzo. Qualora non si sia d&apos;accordo con tali termini, si prega di non utilizzare i nostri servizi.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-black text-slate-800 mb-4">2. Descrizione del Servizio</h2>
                            <p className="mb-3">
                                Geniotto è una piattaforma di assistenza educativa basata su Intelligenza Artificiale progettata per fungere da tutor virtuale per gli studenti. Il servizio fornisce supporto nello svolgimento dei compiti, ma l&apos;utente accetta che Geniotto è un ausilio didattico e non sostituisce l&apos;insegnamento scolastico ufficiale né garantisce risultati accademici specifici.
                            </p>
                            <p>
                                Per garantire la continuità dello studio, le conversazioni vengono salvate sia localmente nel browser (<code>localStorage</code>) sia sul database cloud della piattaforma (Supabase), secondo quanto descritto nella Privacy Policy. Il sito non ospita pubblicità né collegamenti di affiliazione commerciale.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-black text-slate-800 mb-4">3. Limitazioni d&apos;uso (Per i Minori)</h2>
                            <p>
                                L&apos;utilizzo di Geniotto da parte di minori deve avvenire sotto la supervisione e con il consenso di un genitore o di un tutore legale, nel rispetto della normativa vigente. Gli utenti non sono autorizzati a utilizzare il servizio per generare o inviare contenuti illegali, diffamatori, offensivi o per violare l&apos;integrità del sistema.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-black text-slate-800 mb-4">4. Gettoni Giornalieri e Donazioni Volontarie</h2>
                            <p className="mb-3">
                                La piattaforma è accessibile gratuitamente per finalità educative senza scopo di lucro e offre un limite giornaliero di gettoni per le interazioni con il tutor AI (10 gettoni giornalieri gratuiti per gli utenti ospiti e per gli account registrati). Non sono attivi piani a pagamento né acquisti di pacchetti aggiuntivi.
                            </p>
                            <p>
                                Chi desidera sostenere i costi di gestione del progetto può effettuare una donazione volontaria tramite il pulsante esterno <strong>&quot;☕ Offrimi un caffè&quot; (PayPal)</strong>. La donazione è totalmente facoltativa e non offre vantaggi, gettoni o funzionalità aggiuntive sulla piattaforma: il servizio resta accessibile gratuitamente alle stesse condizioni anche senza donare.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-black text-slate-800 mb-4">5. Disclaimer ed Esclusione di Responsabilità</h2>
                            <p>
                                Sebbene ci impegniamo a fornire risposte accurate attraverso i modelli di Intelligenza Artificiale, non garantiamo che il contenuto generato sia sempre esente da errori al 100%. L&apos;utente si assume la responsabilità di revisionare e verificare le risposte fornite prima di utilizzarle per compiti scolastici o professionali.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-black text-slate-800 mb-4">6. Modifiche ai Termini</h2>
                            <p>
                                Ci riserviamo il diritto di aggiornare o modificare i presenti Termini. Le eventuali modifiche saranno pubblicate su questa pagina con l&apos;indicazione della data di aggiornamento; qualora l&apos;utente non intenda accettare i nuovi Termini, è invitato a interrompere l&apos;utilizzo del servizio.
                            </p>
                        </section>
                    </div>
                </div>
            </div>
        </main>
    );
}
