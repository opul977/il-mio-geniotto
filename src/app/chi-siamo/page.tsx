import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Image from "next/image";

export const metadata: Metadata = {
    title: "Chi Siamo | Il Mio Geniotto — Progetto, Metodo e Trasparenza",
    description:
        "Scopri Il Mio Geniotto, il progetto sviluppato da wolf.G AI: il nostro approccio allo studio guidato, i valori di trasparenza e i limiti dell'intelligenza artificiale.",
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
            "Il progetto, il metodo di studio guidato e i principi di trasparenza di Il Mio Geniotto, sviluppato da wolf.G AI.",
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
                            Il Mio Geniotto è un tutor digitale basato su intelligenza artificiale,
                            sviluppato da wolf.G AI per accompagnare gli studenti italiani dalla
                            scuola primaria alle superiori nello studio quotidiano, in modo
                            gratuito e orientato alla comprensione.
                        </p>
                    </div>

                    <div className="space-y-14 text-slate-600 font-medium leading-relaxed">

                        {/* Perché nasce il progetto */}
                        <section>
                            <h2 className="text-2xl font-black text-slate-800 mb-4 flex items-center gap-3">
                                <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm">🚀</span>
                                Perché nasce Il Mio Geniotto
                            </h2>
                            <p className="mb-4">
                                Il Mio Geniotto nasce da un&apos;esigenza molto concreta: quando si studia a casa
                                da soli capita spesso di bloccarsi su un passaggio di matematica, su una regola
                                grammaticale o su un concetto scientifico, senza avere subito qualcuno a cui
                                chiedere un chiarimento.
                            </p>
                            <p>
                                Da questa idea <strong>wolf.G AI</strong> ha creato Geniotto: uno strumento
                                digitale pensato per aiutare lo studente a ragionare passo dopo passo, invece di
                                limitarsi a fornire una risposta pronta da copiare.
                            </p>
                        </section>

                        {/* Il progetto wolf.G AI */}
                        <section className="bg-slate-50/50 p-8 rounded-3xl border border-slate-100">
                            <h2 className="text-2xl font-black text-slate-800 mb-4 flex items-center gap-3">
                                <span className="w-8 h-8 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center text-sm">🐺</span>
                                Il progetto wolf.G AI
                            </h2>
                            <p className="mb-4">
                                Il Mio Geniotto è un <strong>progetto educativo gratuito senza scopo di lucro</strong>,
                                il cui titolare del progetto e del trattamento dati è <strong>Giuseppe Lupo</strong>,
                                con marchio <strong>wolf.G AI</strong> (<strong>Luogo di gestione — Palermo, Italia</strong>).
                            </p>
                            <p className="mb-4">
                                <strong>wolf.G AI</strong> cura lo sviluppo tecnico della piattaforma, le guide
                                di ripasso pubblicate sul sito e il miglioramento continuo dell&apos;esperienza
                                di studio.
                            </p>
                            <p>
                                Il nostro approccio punta sulla semplicità e sulla chiarezza: offrire un
                                supporto accessibile online dal browser, senza barriere economiche, che
                                incoraggi l&apos;autonomia dello studente. Chi desidera sostenere le spese di
                                gestione può farlo con una donazione volontaria e facoltativa tramite{" "}
                                <strong>&ldquo;☕ Offrimi un caffè&rdquo; (PayPal)</strong>, che non conferisce
                                alcun vantaggio o gettone aggiuntivo.
                            </p>
                        </section>

                        {/* Metodo */}
                        <section>
                            <h2 className="text-2xl font-black text-slate-800 mb-4 flex items-center gap-3">
                                <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-sm">🧠</span>
                                Il nostro metodo
                            </h2>
                            <p className="mb-4">
                                Geniotto è progettato per seguire un <strong>approccio socratico</strong>:
                                anziché risolvere direttamente l&apos;esercizio al posto dello studente, prova a
                                guidarlo con domande mirate, suggerimenti graduali e spiegazioni dei passaggi
                                chiave.
                            </p>
                            <p className="mb-4">
                                Ad esempio, davanti a un problema di matematica, il tutor invita a individuare
                                i dati noti o a provare un primo passaggio: <em>&ldquo;Qual è la prima cosa che
                                hai provato a fare?&rdquo;</em> oppure <em>&ldquo;Quale regola pensi si possa
                                applicare qui?&rdquo;</em>.
                            </p>
                            <p>
                                L&apos;obiettivo non è completare il compito nel minor tempo possibile, ma
                                aiutare chi studia a capire il procedimento e acquisire sicurezza.
                            </p>
                        </section>

                        {/* Limiti dell'IA e uso responsabile */}
                        <section className="bg-amber-50/70 p-8 rounded-3xl border border-amber-200/70">
                            <h2 className="text-2xl font-black text-slate-800 mb-4 flex items-center gap-3">
                                <span className="w-8 h-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-sm">⚠️</span>
                                Limiti dell&apos;intelligenza artificiale e trasparenza
                            </h2>
                            <p className="mb-4">
                                Ci teniamo a essere completamente trasparenti su ciò che l&apos;intelligenza
                                artificiale può e non può fare. I modelli linguistici generano risposte in base
                                a schemi statistici e <strong>possono commettere errori</strong> su calcoli
                                matematici, date storiche, formule, traduzioni o spiegazioni di concetti
                                complessi.
                            </p>
                            <ul className="list-disc pl-5 space-y-2 text-slate-700">
                                <li>
                                    <strong>Verifica sempre le informazioni:</strong> controlla risultati,
                                    definizioni e procedimenti sui tuoi libri di testo, sugli appunti di classe
                                    o con fonti scolastiche affidabili.
                                </li>
                                <li>
                                    <strong>Non sostituisce insegnanti e genitori:</strong> Geniotto è uno
                                    strumento di supporto complementare allo studio e non sostituisce in alcun
                                    modo la guida dei docenti, il dialogo in classe o l&apos;affiancamento di
                                    genitori e tutori.
                                </li>
                                <li>
                                    <strong>Supervisione per i più piccoli:</strong> per gli studenti più
                                    giovani consigliamo sempre l&apos;utilizzo insieme a un adulto.
                                </li>
                            </ul>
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
                                        Geniotto adotta un filtro automatico sulle parole inappropriate nei messaggi e
                                        istruzioni orientate a mantenere un tono educativo e rispettoso. Nessun
                                        filtro automatico è infallibile: raccomandiamo sempre la supervisione di un
                                        genitore o tutore per i minori.
                                    </p>
                                </div>
                                <div className="bg-white/70 p-5 rounded-2xl border border-white/60 shadow-sm">
                                    <h3 className="font-black text-slate-800 mb-2">⚖️ Uso etico dell&apos;IA</h3>
                                    <p className="text-sm">
                                        Promuoviamo un utilizzo consapevole della tecnologia: uno strumento per
                                        capire meglio gli argomenti e allenare il ragionamento, non una scorciatoia
                                        per evitare lo studio.
                                    </p>
                                </div>
                                <div className="bg-white/70 p-5 rounded-2xl border border-white/60 shadow-sm">
                                    <h3 className="font-black text-slate-800 mb-2">🆓 Accessibilità gratuita</h3>
                                    <p className="text-sm">
                                        È un progetto educativo gratuito senza scopo di lucro: offriamo un accesso
                                        gratuito con limite giornaliero di gettoni e guide di ripasso senza costi.
                                        Eventuali donazioni volontarie tramite &ldquo;☕ Offrimi un caffè&rdquo;
                                        (PayPal) sono facoltative e non danno vantaggi o gettoni aggiuntivi.
                                    </p>
                                </div>
                                <div className="bg-white/70 p-5 rounded-2xl border border-white/60 shadow-sm">
                                    <h3 className="font-black text-slate-800 mb-2">🔒 Privacy e trasparenza</h3>
                                    <p className="text-sm">
                                        Non vendiamo dati a terze parti e non ospitiamo pubblicità. Il titolare del
                                        trattamento dei dati è Giuseppe Lupo (wolf.G AI). Tutti i dettagli sul
                                        trattamento sono disponibili nella Privacy Policy e nella Cookie Policy.
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* Come funziona in breve */}
                        <section>
                            <h2 className="text-2xl font-black text-slate-800 mb-8 flex items-center gap-3">
                                <span className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-sm">📊</span>
                                Il servizio in breve
                            </h2>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                                <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100">
                                    <p className="text-3xl font-black text-blue-600">10</p>
                                    <p className="text-sm text-slate-600 font-semibold mt-1">gettoni gratuiti al giorno</p>
                                </div>
                                <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100">
                                    <p className="text-3xl font-black text-amber-600">0 €</p>
                                    <p className="text-sm text-slate-600 font-semibold mt-1">accesso gratuito online</p>
                                </div>
                                <div className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100">
                                    <p className="text-3xl font-black text-emerald-600">3</p>
                                    <p className="text-sm text-slate-600 font-semibold mt-1">cicli: primaria, medie, superiori</p>
                                </div>
                                <div className="bg-rose-50 p-6 rounded-3xl border border-rose-100">
                                    <p className="text-3xl font-black text-rose-500">24/7</p>
                                    <p className="text-sm text-slate-600 font-semibold mt-1">disponibile dal browser</p>
                                </div>
                            </div>
                        </section>

                        {/* Missione */}
                        <section>
                            <h2 className="text-2xl font-black text-slate-800 mb-4 flex items-center gap-3">
                                <span className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-sm">🌍</span>
                                Il nostro impegno
                            </h2>
                            <p className="mb-4">
                                Crediamo che l&apos;intelligenza artificiale possa essere un valido aiuto
                                quotidiano nello studio solo se usata con senso critico, onestà e attenzione
                                verso chi impara.
                            </p>
                            <p>
                                <strong>wolf.G AI</strong> continua a mantenere e migliorare Il Mio Geniotto
                                affinché resti uno spazio utile, chiaro e accessibile per studenti e famiglie,
                                sempre a fianco — e mai al posto — della scuola e dei libri di testo.
                            </p>
                        </section>

                    </div>
                </div>
            </div>
        </main>
    );
}
