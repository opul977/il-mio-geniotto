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
                            <h2 className="text-xl font-black text-slate-800 mb-3">1. Titolare del Trattamento</h2>
                            <p>
                                Benvenuto su Il Mio Geniotto (ilmiogeniotto.it), progetto con finalità educativa senza scopo di lucro
                                gestito da <strong>Giuseppe Lupo</strong> tramite il marchio <strong>wolf.G AI</strong>{" "}
                                (<strong>Luogo di gestione — Palermo, Italia</strong>).
                                Questa Privacy Policy descrive i trattamenti di dati personali effettuati dal sito e dall&apos;applicazione
                                in base al loro effettivo funzionamento tecnico.
                            </p>
                            <p className="mt-2 text-sm text-slate-500 bg-slate-50 border border-slate-200 rounded-xl p-4">
                                <strong>Nota di trasparenza:</strong> alcuni dettagli amministrativi (eventuale indirizzo di recapito
                                completo o PEC se richiesto, unificazione dell&apos;indirizzo email ufficiale di contatto tra{" "}
                                <code>giupy.wolf77@gmail.com</code> e <code>supporto@ilmiogeniotto.it</code> /{" "}
                                <code>info@ilmiogeniotto.it</code> nella pagina Contatti, tempi massimi di conservazione definitivi su
                                Supabase e formalizzazione dei DPA con i fornitori) sono in corso di conferma a cura del titolare.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-black text-slate-800 mb-3">2. Dati trattati, finalità e basi giuridiche</h2>
                            <p>
                                In base alle funzionalità attive nel codice della piattaforma, vengono trattate le seguenti categorie di dati:
                            </p>
                            <ul className="list-disc pl-6 mt-3 space-y-3">
                                <li>
                                    <strong>Autenticazione e profilo utente:</strong> accesso tramite <strong>Google OAuth</strong> (sessione JWT
                                    gestita tramite NextAuth) oppure registrazione diretta con nome, indirizzo email, password protetta tramite
                                    hash <code>bcrypt</code> e <code>verification_token</code> salvati su database Supabase (tabella{" "}
                                    <code>profiles</code>), con invio dell&apos;email di conferma tramite server SMTP (Nodemailer). È inoltre
                                    previsto il supporto al token di autenticazione per l&apos;app mobile.<br />
                                    <span className="text-sm text-slate-500">
                                        <em>Base giuridica:</em> esecuzione del servizio richiesto dall&apos;utente / misure precontrattuali (art. 6, par. 1, lett. b GDPR).
                                    </span>
                                </li>
                                <li>
                                    <strong>Chat, immagini caricate e livello scolastico:</strong> i messaggi di testo, il livello scolastico
                                    selezionato (<code>primary</code>, <code>middle</code>, <code>highschool</code>), le eventuali immagini
                                    caricate e gli ultimi messaggi di contesto della conversazione vengono inviati alle API{" "}
                                    <strong>Google Gemini</strong> per generare le risposte del tutor. La cronologia (inclusi i dati delle
                                    immagini) è salvata sul database Supabase (tabella <code>chat_messages</code>, associata all&apos;account
                                    oppure all&apos;indirizzo IP per gli ospiti) e nella memoria locale del browser (<code>localStorage</code>).<br />
                                    <span className="text-sm text-slate-500">
                                        <em>Base giuridica:</em> esecuzione del servizio richiesto dall&apos;utente (art. 6, par. 1, lett. b GDPR).
                                    </span>
                                </li>
                                <li>
                                    <strong>Gestione gettoni giornalieri e indirizzi IP ospiti:</strong> per gli utenti registrati (tabella{" "}
                                    <code>user_usage</code>) e per gli utenti ospiti (tabella <code>guest_usage</code> tramite indirizzo IP
                                    rilevato dalla richiesta HTTP, header <code>x-forwarded-for</code>) vengono registrati i gettoni residui
                                    e la data/ora di ultimo utilizzo per gestire il limite giornaliero gratuito e prevenire abusi.<br />
                                    <span className="text-sm text-slate-500">
                                        <em>Base giuridica:</em> esecuzione del servizio e legittimo interesse del titolare alla sicurezza e
                                        alla prevenzione di abusi (art. 6, par. 1, lett. b ed f GDPR; il bilanciamento del legittimo interesse
                                        deve essere validato legalmente dal titolare).
                                    </span>
                                </li>
                                <li>
                                    <strong>Dettatura vocale:</strong> se attivata dall&apos;utente nella chat, la trascrizione vocale utilizza
                                    le API di riconoscimento vocale integrate nel browser (<strong>Web Speech API</strong>), previa autorizzazione
                                    esplicita all&apos;accesso al microfono sul dispositivo.<br />
                                    <span className="text-sm text-slate-500">
                                        <em>Base giuridica:</em> esecuzione della funzionalità richiesta dall&apos;utente (art. 6, par. 1, lett. b GDPR),
                                        previa autorizzazione hardware sul dispositivo.
                                    </span>
                                </li>
                                <li>
                                    <strong>Recensioni pubbliche:</strong> il modulo recensioni in home page raccoglie il nome inserito
                                    dall&apos;utente, la valutazione in stelle e il testo del commento (sottoposti a filtro automatico per parole
                                    inappropriate) salvandoli su Supabase (tabella <code>reviews</code>) per la pubblicazione sul sito.<br />
                                    <span className="text-sm text-slate-500">
                                        <em>Base giuridica:</em> esecuzione della pubblicazione volontaria richiesta dall&apos;utente / consenso
                                        (art. 6, par. 1, lett. a o b GDPR, da confermare a cura del titolare).
                                    </span>
                                </li>
                                <li>
                                    <strong>Presa visione e cronologia locale (<code>localStorage</code>):</strong> la conferma del banner
                                    informativo sui cookie tecnici (<code>geniotto_cookie_consent_v1</code>) e la copia locale della cronologia
                                    chat (<code>geniotto_conversations_v2</code>) sono salvate nel browser.<br />
                                    <span className="text-sm text-slate-500">
                                        <em>Base giuridica:</em> funzionamento tecnico richiesto dall&apos;utente e adempimento di obblighi
                                        informativi (art. 6, par. 1, lett. b e c GDPR).
                                    </span>
                                </li>
                                <li>
                                    <strong>Donazioni volontarie (PayPal):</strong> l&apos;eventuale donazione volontaria a sostegno del
                                    progetto educativo avviene esclusivamente su piattaforma esterna <strong>PayPal</strong>, soggetta
                                    all&apos;informativa sulla privacy e alle condizioni di servizio di PayPal. Il sito non raccoglie né
                                    conserva dati di pagamento o carte.
                                </li>
                            </ul>
                            <p className="mt-3 text-sm text-slate-500 italic">
                                Nota: l&apos;inquadramento giuridico definitivo delle singole basi giuridiche e la valutazione del legittimo
                                interesse devono essere validati legalmente dal titolare del trattamento.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-black text-slate-800 mb-3">3. Tempi di conservazione dei dati</h2>
                            <p>
                                In base a quanto implementato attualmente nel codice:
                            </p>
                            <ul className="list-disc pl-6 mt-2 space-y-2">
                                <li>
                                    <strong>Database server (Supabase):</strong> sulle tabelle <code>profiles</code>,{" "}
                                    <code>chat_messages</code>, <code>user_usage</code>, <code>guest_usage</code> e <code>reviews</code>{" "}
                                    non è attualmente configurata alcuna procedura automatica di cancellazione periodica o scadenza (TTL).
                                    I dati restano pertanto conservati fino a richiesta di cancellazione o intervento manuale.
                                </li>
                                <li>
                                    <strong>Memoria locale del browser (<code>localStorage</code>):</strong> i dati salvati in{" "}
                                    <code>geniotto_cookie_consent_v1</code> e <code>geniotto_conversations_v2</code> restano sul dispositivo
                                    dell&apos;utente finché non vengono eliminati tramite i controlli dell&apos;interfaccia o svuotando la
                                    cache/dati del sito dal browser.
                                </li>
                            </ul>
                            <p className="mt-2 text-sm text-slate-500">
                                I tempi massimi di conservazione definitivi per ciascuna categoria di dati (in particolare per log IP ospiti,
                                cronologia chat e account inattivi) devono essere stabiliti e formalizzati dal titolare.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-black text-slate-800 mb-3">4. Fornitori, destinatari e trasferimenti extra-UE</h2>
                            <p>
                                Per erogare il servizio, i dati possono essere trattati tramite i seguenti fornitori tecnici effettivamente
                                integrati nella piattaforma:
                            </p>
                            <ul className="list-disc pl-6 mt-2 space-y-1.5">
                                <li><strong>Supabase:</strong> database e archiviazione dati di profili, chat, utilizzo gettoni e recensioni.</li>
                                <li><strong>Google Gemini API:</strong> elaborazione tramite intelligenza artificiale dei messaggi e delle immagini inviate in chat.</li>
                                <li><strong>Google OAuth:</strong> servizio di autenticazione tramite account Google.</li>
                                <li><strong>Server SMTP / Nodemailer:</strong> invio delle email di verifica dell&apos;account.</li>
                                <li><strong>Vercel:</strong> infrastruttura di hosting ed esecuzione dell&apos;applicazione web.</li>
                            </ul>
                            <p className="mt-3">
                                Alcuni dei fornitori sopra indicati (in particolare Google, Vercel e le relative infrastrutture cloud) hanno
                                sede o possono trattare dati negli Stati Uniti o in altri Paesi al di fuori dello Spazio Economico Europeo (SEE).
                                Il titolare è tenuto a verificare e documentare le garanzie di trasferimento applicabili ai sensi del Capo V
                                del GDPR (quali decisioni di adeguatezza come l&apos;EU-U.S. Data Privacy Framework, Clausole Contrattuali Tipo
                                e accordi sul trattamento dei dati / DPA con i fornitori).
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-black text-slate-800 mb-3">5. Tutela dei Minori</h2>
                            <p>
                                Il Mio Geniotto è pensato anche per studenti della scuola primaria, secondaria di primo grado e superiore.
                                In Italia, ai sensi dell&apos;art. 2-quinquies del D.Lgs. 196/2003 (in attuazione dell&apos;art. 8 GDPR),
                                il consenso al trattamento dei dati personali nell&apos;ambito dei servizi della società dell&apos;informazione
                                è valido a partire dai <strong>14 anni</strong>. Per i minori di 14 anni è necessario il consenso espresso e la
                                supervisione di chi esercita la responsabilità genitoriale (genitore o tutore legale).
                            </p>
                            <p className="mt-2">
                                Segnaliamo con trasparenza che <strong>nel codice attuale non è implementata una verifica tecnica dell&apos;età</strong>{" "}
                                né un meccanismo automatico di verifica del consenso genitoriale: invitiamo pertanto genitori e tutori a
                                vigilare sull&apos;utilizzo del servizio da parte dei minori.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-black text-slate-800 mb-3">6. Cookie e Archiviazione Locale</h2>
                            <p>
                                Il sito utilizza esclusivamente cookie tecnici essenziali per l&apos;autenticazione (NextAuth) e la memoria
                                locale del browser (<code>localStorage</code>) per salvare la presa visione dell&apos;informativa e la
                                cronologia locale della chat, senza cookie pubblicitari, di profilazione o analitici di terze parti.
                                Per i dettagli completi consulta la nostra{" "}
                                <a href="/cookie-policy" className="text-primary underline">Cookie Policy</a>.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-black text-slate-800 mb-3">7. Sicurezza</h2>
                            <p>
                                Nessun metodo di trasmissione o archiviazione su Internet può garantire una sicurezza assoluta al 100%.
                                Invitiamo gli utenti, e in particolare i minori insieme ai loro genitori, a non inserire nelle conversazioni
                                dati sensibili, dati anagrafici completi o informazioni personali non necessarie allo svolgimento dei compiti.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-black text-slate-800 mb-3">8. Diritti dell&apos;Interessato</h2>
                            <p>
                                Nei casi previsti dal GDPR (artt. 15–22 e 77), puoi esercitare in qualsiasi momento i seguenti diritti:
                            </p>
                            <ul className="list-disc pl-6 mt-2 space-y-1">
                                <li><strong>Accesso:</strong> ottenere conferma del trattamento e copia dei dati personali trattati;</li>
                                <li><strong>Rettifica:</strong> chiedere la correzione di dati inesatti o l&apos;integrazione di quelli incompleti;</li>
                                <li><strong>Cancellazione:</strong> richiedere l&apos;eliminazione dei tuoi dati personali (&quot;diritto all&apos;oblio&quot;);</li>
                                <li><strong>Limitazione:</strong> ottenere la limitazione del trattamento nei casi previsti dalla legge;</li>
                                <li><strong>Opposizione:</strong> opporti al trattamento basato sul legittimo interesse del titolare;</li>
                                <li><strong>Portabilità:</strong> ricevere i dati forniti in formato strutturato e leggibile da dispositivo automatico;</li>
                                <li><strong>Revoca del consenso:</strong> revocare in qualsiasi momento l&apos;eventuale consenso prestato, senza pregiudicare la liceità del trattamento basata sul consenso prima della revoca;</li>
                                <li>
                                    <strong>Reclamo:</strong> proporre reclamo al{" "}
                                    <a
                                        href="https://www.garanteprivacy.it"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-primary underline"
                                    >
                                        Garante per la protezione dei dati personali
                                    </a>.
                                </li>
                            </ul>
                        </section>

                        <section id="delete-account" className="bg-red-50/50 border-2 border-red-100 p-6 rounded-2xl mt-8">
                            <h2 className="text-xl font-black text-red-600 mb-3 flex items-center gap-2">
                                <span>🗑️</span> 9. Differenza tra eliminazione locale e cancellazione dal server
                            </h2>
                            <p className="mb-4">
                                È importante distinguere tra la pulizia della chat sul tuo dispositivo e la cancellazione effettiva dai nostri server:
                            </p>
                            <ul className="list-disc pl-6 mb-4 space-y-2">
                                <li>
                                    <strong>Eliminazione locale (&quot;Elimina chat&quot; / &quot;Svuota&quot;):</strong> i pulsanti presenti
                                    nell&apos;interfaccia web rimuovono esclusivamente la copia della conversazione salvata localmente nel
                                    tuo browser (<code>localStorage</code>). Questa azione <strong>non cancella</strong> i messaggi già salvati
                                    sul database server (<code>chat_messages</code>), né il tuo account o i dati di utilizzo.
                                </li>
                                <li>
                                    <strong>Cancellazione definitiva dal server:</strong> per ottenere la rimozione completa del tuo account
                                    e di tutti i dati associati dal database server, è necessario inviare una richiesta via email al titolare.
                                </li>
                            </ul>

                            <h3 className="font-bold text-slate-800 mt-4 mb-2">Come richiedere l&apos;eliminazione dal server:</h3>
                            <ul className="bg-white/60 border-l-4 border-red-400 p-4 rounded-r-xl mb-4 space-y-2">
                                <li><strong>Via email:</strong> Invia una richiesta di cancellazione a:<br/>
                                    <span className="bg-primary/10 text-primary px-2 py-1 rounded font-bold inline-block mt-1 mb-1">giupy.wolf77@gmail.com</span><br/>
                                    con oggetto <em>&quot;Richiesta eliminazione account Geniotto&quot;</em> indicando l&apos;indirizzo email di registrazione.
                                </li>
                            </ul>

                            <h3 className="font-bold text-slate-800 mt-4 mb-2">Dati oggetto di eliminazione su richiesta:</h3>
                            <ul className="mb-2 space-y-1">
                                <li>• Account utente e credenziali salvate su Supabase (<code>profiles</code>, <code>user_usage</code>)</li>
                                <li>• Cronologia conversazioni e immagini associate all&apos;account (<code>chat_messages</code>)</li>
                            </ul>
                        </section>

                        <section className="mt-8">
                            <h2 className="text-xl font-black text-slate-800 mb-3">10. Contatti</h2>
                            <p>
                                Per qualsiasi domanda riguardante questa Privacy Policy o per esercitare i tuoi diritti, puoi contattare il
                                titolare del trattamento (<strong>Giuseppe Lupo</strong> — marchio <strong>wolf.G AI</strong>, Palermo, Italia)
                                all&apos;indirizzo email:{" "}
                                <span className="font-bold text-primary">giupy.wolf77@gmail.com</span>{" "}
                                <span className="text-sm text-slate-500">
                                    (recapito da confermare/unificare con gli indirizzi della pagina Contatti a cura del proprietario).
                                </span>
                            </p>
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
