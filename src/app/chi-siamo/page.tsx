import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Image from "next/image";

export const metadata: Metadata = {
    title: "Chi Siamo | Il Mio Geniotto — Storia, Missione e Valori",
    description:
        "Scopri la storia di Il Mio Geniotto, il progetto sviluppato da wolf.G AI e quale approccio pedagogico guida il nostro tutor AI gratuito per studenti italiani.",
    keywords: [
        "chi siamo il mio geniotto",
        "tutor AI italiano",
        "storia geniotto",
        "metodo socratico AI",
        "wolf.G AI",
    ],
    openGraph: {
        title: "Chi Siamo | Il Mio Geniotto",
        description:
            "La storia, il metodo e i valori di Il Mio Geniotto, il tutor AI gratuito per studenti italiani sviluppato da wolf.G AI.",
        url: "https://ilmiogeniotto.it/chi-siamo",
        siteName: "Il Mio Geniotto",
        type: "website",
    },
    alternates: {
        canonical: "https://ilmiogeniotto.it/chi-siamo",
    },
};

export default function ChiSiamoPage() {
    return (
        <main className="min-h-screen mesh-gradient-light flex flex-col">
            <Navbar />

            <div className="flex-1 max-w-4xl mx-auto w-full pt-32 pb-24 px-6">
                <div className="bg-white/60 glass rounded-[3rem] p-8 sm:p-12 shadow-2xl border border-white/50">

                    {/* Hero */}
                    <div className="flex flex-col items-center text-center mb-14">
                        <div className="relative w-24 h-24 mb-6">
                            <Image
                                src="/geniotto-head.png"
                                alt="Mascotte di Geniotto, il tutor AI per studenti italiani"
                                fill
                                className="object-contain"
                            />
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-black text-slate-800 tracking-tight leading-tight">
                            Chi Siamo 🐺✨
                        </h1>
                        <p className="mt-4 text-slate-500 font-bold max-w-2xl text-lg">
                            Il Mio Geniotto è il tutor AI gratuito pensato per gli studenti
                            italiani dalla scuola primaria alle superiori. Un progetto nato
                            dalla passione per l&apos;educazione e dalla convinzione che ogni
                            studente meriti supporto qualificato, sempre e ovunque.
                        </p>
                    </div>

                    <div className="space-y-14 text-slate-600 font-medium leading-relaxed">

                        {/* Storia */}
                        <section>
                            <h2 className="text-2xl font-black text-slate-800 mb-4 flex items-center gap-3">
                                <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm">🚀</span>
                                La nostra storia
                            </h2>
                            <p className="mb-4">
                                Il Mio Geniotto è nato da un&apos;esigenza semplice quanto concreta: troppi
                                studenti italiani restano bloccati davanti ai compiti di casa, senza nessuno a cui
                                chiedere aiuto nel momento in cui affrontano un esercizio da soli.
                            </p>
                            <p className="mb-4">
                                Da questa idea <strong>wolf.G AI</strong> ha sviluppato Geniotto: un tutor digitale capace di dialogare
                                con gli studenti, guidandoli passo dopo passo senza mai sostituire il ragionamento con la risposta pronta.
                            </p>
                            <p>
                                Dalla sua uscita, Il Mio Geniotto ha accompagnato famiglie e studenti italiani nello studio
                                in autonomia, offrendo un supporto educativo gratuito e orientato alla comprensione.
                            </p>
                        </section>

                        {/* Gestione del progetto */}
                        <section className="bg-slate-50/50 p-8 rounded-3xl border border-slate-100">
                            <h2 className="text-2xl font-black text-slate-800 mb-4 flex items-center gap-3">
                                <span className="w-8 h-8 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center text-sm">🐺</span>
                                Il progetto wolf.G AI
                            </h2>
                            <p className="mb-4">
                                <strong>wolf.G AI</strong> è il soggetto che sviluppa e gestisce Il Mio Geniotto, curando
                                la piattaforma digitale, le guide pedagogiche pubblicate sul sito e il costante
                                miglioramento del sistema.
                            </p>
                            <p>
                                L&apos;obiettivo del progetto è mettere l&apos;intelligenza artificiale al servizio della
                                didattica in modo sicuro, gratuito e orientato all&apos;autonomia dello studente.
                            </p>
                        </section>

                        {/* Metodo */}
                        <section>
                            <h2 className="text-2xl font-black text-slate-800 mb-4 flex items-center gap-3">
                                <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-sm">🧠</span>
                                Il nostro metodo
                            </h2>
                            <p className="mb-4">
                                Il cuore di Geniotto è il <strong>metodo socratico applicato all&apos;AI</strong>. Invece di
                                fornire risposte già pronte, Geniotto pone domande mirate che guidano lo studente verso la
                                soluzione autonoma. Questo approccio, ispirato alla maieutica socratica, stimola il pensiero
                                critico e rafforza la memoria a lungo termine.
                            </p>
                            <p className="mb-4">
                                Concretamente, quando uno studente chiede aiuto su un problema di matematica, Geniotto non
                                risolve l&apos;esercizio al suo posto. Invece, chiede: <em>&ldquo;Qual è il primo passo che
                                hai provato?&rdquo;</em>, oppure <em>&ldquo;Che cosa conosci già di questa formula?&rdquo;</em>.
                                Ogni conversazione è un processo di scoperta guidata.
                            </p>
                            <p>
                                Questo metodo è stato validato da ricerche nel campo dell&apos;apprendimento attivo e si
                                distingue nettamente dai semplici strumenti &ldquo;fai i compiti per me&rdquo; presenti online.
                                Il nostro obiettivo non è completare i compiti, ma costruire competenze durature e autostima
                                nello studente.
                            </p>
                        </section>

                        {/* Valori */}
                        <section className="bg-slate-50/50 p-8 rounded-3xl border border-slate-100">
                            <h2 className="text-2xl font-black text-slate-800 mb-6 flex items-center gap-3">
                                <span className="w-8 h-8 rounded-full bg-rose-100 text-rose-500 flex items-center justify-center text-sm">❤️</span>
                                I nostri valori
                            </h2>
                            <div className="grid sm:grid-cols-2 gap-6">
                                <div className="bg-white/70 p-5 rounded-2xl border border-white/60 shadow-sm">
                                    <h3 className="font-black text-slate-800 mb-2">🛡️ Attenzione ai minori</h3>
                                    <p className="text-sm">
                                        Geniotto adotta un filtro sulle parole inappropriate nei messaggi e istruzioni
                                        pensate per mantenere un tono educativo e rispettoso. Per l&apos;utilizzo da parte
                                        di bambini e minori consigliamo sempre la supervisione di un genitore o tutore.
                                    </p>
                                </div>
                                <div className="bg-white/70 p-5 rounded-2xl border border-white/60 shadow-sm">
                                    <h3 className="font-black text-slate-800 mb-2">⚖️ Etica nell&apos;uso dell&apos;AI</h3>
                                    <p className="text-sm">
                                        Usiamo l&apos;intelligenza artificiale per potenziare le capacità umane, non per
                                        sostituire il pensiero. Geniotto non fa i compiti al posto dello studente:
                                        insegna come farli, rispettando i principi della correttezza accademica.
                                    </p>
                                </div>
                                <div className="bg-white/70 p-5 rounded-2xl border border-white/60 shadow-sm">
                                    <h3 className="font-black text-slate-800 mb-2">🆓 Accessibilità gratuita</h3>
                                    <p className="text-sm">
                                        Crediamo che la qualità dell&apos;istruzione non debba dipendere dal reddito familiare.
                                        Per questo Geniotto offre un piano gratuito robusto e permanente, senza
                                        funzionalità essenziali bloccate dietro un paywall.
                                    </p>
                                </div>
                                <div className="bg-white/70 p-5 rounded-2xl border border-white/60 shadow-sm">
                                    <h3 className="font-black text-slate-800 mb-2">🔒 Privacy e trasparenza</h3>
                                    <p className="text-sm">
                                        Non vendiamo dati a terze parti e sulle pagine editoriali richiediamo annunci
                                        non personalizzati. Puoi consultare in ogni momento quali dati vengono trattati
                                        nella nostra Privacy Policy e nella Cookie Policy.
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* Numeri */}
                        <section>
                            <h2 className="text-2xl font-black text-slate-800 mb-8 flex items-center gap-3">
                                <span className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-sm">📊</span>
                                Geniotto in numeri
                            </h2>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                                <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100">
                                    <p className="text-3xl font-black text-blue-600">10</p>
                                    <p className="text-sm text-slate-600 font-semibold mt-1">gettoni gratuiti al giorno</p>
                                </div>
                                <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100">
                                    <p className="text-3xl font-black text-amber-600">20+</p>
                                    <p className="text-sm text-slate-600 font-semibold mt-1">guide e articoli gratuiti</p>
                                </div>
                                <div className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100">
                                    <p className="text-3xl font-black text-emerald-600">3</p>
                                    <p className="text-sm text-slate-600 font-semibold mt-1">livelli scolastici supportati</p>
                                </div>
                                <div className="bg-rose-50 p-6 rounded-3xl border border-rose-100">
                                    <p className="text-3xl font-black text-rose-500">24/7</p>
                                    <p className="text-sm text-slate-600 font-semibold mt-1">supporto allo studio attivo</p>
                                </div>
                            </div>
                        </section>

                        {/* Missione */}
                        <section>
                            <h2 className="text-2xl font-black text-slate-800 mb-4 flex items-center gap-3">
                                <span className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-sm">🌍</span>
                                La nostra missione
                            </h2>
                            <p className="mb-4">
                                Vogliamo costruire un futuro in cui ogni studente italiano, indipendentemente da dove vive
                                o da quanto guadagna la sua famiglia, abbia accesso a un supporto educativo di qualità. La
                                tecnologia AI, guidata da principi etici solidi, è lo strumento più potente che abbiamo per
                                democratizzare l&apos;accesso alla conoscenza.
                            </p>
                            <p>
                                wolf.G AI continuerà a investire nel progetto, aggiungendo nuove materie, migliorando il
                                motore AI, pubblicando contenuti educativi gratuiti e mantenendo Geniotto accessibile a
                                tutti. Perché ogni bambino merita un buon tutore al suo fianco.
                            </p>
                        </section>

                    </div>
                </div>
            </div>
        </main>
    );
}
