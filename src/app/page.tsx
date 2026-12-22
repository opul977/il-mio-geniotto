import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FloatingSubjects from "@/components/FloatingSubjects";
import ReviewsSection from "@/components/ReviewsSection";
import FaqSection from "@/components/FaqSection";
import Link from "next/link";

import Signature from "@/components/Signature";

export default function Home() {
  return (
    <main className="min-h-screen mesh-gradient-light flex flex-col">
      <Navbar />
      <Hero />
      <FloatingSubjects />
      {/* Sezione Donazioni Volontarie */}
      <section className="py-20 bg-white/40 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <div className="bg-white/80 backdrop-blur-md rounded-[3rem] p-8 md:p-14 shadow-2xl border border-white flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
            <div className="space-y-4 max-w-xl">
              <h2 className="text-3xl sm:text-4xl font-black text-slate-800 tracking-tight">
                ☕ Offrimi un caffè
              </h2>
              <p className="text-slate-600 font-medium leading-relaxed text-base sm:text-lg">
                Il Mio Geniotto è un progetto educativo gratuito gestito da Giuseppe Lupo con il marchio wolf.G AI. Se desideri sostenerne i costi di gestione, puoi lasciare una donazione volontaria tramite PayPal. Il servizio resta accessibile gratuitamente anche senza donare.
              </p>
            </div>
            <div className="flex-shrink-0">
              <a
                href="https://www.paypal.com/donate/?business=opul77@yahoo.it&no_recurring=0&item_name=Offrimi+un+caff%C3%A8+per+Geniotto&currency_code=EUR"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-amber-100 hover:bg-amber-200 text-amber-800 font-black px-8 py-4 rounded-2xl shadow-lg hover:scale-105 active:scale-95 transition-all text-base"
              >
                <span className="text-2xl">☕</span>
                <span>Dona con PayPal</span>
              </a>
            </div>
          </div>
        </div>
      </section>
      <ReviewsSection />
      <section className="py-24 bg-white/50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <span className="bg-primary/10 text-primary px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 inline-block">Risorse Gratuite</span>
              <h2 className="text-4xl sm:text-5xl font-black text-slate-800 tracking-tight">Ultime dal <span className="text-primary">Blog</span></h2>
            </div>
            <Link href="/articoli" className="mt-6 md:mt-0 bg-white text-slate-800 border-2 border-slate-200 hover:border-primary hover:text-primary px-6 py-3 rounded-2xl font-bold transition-all shadow-sm">
              Vedi tutte le guide →
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "La Tecnica del Pomodoro: Come migliorare la concentrazione",
                desc: "Smetti di studiare per 4 ore di fila. Scopri la tecnica dei 25 minuti di focus per non affaticare la mente.",
                slug: "tecnica-pomodoro",
                cat: "Metodo"
              },
              {
                title: "DSA e Intelligenza Artificiale: Un supporto inclusivo",
                desc: "Come gli strumenti vocali e i tutor AI pazienti possono affiancare gli studenti con DSA nello studio quotidiano.",
                slug: "dsa-e-intelligenza-artificiale",
                cat: "Inclusione"
              },
              {
                title: "Come Scrivere un Tema di Italiano Ben Strutturato",
                desc: "La regola del 40-20-40. Come usare l'Intelligenza Artificiale per organizzare la scaletta senza farsi scrivere il tema.",
                slug: "come-scrivere-tema-italiano",
                cat: "Italiano"
              }
            ].map((art, i) => (
              <Link key={i} href={`/articoli/${art.slug}`} className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 hover:-translate-y-2 transition-transform group">
                <span className="text-xs font-black text-primary uppercase tracking-wider mb-3 block">{art.cat}</span>
                <h3 className="text-xl font-black text-slate-800 mb-3 group-hover:text-primary transition-colors">{art.title}</h3>
                <p className="text-slate-500 font-medium text-sm leading-relaxed">{art.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FaqSection />

      {/* Sezione Missione e Metodo */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <span className="bg-primary/10 text-primary px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-8 inline-block">La nostra visione</span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-800 tracking-tight mb-12 leading-tight">
            Perché abbiamo creato <span className="text-primary">Geniotto</span>
          </h2>
          <div className="bg-white/80 backdrop-blur-md rounded-[3rem] p-8 md:p-16 shadow-2xl border border-white text-left space-y-8">
            <p className="text-slate-600 font-medium leading-relaxed text-lg italic border-l-4 border-primary pl-6">
              &quot;L&apos;obiettivo non è dare risposte pronte, ma aiutare ogni studente a capire i passaggi logici.&quot;
            </p>
            <div className="prose prose-slate max-w-none text-slate-500 font-medium leading-relaxed space-y-6">
              <p>
                Il Mio Geniotto nasce per offrire un aiuto accessibile durante lo studio autonomo a casa. Troppo spesso, di fronte a un esercizio difficile, gli studenti cercano solo il risultato finale senza comprendere il procedimento, accumulando lacune nelle materie successive.
              </p>
              <p>
                In chat puoi scrivere una domanda oppure caricare la foto di un esercizio e scegliere il livello scolastico più adatto (<strong>Scuola Primaria</strong>, <strong>Media</strong> o <strong>Superiore</strong>). Geniotto organizza le spiegazioni passo dopo passo, chiarendo il ragionamento dietro ogni passaggio.
              </p>
              <p>
                Ogni utente dispone di <strong>10 gettoni gratuiti al giorno</strong>, pensati per favorire domande mirate e ragionate. Poiché i modelli di Intelligenza Artificiale possono comunque commettere errori, invitiamo sempre studenti e genitori a verificare le risposte sui propri libri di testo e a confrontarsi con i docenti in classe.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="p-12 text-center text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] bg-white/30 backdrop-blur-md border-t border-white/50">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-4">
          <div className="flex items-center gap-2 opacity-60">
            <span className="w-8 h-px bg-slate-300"></span>
            <span>Geniotto — Semplifica lo studio con l&apos;IA</span>
            <span className="w-8 h-px bg-slate-300"></span>
          </div>
          <p>© 2026 <span className="text-slate-600">wolf.G AI</span> · Giuseppe Lupo · Luogo di gestione — Palermo, Italia</p>
          <div className="flex flex-wrap justify-center gap-4 text-[9px] font-black text-slate-400">
            <a href="/privacy" className="hover:text-primary transition-colors">PRIVACY POLICY</a>
            <span className="opacity-30">•</span>
            <a href="/cookie-policy" className="hover:text-primary transition-colors">COOKIE POLICY</a>
            <span className="opacity-30">•</span>
            <a href="/termini" className="hover:text-primary transition-colors">TERMINI E CONDIZIONI</a>
            <span className="opacity-30">•</span>
            <a href="/chi-siamo" className="hover:text-primary transition-colors">CHI SIAMO</a>
            <span className="opacity-30">•</span>
            <a href="/contatti" className="hover:text-primary transition-colors">CONTATTI</a>
            <span className="opacity-30">•</span>
            <a href="/articoli" className="hover:text-primary transition-colors">BLOG & GUIDE</a>
          </div>
        </div>
      </footer>
    <Signature />
</main>
  );
}
