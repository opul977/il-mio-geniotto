"use client";

import { useState, useRef, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Image from "next/image";
import { useSession } from "next-auth/react";
import RewardAdModal from "@/components/RewardAdModal";
import AuthBlockModal from "@/components/AuthBlockModal";
import ReactMarkdown from "react-markdown";

type RetryPayload = {
    messageText: string;
    images: string[];
    level: "primary" | "middle" | "highschool";
};

type Message = {
    role: "user" | "assistant";
    content: string;
    image?: string;
    images?: string[];
    isError?: boolean;
    isInterrupted?: boolean;
    retryPayload?: RetryPayload;
};

type Conversation = {
    id: string;
    title: string;
    messages: Message[];
    lastActivity: string;
};

const DEFAULT_WELCOME: Message = {
    role: "assistant",
    content: "Ciao! Sono Geniotto. Come posso aiutarti oggi?"
};

interface SpeechRecognitionEvent extends Event {
    results: {
        [index: number]: {
            [index: number]: {
                transcript: string;
            };
        };
    };
}

interface SpeechRecognition extends EventTarget {
    lang: string;
    continuous: boolean;
    interimResults: boolean;
    onstart: () => void;
    onend: () => void;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onerror: (event: any) => void;
    onresult: (event: SpeechRecognitionEvent) => void;
    start: () => void;
    stop: () => void;
}

declare global {
    interface Window {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        SpeechRecognition: any;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        webkitSpeechRecognition: any;
    }
}

export default function ChatPage() {
    const { data: session } = useSession();
    const [messages, setMessages] = useState<Message[]>([DEFAULT_WELCOME]);
    const [conversations, setConversations] = useState<Conversation[]>([]);
    const [activeConversationId, setActiveConversationId] = useState<string>("");
    const [input, setInput] = useState("");
    const [level, setLevel] = useState<"primary" | "middle" | "highschool">("primary");
    const [tokens, setTokens] = useState(10);
    const [isLoading, setIsLoading] = useState(false);
    const [isThinking, setIsThinking] = useState(false);
    const [isStreaming, setIsStreaming] = useState(false);
    const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
    const [isListening, setIsListening] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [isAudioEnabled, setIsAudioEnabled] = useState(false);
    const [isRewardModalOpen, setIsRewardModalOpen] = useState(false);
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [selectedImages, setSelectedImages] = useState<string[]>([]);
    const [showTokenInfo, setShowTokenInfo] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const abortControllerRef = useRef<AbortController | null>(null);

    // Salva le conversazioni in localStorage
    const saveToLocalStorage = (convList: Conversation[]) => {
        try {
            if (typeof window !== "undefined") {
                localStorage.setItem("geniotto_conversations_v2", JSON.stringify(convList));
            }
        } catch (e) {
            console.error("Errore salvataggio localStorage:", e);
        }
    };

    // Aggiorna o crea la conversazione corrente sia in stato che su disco
    const updateCurrentConversation = (newMessages: Message[], convId: string) => {
        setConversations(prev => {
            const firstUser = newMessages.find(m => m.role === 'user');
            const newTitle = firstUser 
                ? (firstUser.content.length > 32 ? firstUser.content.substring(0, 32) + "..." : firstUser.content) 
                : "Nuova chat";

            let found = false;
            const updated = prev.map(c => {
                if (c.id === convId) {
                    found = true;
                    return {
                        ...c,
                        title: c.title === "Nuova chat" ? newTitle : c.title,
                        messages: newMessages,
                        lastActivity: new Date().toISOString()
                    };
                }
                return c;
            });

            if (!found) {
                updated.unshift({
                    id: convId,
                    title: newTitle,
                    messages: newMessages,
                    lastActivity: new Date().toISOString()
                });
            }

            // Ordina dalla più recente alla meno recente
            updated.sort((a, b) => new Date(b.lastActivity).getTime() - new Date(a.lastActivity).getTime());
            saveToLocalStorage(updated);
            return updated;
        });
    };

    // Inizializzazione: carica gettoni, localStorage e poi sincronizza con il server
    useEffect(() => {
        // 1. Gettoni
        fetch('/api/tokens/check')
            .then(res => res.json())
            .then(data => { if (data.tokens !== undefined) setTokens(data.tokens); })
            .catch(err => console.error("Error fetching tokens:", err));

        // 2. Carica da localStorage (immediato e sempre persistente)
        let localConvs: Conversation[] = [];
        try {
            const stored = localStorage.getItem("geniotto_conversations_v2");
            if (stored) {
                const parsed = JSON.parse(stored);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    localConvs = parsed;
                }
            }
        } catch (e) {
            console.error("Errore lettura cache locale:", e);
        }

        if (localConvs.length > 0) {
            setConversations(localConvs);
            const active = localConvs[0];
            setActiveConversationId(active.id);
            setMessages(active.messages);
        } else {
            const initialId = `conv-${Date.now()}`;
            const initialConv: Conversation = {
                id: initialId,
                title: "Nuova chat",
                messages: [DEFAULT_WELCOME],
                lastActivity: new Date().toISOString()
            };
            setConversations([initialConv]);
            setActiveConversationId(initialId);
            setMessages([DEFAULT_WELCOME]);
            saveToLocalStorage([initialConv]);
        }

        // 3. Prova a sincronizzare la cronologia server (se disponibile)
        fetch("/api/chat/history")
            .then(res => res.json())
            .then(data => {
                if (data.messages && data.messages.length > 0) {
                    setConversations(prev => {
                        const hasUser = prev.some(c => c.messages.some(m => m.role === 'user'));
                        if (!hasUser) {
                            // Importa cronologia remota
                            const remoteMsgs: Message[] = [
                                {
                                    role: "assistant",
                                    content: data.source === 'account'
                                        ? "Bentornato! Ecco le nostre ultime conversazioni:"
                                        : "Bentornato! Ho ritrovato la tua cronologia 🔍"
                                },
                                ...data.messages.map((m: { role: string; content: string; image_url?: string }) => {
                                    let imgList: string[] | undefined = undefined;
                                    if (m.image_url) {
                                        try {
                                            const parsed = JSON.parse(m.image_url);
                                            if (Array.isArray(parsed)) imgList = parsed;
                                        } catch {
                                            imgList = [m.image_url];
                                        }
                                    }
                                    return {
                                        role: m.role as "user" | "assistant",
                                        content: m.content,
                                        image: imgList?.[0] || m.image_url,
                                        images: imgList
                                    };
                                })
                            ];

                            const firstUser = data.messages.find((m: { role: string }) => m.role === 'user');
                            const remoteTitle = firstUser 
                                ? (firstUser.content.length > 30 ? firstUser.content.substring(0, 30) + "..." : firstUser.content) 
                                : "Chat precedente";

                            const remoteConv: Conversation = {
                                id: `remote-${Date.now()}`,
                                title: remoteTitle,
                                messages: remoteMsgs,
                                lastActivity: new Date().toISOString()
                            };

                            const merged = [remoteConv];
                            saveToLocalStorage(merged);
                            setActiveConversationId(remoteConv.id);
                            setMessages(remoteMsgs);
                            return merged;
                        }
                        return prev;
                    });
                }
            })
            .catch(err => console.warn("Cronologia remota non disponibile:", err));
    }, []);

    useEffect(() => {
        if (typeof window !== 'undefined' && window.speechSynthesis) {
            window.speechSynthesis.getVoices();
        }
    }, []);

    const cleanTextForSpeech = (text: string) => {
        return text
            .replace(/[*_#~`]/g, '')
            .replace(/[^\w\s.,!?;:áéíóúàèìòù\']|_/gi, ' ')
            .replace(/\s+/g, ' ')
            .replace(/\s+([.,!?;:])/g, '$1')
            .trim();
    };

    const speak = (text: string, clearQueue = true) => {
        if (!('speechSynthesis' in window)) return;
        if (clearQueue) window.speechSynthesis.cancel();

        const cleanedText = cleanTextForSpeech(text);
        if (!cleanedText || cleanedText.length < 2) return;

        const utterance = new SpeechSynthesisUtterance(cleanedText);
        utterance.lang = 'it-IT';

        const voices = window.speechSynthesis.getVoices();
        const italianVoices = voices.filter(v => v.lang.startsWith('it'));
        const premiumVoice =
            italianVoices.find(v => v.name.includes('Google') && v.name.includes('Natural')) ||
            italianVoices.find(v => v.name.includes('Google')) ||
            italianVoices.find(v => v.name.includes('Natural')) ||
            italianVoices.find(v => v.name.includes('High Quality')) ||
            italianVoices[0];

        if (premiumVoice) utterance.voice = premiumVoice;

        utterance.rate = 0.9;
        utterance.pitch = 1.0;
        utterance.volume = 1.0;
        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = (e) => { console.error("Errore sintesi vocale:", e); setIsSpeaking(false); };

        window.speechSynthesis.speak(utterance);
    };

    const startSpeechRecognition = () => {
        const SpeechRecognitionClass =
            typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);

        if (!SpeechRecognitionClass) {
            alert("Il tuo browser non supporta la dettatura vocale. Prova con Chrome!");
            return;
        }

        const recognition = new SpeechRecognitionClass() as SpeechRecognition;
        recognition.lang = 'it-IT';
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.onstart = () => setIsListening(true);
        recognition.onend = () => setIsListening(false);
        recognition.onerror = () => setIsListening(false);
        recognition.onresult = (event: SpeechRecognitionEvent) => {
            const transcript = event.results[0][0].transcript;
            setInput(prev => prev ? `${prev} ${transcript}` : transcript);
        };
        recognition.start();
    };

    const scrollToBottom = (instant = false) => {
        messagesEndRef.current?.scrollIntoView({ behavior: instant ? "auto" : "smooth" });
    };

    useEffect(() => {
        scrollToBottom(isStreaming);
    }, [messages, isThinking, isStreaming]);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            const newImages: string[] = [];
            let filesRead = 0;
            const totalFiles = files.length;

            Array.from(files).forEach(file => {
                const reader = new FileReader();
                reader.onloadend = () => {
                    if (reader.result) {
                        newImages.push(reader.result as string);
                    }
                    filesRead++;
                    if (filesRead === totalFiles) {
                        setSelectedImages(prev => [...prev, ...newImages]);
                    }
                };
                reader.readAsDataURL(file);
            });
        }
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const removeImage = (indexToRemove: number) => {
        setSelectedImages(prev => prev.filter((_, idx) => idx !== indexToRemove));
    };

    const abortActiveStream = () => {
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
            abortControllerRef.current = null;
        }
        setIsLoading(false);
        setIsThinking(false);
        setIsStreaming(false);
    };

    // Crea una nuova chat
    const handleNewChat = () => {
        abortActiveStream();
        const newId = `conv-${Date.now()}`;
        const newConv: Conversation = {
            id: newId,
            title: "Nuova chat",
            messages: [DEFAULT_WELCOME],
            lastActivity: new Date().toISOString()
        };

        setConversations(prev => {
            // Rimuovi eventuali chat vuote precedenti
            const cleaned = prev.filter(c => c.messages.some(m => m.role === 'user'));
            const updated = [newConv, ...cleaned];
            saveToLocalStorage(updated);
            return updated;
        });

        setActiveConversationId(newId);
        setMessages([DEFAULT_WELCOME]);
        setInput("");
        setSelectedImages([]);
        setIsSidebarOpen(false);
    };

    // Seleziona una conversazione dalla sidebar
    const handleSelectConversation = (convId: string) => {
        abortActiveStream();
        const target = conversations.find(c => c.id === convId);
        if (target) {
            setActiveConversationId(target.id);
            setMessages(target.messages);
            setIsSidebarOpen(false);
        }
    };

    // Elimina una conversazione
    const handleDeleteConversation = (convId: string, e: React.MouseEvent) => {
        e.stopPropagation();
        if (!confirm("Sei sicuro di voler eliminare questa chat?")) return;

        setConversations(prev => {
            const filtered = prev.filter(c => c.id !== convId);
            saveToLocalStorage(filtered);

            if (activeConversationId === convId) {
                if (filtered.length > 0) {
                    setActiveConversationId(filtered[0].id);
                    setMessages(filtered[0].messages);
                } else {
                    const freshId = `conv-${Date.now()}`;
                    const freshConv: Conversation = {
                        id: freshId,
                        title: "Nuova chat",
                        messages: [DEFAULT_WELCOME],
                        lastActivity: new Date().toISOString()
                    };
                    saveToLocalStorage([freshConv]);
                    setActiveConversationId(freshId);
                    setMessages([DEFAULT_WELCOME]);
                    return [freshConv];
                }
            }
            return filtered;
        });
    };

    // Svuota l'intera cronologia
    const handleClearAllConversations = () => {
        if (!confirm("Sei sicuro di voler cancellare tutta la cronologia delle chat?")) return;
        abortActiveStream();
        const freshId = `conv-${Date.now()}`;
        const freshConv: Conversation = {
            id: freshId,
            title: "Nuova chat",
            messages: [DEFAULT_WELCOME],
            lastActivity: new Date().toISOString()
        };
        saveToLocalStorage([freshConv]);
        setConversations([freshConv]);
        setActiveConversationId(freshId);
        setMessages([DEFAULT_WELCOME]);
    };

    const executeChatRequest = async ({
        messageText,
        imagesToSend,
        targetLevel,
        baseMessagesWithUser,
        historyMessages,
        activeId
    }: {
        messageText: string;
        imagesToSend: string[];
        targetLevel: "primary" | "middle" | "highschool";
        baseMessagesWithUser: Message[];
        historyMessages: Message[];
        activeId: string;
    }) => {
        abortActiveStream();
        const controller = new AbortController();
        abortControllerRef.current = controller;

        setIsLoading(true);
        setIsThinking(true);
        setIsStreaming(false);

        let assistantMessage = "";
        let hasReceivedText = false;

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                signal: controller.signal,
                body: JSON.stringify({
                    message: messageText,
                    images: imagesToSend,
                    image: imagesToSend[0] || null,
                    level: targetLevel,
                    history: historyMessages.slice(-10).map(m => ({ role: m.role, content: m.content })),
                })
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                if (response.status === 403) {
                    if (errorData.code === "GUEST_LIMIT_REACHED") setIsAuthModalOpen(true);
                    else setIsRewardModalOpen(true);
                    throw new Error("Token esauriti");
                }
                if (response.status === 401) {
                    throw new Error("Unauthorized");
                }
                throw new Error(errorData.error || `Errore del server (${response.status})`);
            }

            const reader = response.body?.getReader();
            const decoder = new TextDecoder();
            if (!reader) throw new Error("Impossibile leggere la risposta dal server.");

            let latestMessages = baseMessagesWithUser;

            while (true) {
                const { done, value } = await reader.read();
                if (done) {
                    const remaining = decoder.decode();
                    if (remaining) {
                        assistantMessage += remaining;
                        if (!hasReceivedText && assistantMessage.trim().length > 0) {
                            hasReceivedText = true;
                            setIsThinking(false);
                            setIsStreaming(true);
                        }
                        if (hasReceivedText) {
                            latestMessages = [
                                ...baseMessagesWithUser,
                                { role: "assistant" as const, content: assistantMessage }
                            ];
                            setMessages(latestMessages);
                        }
                    }
                    break;
                }

                const chunkText = decoder.decode(value, { stream: true });
                if (chunkText) {
                    assistantMessage += chunkText;
                    if (!hasReceivedText && assistantMessage.trim().length > 0) {
                        hasReceivedText = true;
                        setIsThinking(false);
                        setIsStreaming(true);
                    }
                    if (hasReceivedText) {
                        latestMessages = [
                            ...baseMessagesWithUser,
                            { role: "assistant" as const, content: assistantMessage }
                        ];
                        setMessages(latestMessages);
                    }
                }
            }

            if (!assistantMessage.trim()) {
                throw new Error("EMPTY_RESPONSE");
            }

            // Salva la chat finale aggiornata
            updateCurrentConversation(latestMessages, activeId);
            setTokens(prev => Math.max(0, prev - 1));

            if (isAudioEnabled && assistantMessage) {
                speak(assistantMessage);
            }
        } catch (error: unknown) {
            const err = error as Error;
            if (err.name === "AbortError") {
                return;
            }
            console.error("Chat Error:", err);

            if (err.message !== "Token esauriti") {
                const retryPayload: RetryPayload = {
                    messageText,
                    images: imagesToSend,
                    level: targetLevel,
                };

                const isPartialStream = hasReceivedText && assistantMessage.trim().length > 0;
                const errorText =
                    err.message === "Unauthorized"
                        ? "Ehi! Per parlare con me devi prima fare l'accesso! 🐺"
                        : err.message === "EMPTY_RESPONSE"
                            ? "Geniotto non ha restituito alcuna risposta. La connessione potrebbe essersi interrotta."
                            : err.name === "TypeError"
                                ? "Connessione interrotta o errore di rete. Controlla internet e riprova."
                                : (err.message || "Geniotto ha avuto un piccolo intoppo... Riprova tra un attimo! 🤖");

                const errorMsg: Message = isPartialStream
                    ? {
                        role: "assistant",
                        content: assistantMessage,
                        isError: true,
                        isInterrupted: true,
                        retryPayload,
                    }
                    : {
                        role: "assistant",
                        content: errorText,
                        isError: true,
                        isInterrupted: false,
                        retryPayload,
                    };

                const withError = [...baseMessagesWithUser, errorMsg];
                setMessages(withError);
                updateCurrentConversation(withError, activeId);
            }
        } finally {
            if (abortControllerRef.current === controller) {
                abortControllerRef.current = null;
            }
            setIsLoading(false);
            setIsThinking(false);
            setIsStreaming(false);
        }
    };

    const handleSend = async (customText?: string, customImages?: string[], customLevel?: "primary" | "middle" | "highschool") => {
        const rawText = customText !== undefined ? customText : input;
        const imagesToSend = customImages || selectedImages;
        if ((!rawText.trim() && imagesToSend.length === 0) || isLoading) return;

        if (tokens <= 0) {
            if (!session) setIsAuthModalOpen(true);
            else setIsRewardModalOpen(true);
            return;
        }

        const activeId = activeConversationId || `conv-${Date.now()}`;
        if (!activeConversationId) setActiveConversationId(activeId);

        const messageText = rawText.trim() || (imagesToSend.length > 1 ? "Analizza queste foto" : "Analizza questa foto");
        const targetLevel = customLevel || level;

        const userMessage: Message = { 
            role: "user", 
            content: messageText, 
            image: imagesToSend[0] || undefined,
            images: imagesToSend.length > 0 ? imagesToSend : undefined
        };

        const historyBeforeSend = messages.filter(m => !m.isError);
        const newMessagesWithUser = [...messages, userMessage];
        setMessages(newMessagesWithUser);
        updateCurrentConversation(newMessagesWithUser, activeId);
        setInput("");
        setSelectedImages([]);

        await executeChatRequest({
            messageText,
            imagesToSend,
            targetLevel,
            baseMessagesWithUser: newMessagesWithUser,
            historyMessages: historyBeforeSend,
            activeId,
        });
    };

    const handleRetry = async (msgIndex: number) => {
        if (isLoading) return;

        if (tokens <= 0) {
            if (!session) setIsAuthModalOpen(true);
            else setIsRewardModalOpen(true);
            return;
        }

        const targetMsg = messages[msgIndex];
        const prevUserMsg = msgIndex > 0 && messages[msgIndex - 1]?.role === "user"
            ? messages[msgIndex - 1]
            : null;

        const messageText = targetMsg?.retryPayload?.messageText || prevUserMsg?.content || "";
        const imagesToSend = targetMsg?.retryPayload?.images || prevUserMsg?.images || (prevUserMsg?.image ? [prevUserMsg.image] : []);
        const targetLevel = targetMsg?.retryPayload?.level || level;

        if (!messageText && imagesToSend.length === 0) return;

        const activeId = activeConversationId || `conv-${Date.now()}`;
        const baseMessagesWithUser = messages.slice(0, msgIndex);
        const historyBeforeUser = messages.slice(0, Math.max(0, msgIndex - 1)).filter(m => !m.isError);

        setMessages(baseMessagesWithUser);
        updateCurrentConversation(baseMessagesWithUser, activeId);

        await executeChatRequest({
            messageText,
            imagesToSend,
            targetLevel,
            baseMessagesWithUser,
            historyMessages: historyBeforeUser,
            activeId,
        });
    };

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const urlParams = new URLSearchParams(window.location.search);
            const query = urlParams.get('q');
            const urlLevel = urlParams.get('level') as "primary" | "middle" | "highschool" | null;

            if (urlLevel && ["primary", "middle", "highschool"].includes(urlLevel)) setLevel(urlLevel);

            if (query && !isLoading) {
                window.history.replaceState({}, document.title, window.location.pathname);
                setTimeout(() => {
                    handleSend(query, undefined, urlLevel && ["primary", "middle", "highschool"].includes(urlLevel) ? urlLevel : undefined);
                }, 500);
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const userConversationsCount = conversations.filter(c => c.messages.some(m => m.role === 'user')).length;

    return (
        <main className="h-[100dvh] bg-[#f9fafb] flex overflow-hidden font-sans">
            {/* Sidebar con Cronologia Persistente */}
            <aside className={`
                fixed inset-y-0 left-0 z-[60] w-[85vw] max-w-72 bg-white border-r border-slate-200 flex flex-col shrink-0 transition-transform duration-300 ease-in-out md:relative md:z-auto md:w-72 md:translate-x-0
                ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
            `}>
                {/* Nuova Chat */}
                <div className="p-4 border-b border-slate-100 flex items-center justify-between gap-2">
                    <button 
                        onClick={handleNewChat}
                        className="flex-1 flex items-center justify-center gap-2.5 bg-blue-50/80 hover:bg-blue-100/90 border border-blue-200/80 p-3.5 rounded-2xl transition-all group shadow-sm active:scale-95 min-h-[44px]"
                    >
                        <span className="text-lg group-hover:scale-110 transition-transform">➕</span>
                        <span className="font-black text-xs uppercase tracking-wider text-primary">Nuova Chat</span>
                    </button>
                    <button 
                        onClick={() => setIsSidebarOpen(false)} 
                        aria-label="Chiudi cronologia"
                        className="md:hidden w-11 h-11 flex items-center justify-center rounded-xl bg-slate-100 text-slate-600 font-bold active:scale-95"
                    >
                        ✕
                    </button>
                </div>

                {/* Lista Chat Salvate */}
                <div className="flex-1 overflow-y-auto px-3 py-4 space-y-4 custom-scrollbar">
                    <div className="flex items-center justify-between px-2">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block">
                            Le tue Chat ({userConversationsCount})
                        </span>
                        {userConversationsCount > 1 && (
                            <button 
                                onClick={handleClearAllConversations}
                                className="text-[10px] text-slate-400 hover:text-red-500 font-bold transition-colors"
                                title="Elimina tutte le chat"
                            >
                                Svuota
                            </button>
                        )}
                    </div>

                    <div className="space-y-1.5">
                        {conversations.map((conv) => {
                            const isActive = conv.id === activeConversationId;
                            const userMsgCount = conv.messages.filter(m => m.role === 'user').length;
                            return (
                                <div
                                    key={conv.id}
                                    onClick={() => handleSelectConversation(conv.id)}
                                    className={`group w-full flex items-center justify-between p-3 rounded-2xl cursor-pointer transition-all border ${
                                        isActive
                                            ? "bg-blue-50/90 border-blue-200 text-primary shadow-sm"
                                            : "hover:bg-slate-50 border-transparent text-slate-600"
                                    }`}
                                >
                                    <div className="flex items-center gap-2.5 min-w-0 flex-1">
                                        <span className="text-base shrink-0">{isActive ? "💡" : "💬"}</span>
                                        <div className="flex flex-col min-w-0">
                                            <span className={`text-xs truncate font-bold ${isActive ? "text-primary" : "text-slate-800"}`}>
                                                {conv.title || "Nuova chat"}
                                            </span>
                                            <span className="text-[9px] text-slate-400 font-medium">
                                                {userMsgCount > 0 ? `${userMsgCount} messaggi` : "Inizia qui"}
                                            </span>
                                        </div>
                                    </div>
                                    <button
                                        onClick={(e) => handleDeleteConversation(conv.id, e)}
                                        aria-label="Elimina chat"
                                        className="opacity-100 md:opacity-0 md:group-hover:opacity-100 hover:text-red-500 w-9 h-9 flex items-center justify-center rounded-lg hover:bg-white text-slate-400 transition-all text-xs shrink-0 ml-1"
                                        title="Elimina chat"
                                    >
                                        ✕
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Profilo & Gettoni */}
                <div className="p-4 border-t border-slate-100 bg-slate-50/50">
                    <div className="flex items-center gap-3 p-3 bg-white rounded-2xl border border-slate-100 shadow-sm">
                        <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center text-xs text-white font-black shadow-sm shrink-0">
                            {session?.user?.name?.[0] || "👤"}
                        </div>
                        <div className="flex flex-col min-w-0 flex-1">
                            <span className="text-[11px] font-black text-slate-800 truncate uppercase tracking-tight">
                                {session?.user?.name?.split(' ')[0] || "Ospite"}
                            </span>
                            <span className="text-[10px] font-bold text-slate-400 truncate tracking-tight">
                                {tokens} Gettoni rimasti
                            </span>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Overlay mobile */}
            {isSidebarOpen && (
                <div className="fixed inset-0 bg-slate-900/30 backdrop-blur-sm z-[55] md:hidden" onClick={() => setIsSidebarOpen(false)} />
            )}

            {/* Chat Area */}
            <div className="flex-1 flex flex-col min-w-0 h-full bg-white md:bg-[#f9fafb]">
                <Navbar />

                {/* Sub-header sotto Navbar: visibile su mobile per cronologia e su tutti i device per livello scolastico */}
                <div className="pt-[88px] md:pt-[104px] px-3 sm:px-6 pb-2.5 bg-white/95 md:bg-[#f9fafb]/95 backdrop-blur-sm border-b border-slate-100 shrink-0 z-20">
                    <div className="max-w-3xl mx-auto flex items-center justify-between gap-2">
                        <button 
                            onClick={() => setIsSidebarOpen(true)}
                            className="md:hidden h-11 px-3.5 bg-white shadow-sm border border-slate-200 rounded-2xl flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-slate-700 active:scale-95 shrink-0"
                            title="Apri cronologia"
                        >
                            <span className="text-base">📜</span>
                            <span>Chat</span>
                        </button>

                        {/* Selettore Livello Scolastico accessibile anche su smartphone */}
                        <div className="flex items-center bg-white px-1.5 py-1 rounded-2xl shadow-sm border border-slate-100 gap-1 overflow-x-auto ml-auto">
                            <button onClick={() => setLevel("primary")} className={`px-2.5 sm:px-3 py-1.5 rounded-xl text-[10px] sm:text-[11px] font-black uppercase whitespace-nowrap transition-all ${level === "primary" ? "bg-primary text-white shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>Elementari</button>
                            <button onClick={() => setLevel("middle")} className={`px-2.5 sm:px-3 py-1.5 rounded-xl text-[10px] sm:text-[11px] font-black uppercase whitespace-nowrap transition-all ${level === "middle" ? "bg-orange-500 text-white shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>Medie</button>
                            <button onClick={() => setLevel("highschool")} className={`px-2.5 sm:px-3 py-1.5 rounded-xl text-[10px] sm:text-[11px] font-black uppercase whitespace-nowrap transition-all ${level === "highschool" ? "bg-indigo-600 text-white shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>Superiori</button>
                        </div>
                    </div>
                </div>

                {/* Container Messaggi */}
                <div className="flex-1 overflow-y-auto py-4 sm:py-6 custom-scrollbar min-h-0">
                    <div className="max-w-3xl mx-auto px-3 sm:px-6 flex flex-col gap-5 sm:gap-8">
                        {messages.map((msg, i) => (
                            <div key={i} className={`flex gap-2.5 sm:gap-4 animate-in fade-in slide-in-from-bottom-4 duration-300 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
                                {/* Avatar */}
                                <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl flex-shrink-0 flex items-center justify-center text-base sm:text-xl shadow-sm ${msg.role === "user" ? "bg-primary text-white" : "bg-white border border-slate-200"}`}>
                                    {msg.role === "user" ? (session?.user?.name?.[0] || "👤") : "🤖"}
                                </div>

                                {/* Bubble */}
                                <div className={`flex flex-col max-w-[88%] sm:max-w-[85%] min-w-0 ${msg.role === "user" ? "items-end" : "items-start"}`}>
                                    <div className={`group relative w-full min-w-0 p-3.5 sm:p-6 rounded-2xl sm:rounded-[2rem] shadow-sm transition-all ${msg.role === "user" 
                                        ? "bg-primary text-white rounded-tr-none shadow-blue-100" 
                                        : msg.isError && !msg.isInterrupted
                                            ? "bg-red-50/70 text-slate-800 rounded-tl-none border border-red-200 shadow-red-100/50"
                                            : msg.isInterrupted
                                                ? "bg-white text-slate-800 rounded-tl-none border border-amber-200 shadow-amber-100/50"
                                                : "bg-white text-slate-800 rounded-tl-none border border-slate-100 shadow-slate-100"
                                    }`}>
                                        {/* Supporto Immagini */}
                                        {msg.images && msg.images.length > 0 ? (
                                            <div className={`mb-3 sm:mb-4 grid gap-2 ${msg.images.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}>
                                                {msg.images.map((img, idx) => (
                                                    <div key={idx} className="relative w-full h-40 sm:h-48 rounded-xl overflow-hidden border-2 border-white/20 shadow-md">
                                                        <Image src={img} alt={`Compito ${idx + 1}`} fill className="object-cover" />
                                                    </div>
                                                ))}
                                            </div>
                                        ) : msg.image ? (
                                            <div className="mb-3 sm:mb-4 relative w-full h-48 sm:h-64 rounded-2xl overflow-hidden border-2 border-white/20 shadow-md">
                                                <Image src={msg.image} alt="Compito" fill className="object-cover" />
                                            </div>
                                        ) : null}
                                        
                                        <div className={`prose max-w-none min-w-0 w-full overflow-hidden break-words font-semibold sm:font-bold leading-relaxed text-[15px] sm:text-base ${msg.role === "user" ? "prose-invert whitespace-pre-wrap" : "prose-slate"}`}>
                                            {msg.role === "assistant" ? (
                                                <div className="markdown-content min-w-0 w-full">
                                                    <ReactMarkdown
                                                        components={{
                                                            pre: ({ children }) => (
                                                                <pre className="bg-slate-900 text-slate-100 p-3 sm:p-5 rounded-xl sm:rounded-2xl overflow-x-auto max-w-full my-3 sm:my-4 font-mono text-xs sm:text-sm border border-slate-800 shadow-md">
                                                                    {children}
                                                                </pre>
                                                            ),
                                                            code: ({ className, children, ...props }) => {
                                                                const isBlock = Boolean(className?.includes("language-"));
                                                                if (isBlock) {
                                                                    return <code className={`${className || ""} bg-transparent text-slate-100 p-0 text-xs sm:text-sm`} {...props}>{children}</code>;
                                                                }
                                                                return <code className="font-mono font-bold bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded-md text-[0.88em] break-words" {...props}>{children}</code>;
                                                            },
                                                            table: ({ children }) => (
                                                                <div className="w-full overflow-x-auto my-3 rounded-xl border border-slate-200">
                                                                    <table className="min-w-full text-xs sm:text-sm border-collapse">
                                                                        {children}
                                                                    </table>
                                                                </div>
                                                            )
                                                        }}
                                                    >
                                                        {msg.content}
                                                    </ReactMarkdown>
                                                </div>
                                            ) : (
                                                msg.content
                                            )}
                                        </div>

                                        {/* Avviso errore / risposta interrotta + pulsante Riprova */}
                                        {(msg.isError || msg.isInterrupted) && (
                                            <div className="mt-3 pt-3 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2.5">
                                                {msg.isInterrupted && (
                                                    <span className="text-xs font-bold text-amber-700">
                                                        ⚠️ Risposta interrotta prima della fine.
                                                    </span>
                                                )}
                                                <button
                                                    type="button"
                                                    onClick={() => handleRetry(i)}
                                                    disabled={isLoading}
                                                    className="min-h-[40px] px-4 py-2 rounded-xl bg-primary hover:bg-blue-600 disabled:opacity-50 text-white text-xs font-black uppercase tracking-wider shadow-sm active:scale-95 transition-all inline-flex items-center gap-1.5"
                                                >
                                                    <span>🔄</span>
                                                    <span>Riprova</span>
                                                </button>
                                            </div>
                                        )}
                                    </div>

                                    {/* Footer bolla: autore + azioni accessibili anche su touch */}
                                    <div className={`mt-1.5 px-2 flex items-center gap-2 flex-wrap ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                            {msg.role === "user" ? "Tu" : "Geniotto AI"}
                                        </span>
                                        {msg.role === "assistant" && msg.content && (!msg.isError || msg.isInterrupted) && (
                                            <div className="flex items-center gap-1.5">
                                                <button
                                                    type="button"
                                                    onClick={() => speak(msg.content)}
                                                    className="min-w-[36px] min-h-[36px] px-2 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-xs shadow-sm hover:bg-slate-50 active:scale-95 transition-all"
                                                    title="Ascolta"
                                                    aria-label="Ascolta risposta"
                                                >
                                                    🔊
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        navigator.clipboard.writeText(msg.content);
                                                        setCopiedIndex(i);
                                                        setTimeout(() => setCopiedIndex(prev => (prev === i ? null : prev)), 2000);
                                                    }}
                                                    className="min-w-[36px] min-h-[36px] px-2 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-xs shadow-sm hover:bg-slate-50 active:scale-95 transition-all"
                                                    title="Copia"
                                                    aria-label="Copia risposta"
                                                >
                                                    {copiedIndex === i ? "✓" : "📋"}
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}

                        {isThinking && (
                            <div role="status" aria-live="polite" className="flex gap-2.5 sm:gap-4 animate-in fade-in duration-200">
                                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-white border border-slate-200 flex-shrink-0 flex items-center justify-center text-base sm:text-xl shadow-sm">
                                    🤖
                                </div>
                                <div className="bg-white px-4 py-3.5 sm:px-6 sm:py-4 rounded-2xl sm:rounded-[2rem] rounded-tl-none border border-slate-100 shadow-sm flex items-center gap-3">
                                    <div className="flex gap-1.5 items-center">
                                        <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]" />
                                        <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]" />
                                        <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                                    </div>
                                    <span className="text-xs sm:text-sm font-bold text-slate-500">
                                        Geniotto sta pensando...
                                    </span>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} className="h-2" />
                    </div>
                </div>

                {/* Barra Input con Anteprima Foto Multiple */}
                <div className="shrink-0 px-3 pt-2 pb-3 sm:px-6 sm:pb-5 bg-gradient-to-t from-white via-white to-white/95 border-t border-slate-100/80">
                    <div className="max-w-3xl mx-auto flex flex-col gap-2.5">
                        
                        {selectedImages.length > 0 && (
                            <div className="mx-1 sm:mx-4 flex flex-wrap gap-2.5 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                {selectedImages.map((img, idx) => (
                                    <div key={idx} className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-2 border-white shadow-lg">
                                        <div className="relative w-full h-full rounded-2xl overflow-hidden">
                                            <Image src={img} alt={`Preview ${idx + 1}`} fill className="object-cover" />
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => removeImage(idx)}
                                            aria-label={`Rimuovi immagine ${idx + 1}`}
                                            className="absolute -top-2 -right-2 w-7 h-7 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center shadow-md font-black text-xs active:scale-95"
                                        >
                                            ✕
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}

                        <div className="relative group">
                            <div className="absolute inset-0 bg-primary/10 rounded-[2rem] sm:rounded-[2.5rem] blur-2xl group-focus-within:bg-primary/20 transition-all opacity-50" />
                            <div className="relative flex items-center bg-white border-2 border-slate-100 rounded-[2rem] sm:rounded-[2.5rem] p-1.5 sm:p-2 shadow-xl focus-within:border-primary/30 transition-all gap-1">
                                <input type="file" multiple className="hidden" ref={fileInputRef} accept="image/*" onChange={handleFileUpload} />
                                
                                <button type="button" onClick={() => fileInputRef.current?.click()} className="w-11 h-11 flex items-center justify-center text-lg sm:text-xl hover:bg-slate-50 rounded-full transition-all shrink-0 active:scale-95" title="Allega foto" aria-label="Allega foto">📸</button>
                                
                                <button type="button" onClick={startSpeechRecognition} className={`w-11 h-11 flex items-center justify-center text-lg sm:text-xl rounded-full transition-all shrink-0 active:scale-95 ${isListening ? "bg-red-500 text-white animate-pulse" : "hover:bg-slate-50 text-slate-400"}`} title="Dettatura vocale" aria-label="Dettatura vocale">
                                    {isListening ? "⏹️" : "🎙️"}
                                </button>

                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter" && !e.shiftKey) {
                                            e.preventDefault();
                                            handleSend();
                                        }
                                    }}
                                    placeholder="Chiedi aiuto al tuo Geniotto..."
                                    className="min-w-0 flex-1 bg-transparent border-none py-3 px-2 sm:px-4 text-base font-bold text-slate-800 placeholder:text-slate-400 focus:outline-none"
                                />

                                <button
                                    type="button"
                                    onClick={() => handleSend()}
                                    disabled={isLoading || (!input.trim() && selectedImages.length === 0)}
                                    aria-label="Invia messaggio"
                                    className="bg-primary hover:bg-blue-600 disabled:opacity-50 text-white w-11 h-11 rounded-full flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all shrink-0"
                                >
                                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 sm:w-6 sm:h-6 rotate-45">
                                        <path d="M12 4V20M12 4L8 8M12 4L16 8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                </button>
                            </div>
                        </div>
                        <p className="text-center text-[10px] font-bold text-slate-400 leading-tight px-2">
                            Geniotto AI può commettere errori. Verifica sempre le informazioni importanti. 🐺
                        </p>
                    </div>
                </div>
            </div>

            <RewardAdModal
                isOpen={isRewardModalOpen}
                onClose={() => setIsRewardModalOpen(false)}
                onReward={(newTokens) => setTokens(newTokens)}
            />
            <AuthBlockModal
                isOpen={isAuthModalOpen}
                onClose={() => setIsAuthModalOpen(false)}
            />
        </main>
    );
}
