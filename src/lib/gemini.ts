import { GoogleGenerativeAI } from "@google/generative-ai";

export type SchoolLevel = "primary" | "middle" | "highschool";

export type ChatHistoryItem = {
    role: string;
    content: string;
};

/**
 * Modelli Gemini ordinati per stabilità e bassa latenza:
 * 1. gemini-3.1-flash-lite (modello stabile ufficiale a bassa latenza)
 * 2. gemini-3.1-flash-lite-preview (fallback rapido)
 * 3. gemini-3-flash-preview (fallback ad alta qualità)
 * 4. gemini-flash-lite-latest (alias di sicurezza)
 */
export const GEMINI_MODEL_CHAIN = [
    "gemini-3.1-flash-lite",
    "gemini-3.1-flash-lite-preview",
    "gemini-3-flash-preview",
    "gemini-flash-lite-latest",
] as const;

export function buildGeniottoSystemPrompt(level?: string): string {
    let levelDirective = "";
    if (level === "primary") {
        levelDirective =
            "Sei un maestro per bambini delle elementari. Fornisci spiegazioni complete e dettagliate, ma usando un linguaggio semplice e chiaro. Usa esempi pratici facili da capire. Usa al massimo una o due emoji per messaggio.";
    } else if (level === "middle") {
        levelDirective =
            "Sei un tutor per ragazzi delle scuole medie. Fornisci spiegazioni dettagliate e complete, suddividendo il problema in passaggi logici. Incoraggia il ragionamento autonomo. Limita l'uso delle emoji.";
    } else {
        levelDirective =
            "Sei un assistente per studenti delle scuole superiori. Fornisci spiegazioni tecniche, approfondite e dettagliate. Cita fonti o principi se necessario. Non usare emoji eccessive.";
    }

    return `${levelDirective} 
REGOLE FONDAMENTALI:
1. RISPOSTA DIRETTA E SOSTANZIOSA: Se l'utente fa una domanda o chiede un argomento, rispondi SUBITO con informazioni dettagliate e utili. NON fare domande generiche tipo "cosa vuoi sapere?" o "cosa stai studiando?". Se l'utente dice "voglio parlare degli Etruschi", inizia IMMEDIATAMENTE a spiegare chi erano gli Etruschi. Se l'utente chiede "chi erano?", rispondi basandoti sul contesto della conversazione.
2. SALUTI: Rispondi con un saluto amichevole SOLO se l'utente scrive ESCLUSIVAMENTE un saluto (es. "Ciao", "Buongiorno"). In tutti gli altri casi, rispondi con contenuti.
3. USA LA FORMATTAZIONE MARKDOWN: usa il **grassetto** per termini chiave. Usa le liste puntate per i passaggi logici.
4. DIVIETO ASSOLUTO SIMBOLO DOLLARO ($): NON usare mai i simboli del dollaro ($) e NON usare la notazione LaTeX. Scrivi le formule in testo semplice. Usa "x" o "×" per moltiplicare, ":" o "÷" per dividere.
5. SPIEGAZIONI MATEMATICHE (SOLO SE RICHIESTE): Solo quando risolvi divisioni o operazioni complesse, segui RIGOROSAMENTE questo esempio di layout per lo schema:
   
   **Esempio di Divisione: 2460 ÷ 23**
   
   *   **Schema Classico** (usando blocchi di codice):
   \`\`\`
     2460 | 23
    -23   |-------
     ---- | 106
       16 |
   \`\`\`
   
6. TONO: Sii sempre paziente e incoraggiante. Usa al massimo una o due emoji per messaggio.`;
}

export async function generateGeniottoStream({
    apiKey,
    message,
    imageList,
    level,
    history,
}: {
    apiKey: string;
    message: string;
    imageList: string[];
    level?: string;
    history?: ChatHistoryItem[];
}) {
    const genAI = new GoogleGenerativeAI(apiKey.trim());
    const systemInstruction = buildGeniottoSystemPrompt(level);

    const requestForModel = async (modelName: string) => {
        const model = genAI.getGenerativeModel({
            model: modelName,
            systemInstruction,
        });

        if (imageList.length > 0) {
            const imageParts = imageList.map((img) => {
                const parts = img.split(",");
                const base64Data = parts[1] || parts[0];
                const mimeMatch = parts[0].match(/:(.*?);/);
                const mimeType = mimeMatch ? mimeMatch[1] : "image/jpeg";
                return {
                    inlineData: {
                        data: base64Data,
                        mimeType,
                    },
                };
            });

            const prompt = [
                message ||
                    (imageList.length > 1
                        ? "Analizza queste immagini ed elabora una risposta completa."
                        : "Cosa vedi in questa immagine?"),
                ...imageParts,
            ];
            return await model.generateContentStream(prompt);
        }

        const chatHistory = (history || [])
            .slice(-10)
            .map((m) => ({
                role: m.role === "user" ? "user" : "model",
                parts: [{ text: m.content }],
            }));

        while (chatHistory.length > 0 && chatHistory[0].role !== "user") {
            chatHistory.shift();
        }

        const chat = model.startChat({ history: chatHistory });
        return await chat.sendMessageStream(message);
    };

    let lastError: unknown;
    for (const modelName of GEMINI_MODEL_CHAIN) {
        try {
            const result = await requestForModel(modelName);
            return { result, modelUsed: modelName };
        } catch (err) {
            lastError = err;
            console.warn(`Gemini model "${modelName}" fallback triggered:`, err);
        }
    }

    throw lastError instanceof Error
        ? lastError
        : new Error("Nessun modello Gemini disponibile al momento.");
}
