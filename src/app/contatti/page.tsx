import { Metadata } from "next";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
    title: "Contatti | Il Mio Geniotto — Assistenza, FAQ e Collaborazioni",
    description:
        "Contatta Il Mio Geniotto (wolf.G AI) per assistenza tecnica, collaborazioni scolastiche o informazioni sul progetto educativo gratuito. Rispondiamo entro 24-48 ore lavorative.",
    keywords: [
        "contatti il mio geniotto",
        "assistenza tutor AI studenti",
        "supporto geniotto",
        "collabora con noi scuola AI",
        "wolf.G AI contatti",
        "FAQ geniotto",
    ],
    openGraph: {
        title: "Contatti | Il Mio Geniotto",
        description:
            "Assistenza, FAQ e collaborazioni scolastiche. Il team di Il Mio Geniotto risponde entro 24-48 ore lavorative.",
        url: "https://ilmiogeniotto.it/contatti",
        siteName: "Il Mio Geniotto",
        type: "website",
    },
    alternates: {
        canonical: "https://ilmiogeniotto.it/contatti",
    },
};

export default function ContattiPage() {
    return (
        <main className="min-h-screen mesh-gradient-light flex flex-col">
            <Navbar />

            <div className="flex-1 max-w-5xl mx-auto w-full pt-32 pb-24 px-6 flex flex-col lg:flex-row gap-12">

                {/* Colonna Sinistra: Info di Contatto */}
                <div className="flex-1">
                    <span className="bg-blue-100 text-blue-600 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 inline-block">
                        Supporto Ufficiale
                    </span>
                    <h1 className="text-4xl sm:text-5xl font-black text-slate-800 tracking-tight leading-tight mb-6">
                        Mettiti in contatto con noi 📩
                    </h1>
                    <p className="text-slate-500 font-medium text-lg leading-relaxed mb-8">
                        Siamo qui per aiutarti. Che tu sia uno studente con un dubbio, un genitore che
                        vuole capire come funziona il servizio o un insegnante interessato a collaborare,
                        il nostro team è a tua disposizione.
                    </p>
                    <p className="text-slate-500 font-medium text-sm leading-relaxed mb-12 flex items-center gap-2">
                        <span className="text-emerald-500 font-black">⏱️</span>
                        <strong>Tempi di risposta:</strong>&nbsp;Rispondiamo entro <strong>24–48 ore lavorative</strong> (dal lunedì al venerdì).
                    </p>

                    <div className="space-y-8 bg-white/60 p-8 rounded-3xl border border-white/50 shadow-lg mb-10">
                        <div>
                            <h3 className="text-xl font-black text-slate-800 mb-2">Assistenza Tecnica</h3>
                            <p className="text-slate-500 font-medium text-sm">
                                Hai problemi con il tuo account, con il reset dei gettoni o con il funzionamento
                                dell&apos;app Android? Scrivi a:
                            </p>
                            <a href="mailto:supporto@ilmiogeniotto.it" className="text-primary font-bold hover:underline mt-2 inline-block">
                                supporto@ilmiogeniotto.it
                            </a>
                        </div>

                        <div>
                            <h3 className="text-xl font-black text-slate-800 mb-2">Collaborazioni e Informazioni</h3>
                            <p className="text-slate-500 font-medium text-sm">
                                Per proposte di collaborazione scolastica, iniziative educative o informazioni
                                generali sul progetto:
                            </p>
                            <a href="mailto:info@ilmiogeniotto.it" className="text-primary font-bold hover:underline mt-2 inline-block">
                                info@ilmiogeniotto.it
                            </a>
                        </div>

                        <div>
                            <h3 className="text-xl font-black text-slate-800 mb-2">Gestione del Progetto e Titolarità</h3>
                            <p className="text-slate-600 font-medium text-sm mb-1">
                                <strong>Titolare del progetto e del trattamento dati:</strong> Giuseppe Lupo
                            </p>
                            <p className="text-slate-600 font-medium text-sm mb-1">
                                <strong>Marchio:</strong> wolf.G AI
                            </p>
                            <p className="text-slate-600 font-medium text-sm mb-2">
                                <strong>Luogo di gestione</strong> — Palermo, Italia
                            </p>
                            <p className="text-slate-500 font-medium text-sm">
                                Progetto educativo gratuito senza scopo di lucro dedicato al supporto allo studio
                                per studenti in Italia.
                            </p>
                        </div>
                    </div>

                    {/* Sezione Collabora con noi */}
                    <div className="bg-blue-50/70 p-8 rounded-3xl border border-blue-100 shadow-sm">
                        <h2 className="text-2xl font-black text-slate-800 mb-4 flex items-center gap-3">
                            <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm">🏫</span>
                            Insegnanti e scuole
                        </h2>
                        <p className="text-slate-600 font-medium text-sm leading-relaxed mb-4">
                            Il Mio Geniotto è accessibile gratuitamente online per studenti, genitori e docenti
                            che desiderano esplorare strumenti di supporto allo studio passo dopo passo.
                        </p>
                        <p className="text-slate-500 text-sm font-medium">
                            Sei un insegnante o un genitore e hai domande o suggerimenti sul progetto? Scrivici
                            ai recapiti indicati qui sopra.
                        </p>
                    </div>
                </div>

                {/* Colonna Destra: FAQ Dettagliate */}
                <div className="flex-1 lg:pl-12">
                    <h2 className="text-3xl font-black text-slate-800 mb-8">Domande Frequenti (FAQ)</h2>

                    <div className="space-y-5">

                        <div className="bg-white/80 p-6 rounded-2xl border border-white/50 shadow-sm">
                            <h4 className="font-black text-slate-800 text-lg mb-2">Come funziona il limite di gettoni giornaliero?</h4>
                            <p className="text-slate-600 font-medium text-sm leading-relaxed">
                                Ogni utente riceve <strong>10 gettoni gratuiti al giorno</strong> (1 gettone per messaggio
                                inviato al tutor). Il limite si resetta automaticamente ogni giorno alla mezzanotte
                                (ora italiana). Se termini i gettoni della giornata, puoi tornare il giorno successivo
                                per avere nuovamente i 10 gettoni giornalieri.
                            </p>
                        </div>

                        <div className="bg-white/80 p-6 rounded-2xl border border-white/50 shadow-sm">
                            <h4 className="font-black text-slate-800 text-lg mb-2">Mio figlio è al sicuro mentre usa Geniotto?</h4>
                            <p className="text-slate-600 font-medium text-sm leading-relaxed">
                                Geniotto utilizza un filtro automatico sulle parole inappropriate nei messaggi e
                                istruzioni di sistema orientate a mantenere un tono educativo adatto a studenti
                                dalla scuola primaria alle superiori. Nessun sistema automatico è però infallibile
                                al 100%: per i più piccoli consigliamo sempre la supervisione di un genitore o tutore.
                            </p>
                        </div>

                        <div className="bg-white/80 p-6 rounded-2xl border border-white/50 shadow-sm">
                            <h4 className="font-black text-slate-800 text-lg mb-2">Geniotto fa i compiti al posto dello studente?</h4>
                            <p className="text-slate-600 font-medium text-sm leading-relaxed">
                                L&apos;obiettivo di Geniotto è spiegare i passaggi e guidare il ragionamento per aiutare
                                lo studente a capire il metodo di risoluzione, invece di limitarsi al solo risultato
                                finale. Ricordiamo sempre di verificare le spiegazioni sui propri libri di testo.
                            </p>
                        </div>

                        <div className="bg-white/80 p-6 rounded-2xl border border-white/50 shadow-sm">
                            <h4 className="font-black text-slate-800 text-lg mb-2">Quali materie copre Geniotto?</h4>
                            <p className="text-slate-600 font-medium text-sm leading-relaxed">
                                Geniotto copre le principali materie scolastiche italiane: Matematica, Fisica, Chimica,
                                Italiano, Storia, Geografia, Inglese, Scienze e Informatica. Il catalogo si aggiorna
                                costantemente. Per ogni materia sono disponibili guide gratuite e percorsi di ripasso
                                strutturati.
                            </p>
                        </div>

                        <div className="bg-white/80 p-6 rounded-2xl border border-white/50 shadow-sm">
                            <h4 className="font-black text-slate-800 text-lg mb-2">Le donazioni danno gettoni o vantaggi aggiuntivi?</h4>
                            <p className="text-slate-600 font-medium text-sm leading-relaxed">
                                No. Il Mio Geniotto è un progetto educativo gratuito senza scopo di lucro. Chi lo
                                desidera può sostenere volontariamente il progetto tramite il pulsante facoltativo{" "}
                                <strong>&ldquo;☕ Offrimi un caffè&rdquo; (PayPal)</strong>: il contributo è
                                puramente libero e non attribuisce gettoni aggiuntivi, funzioni extra o vantaggi
                                di alcun tipo.
                            </p>
                        </div>

                        <div className="bg-white/80 p-6 rounded-2xl border border-white/50 shadow-sm">
                            <h4 className="font-black text-slate-800 text-lg mb-2">Come vengono trattati i dati di mio figlio?</h4>
                            <p className="text-slate-600 font-medium text-sm leading-relaxed">
                                Non vendiamo dati a terze parti e non ospitiamo pubblicità né annunci profilati.
                                Il titolare del trattamento è <strong>Giuseppe Lupo (wolf.G AI)</strong> e i dati
                                sono trattati esclusivamente per erogare il servizio educativo gratuito. Per
                                l&apos;uso da parte dei minori raccomandiamo il consenso e la supervisione di un
                                genitore o tutore legale. Tutti i dettagli sono descritti nella nostra Privacy
                                Policy.
                            </p>
                        </div>

                        <div className="bg-white/80 p-6 rounded-2xl border border-white/50 shadow-sm">
                            <h4 className="font-black text-slate-800 text-lg mb-2">Geniotto è disponibile su smartphone?</h4>
                            <p className="text-slate-600 font-medium text-sm leading-relaxed">
                                Sì! Puoi usare <strong>Il Mio Geniotto</strong> direttamente dal browser di smartphone
                                e tablet oppure scaricare l&apos;app Android ufficiale su{" "}
                                <a
                                    href="https://play.google.com/store/apps/details?id=com.antigravity.geniotto&hl=it"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-primary font-bold hover:underline"
                                >
                                    Google Play Store
                                </a>.
                            </p>
                        </div>

                        <div className="bg-white/80 p-6 rounded-2xl border border-white/50 shadow-sm">
                            <h4 className="font-black text-slate-800 text-lg mb-2">Siete un&apos;alternativa agli insegnanti di ripetizione?</h4>
                            <p className="text-slate-600 font-medium text-sm leading-relaxed">
                                No, e ci teniamo a essere chiari su questo. Geniotto è uno strumento
                                <strong> complementare</strong> all&apos;insegnamento tradizionale. Serve per quelle
                                2 ore di studio solitario in cui i dubbi bloccano lo studente prima che possa
                                chiedere al professore. Promuoviamo sempre il dialogo con i docenti in classe
                                per gli argomenti più complessi.
                            </p>
                        </div>

                        <div className="bg-white/80 p-6 rounded-2xl border border-white/50 shadow-sm">
                            <h4 className="font-black text-slate-800 text-lg mb-2">Come posso segnalare una risposta errata o inappropriata?</h4>
                            <p className="text-slate-600 font-medium text-sm leading-relaxed">
                                Se riscontri una risposta imprecisa, un contenuto non appropriato o un problema
                                tecnico, puoi scriverci direttamente via email all&apos;indirizzo indicato nella
                                sezione Assistenza Tecnica descrivendo il problema.
                            </p>
                        </div>

                    </div>
                </div>

            </div>
        </main>
    );
}
