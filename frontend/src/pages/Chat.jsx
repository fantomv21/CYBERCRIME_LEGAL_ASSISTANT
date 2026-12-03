import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Sun,
  Moon,
  Gavel,
  Send,
  Loader2,
  Plus,
  MessageSquare,
  Menu,
  ChevronRight,
  Trash2,
  Eraser,
  FileText
} from "lucide-react";
import { api } from "../api/Client";
import Message from "../components/Message";
import VoiceInput from "../components/VoiceInput";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isDeepObsidian, setIsDeepObsidian] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [language, setLanguage] = useState("english"); // Shared language state

  // REAL-TIME PERSISTENT HISTORY
  const [chatHistory, setChatHistory] = useState(() => {
    const saved = localStorage.getItem("legal_ai_history");
    return saved ? JSON.parse(saved) : [];
  });

  const bottomRef = useRef(null);

  const exampleQuestions = [
    { label: "Phishing & OTP", text: "I received a phishing SMS asking for my OTP" },
    { label: "Social Media Hack", text: "Someone hacked my Instagram account" },
    { label: "Financial Fraud", text: "I lost money due to UPI fraud" },
    { label: "Identity Theft", text: "A fake profile is using my photos online" },
  ];

  // Sync Theme (always dark non-whitish; toggles between Deep Obsidian and Midnight Slate)
  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDeepObsidian);
  }, [isDeepObsidian]);

  // Sync History to Local Storage
  useEffect(() => {
    localStorage.setItem("legal_ai_history", JSON.stringify(chatHistory));
  }, [chatHistory]);

  // Auto-scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleNewChat = () => {
    setMessages([]);
    setInput("");
  };

  const clearAllHistory = () => {
    if (window.confirm("Are you sure you want to delete all chat history? This cannot be undone.")) {
      setChatHistory([]);
      handleNewChat();
      localStorage.removeItem("legal_ai_history");
    }
  };

  const loadChatFromHistory = (historyItem) => {
    setMessages(historyItem.messages);
    if (window.innerWidth < 1024) setIsSidebarOpen(false);
  };

  const deleteHistoryItem = (e, id) => {
    e.stopPropagation();
    const updated = chatHistory.filter(item => item.id !== id);
    setChatHistory(updated);
    handleNewChat();
  };

  const sendMessage = async (overrideInput) => {
    const textToSend = overrideInput || input;
    if (!textToSend.trim() || loading) return;

    const userMsg = { role: "user", text: textToSend };
    const newMessages = [...messages, userMsg];

    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await api.post("/ask", {
        question: userMsg.text,
        top_k: 5,
        language: language,
      });

      const botMsg = {
        role: "bot",
        text: res.data?.answer || "No response received.",
        sources: res.data?.sources || [],
      };

      const finalMessages = [...newMessages, botMsg];
      setMessages(finalMessages);

      setChatHistory(prev => {
        if (messages.length === 0) {
          return [{
            id: Date.now(),
            title: textToSend.substring(0, 35) + "...",
            messages: finalMessages,
            date: new Date().toLocaleDateString()
          }, ...prev];
        }
        const updated = [...prev];
        if (updated.length > 0) {
          updated[0] = { ...updated[0], messages: finalMessages };
        }
        return updated;
      });

    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "⚠️ Error processing request. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Handle voice query results
  const handleVoiceResponse = (queryText, responseText, sources) => {
    const userMsg = { role: "user", text: `🎙️ ${queryText}` };
    const botMsg = {
      role: "bot",
      text: responseText || "No response received.",
      sources: sources || [],
    };

    const newMessages = [...messages, userMsg, botMsg];
    setMessages(newMessages);

    setChatHistory(prev => {
      if (messages.length === 0) {
        return [{
          id: Date.now(),
          title: `🎙️ ${queryText.substring(0, 30)}...`,
          messages: newMessages,
          date: new Date().toLocaleDateString()
        }, ...prev];
      }
      const updated = [...prev];
      if (updated.length > 0) {
        updated[0] = { ...updated[0], messages: newMessages };
      }
      return updated;
    });
  };

  return (
    <div className={`flex h-screen text-slate-100 transition-colors duration-300 ${
      isDeepObsidian ? "bg-[#090d16]" : "bg-[#0f172a]"
    }`}>

      {/* SIDEBAR */}
      <aside className={`
        ${isSidebarOpen ? "w-72" : "w-0"} 
        fixed lg:relative z-40 h-full transition-all duration-300 ease-in-out overflow-hidden
        border-r border-slate-800/80 flex flex-col shadow-xl shadow-black/30
        ${isDeepObsidian ? "bg-[#0d1320]" : "bg-[#131d31]"}
      `}>
        <div className="p-4 space-y-2.5">
          <button
            onClick={handleNewChat}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg font-semibold transition-colors bg-teal-600 text-slate-950 hover:bg-teal-500 active:scale-[0.99]"
          >
            <Plus size={18} />
            <span>New Consultation</span>
          </button>
          <Link
            to="/rti"
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg font-medium transition-colors bg-slate-900/90 text-slate-200 hover:bg-slate-800 border border-slate-800 hover:border-slate-700"
          >
            <FileText size={18} className="text-teal-400" />
            <span>RTI Form Drafter</span>
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto px-3 space-y-1 custom-scrollbar">
          <div className="flex items-center justify-between px-3 py-4">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">
              Recent Inquiries
            </span>
            {chatHistory.length > 0 && (
              <button
                onClick={clearAllHistory}
                className="p-1.5 hover:bg-rose-500/10 text-slate-400 hover:text-rose-400 rounded-lg transition-colors"
                title="Clear all history"
              >
                <Eraser size={14} />
              </button>
            )}
          </div>

          {chatHistory.length === 0 ? (
            <div className="px-4 py-8 text-center border border-dashed border-slate-800 rounded-xl mx-2 bg-slate-900/30">
              <p className="text-xs text-slate-500 italic font-medium leading-relaxed">Your consultation history will appear here</p>
            </div>
          ) : (
            chatHistory.map((item) => (
              <div
                key={item.id}
                onClick={() => loadChatFromHistory(item)}
                className="group w-full flex items-center justify-between gap-3 px-3 py-2.5 text-sm rounded-xl cursor-pointer hover:bg-slate-800/60 transition relative overflow-hidden active:bg-slate-800"
              >
                <div className="flex items-center gap-3 truncate">
                  <MessageSquare size={16} className="text-slate-500 group-hover:text-teal-400 transition-colors shrink-0" />
                  <span className="truncate text-slate-300 font-medium">{item.title}</span>
                </div>
                <button
                  onClick={(e) => deleteHistoryItem(e, item.id)}
                  className="opacity-0 group-hover:opacity-100 p-1 hover:bg-rose-500/10 text-slate-500 hover:text-rose-400 rounded-md transition-all"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          )}
        </div>

        <div className="p-4 border-t border-slate-800/80 bg-slate-950/30">
          <div className="flex items-center gap-3 p-2 rounded-xl">
            <div className="w-9 h-9 rounded-full border border-teal-500/30 bg-teal-500/10 flex items-center justify-center text-teal-300 text-xs font-semibold">
              CA
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-200 truncate">Guest User</p>
              <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Guest session</p>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col relative min-w-0">

        {/* TOP NAV */}
        <header className={`h-16 border-b border-slate-800/80 flex items-center justify-between px-6 backdrop-blur-md sticky top-0 z-30 ${
          isDeepObsidian ? "bg-[#0b101b]/90" : "bg-[#111b2e]/90"
        }`}>
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-slate-800 rounded-lg transition-colors">
              <Menu size={20} className="text-slate-400" />
            </button>

            {/* LOGO / BACK TO LANDING */}
            <Link
              to="/"
              className="flex items-center gap-2.5 group active:scale-95 transition-transform"
              title="Return to Home"
            >
              <div className="p-1.5 border border-teal-500/30 bg-teal-500/10 rounded-lg transition-colors">
                <Gavel size={18} className="text-teal-400" />
              </div>
              <h1 className="font-semibold tracking-tight text-slate-100">
                Cybercrime Legal Assistant
              </h1>
            </Link>
          </div>

          <button
            onClick={() => setIsDeepObsidian(!isDeepObsidian)}
            title={isDeepObsidian ? "Switch to Midnight Slate" : "Switch to Deep Obsidian"}
            className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 transition-colors hover:border-slate-700 hover:bg-slate-800"
          >
            {isDeepObsidian ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-teal-400" />}
          </button>
        </header>

        {/* CHAT AREA */}
        <div className={`flex-1 overflow-y-auto custom-scrollbar ${
          isDeepObsidian
            ? "bg-[radial-gradient(ellipse_at_top,#111d33_0%,#090d16_65%)]"
            : "bg-[radial-gradient(ellipse_at_top,#172542_0%,#0f172a_65%)]"
        }`}>
          <div className="max-w-4xl mx-auto px-6 py-12">
            {messages.length === 0 && !loading ? (
              <div className="mt-8 space-y-12">
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
                  <h2 className="text-4xl font-semibold tracking-tight text-slate-100 leading-tight md:text-5xl">
                    Where should we <br />
                    <span className="text-teal-400">start today?</span>
                  </h2>
                  <p className="text-slate-400 text-xl max-w-xl font-medium">
                    Briefly describe your situation to receive specialized legal guidance and action steps.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                  {exampleQuestions.map((q, i) => (
                    <button
                      key={i}
                      onClick={() => sendMessage(q.text)}
                      className="group text-left p-5 rounded-xl border border-slate-800 bg-[#111928] shadow-md shadow-black/20 transition-colors hover:border-teal-500/40 hover:bg-[#152033]"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <p className="text-sm font-semibold text-teal-400 tracking-wide uppercase">{q.label}</p>
                        <ChevronRight size={16} className="text-slate-600 group-hover:text-teal-400 transition-colors" />
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed">{q.text}</p>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-8 animate-in fade-in duration-500">
                {messages.map((m, i) => <Message key={i} message={m} />)}
                {loading && (
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-teal-950/40 border border-teal-500/25 w-fit">
                    <Loader2 className="w-5 h-5 animate-spin text-teal-400" />
                    <span className="text-xs font-semibold text-teal-300 uppercase tracking-widest">Reviewing case references...</span>
                  </div>
                )}
              </div>
            )}
            <div ref={bottomRef} className="h-24" />
          </div>
        </div>

        {/* INPUT AREA */}
        <div className={`border-t border-slate-800/80 p-6 md:p-8 ${
          isDeepObsidian ? "bg-[#0b101b]" : "bg-[#111b2e]"
        }`}>
          <div className="max-w-4xl mx-auto">
            {/* Voice Input Section */}
            <div className="flex items-center justify-between gap-4 mb-4">
              <VoiceInput
                onQueryReceived={handleVoiceResponse}
                language={language}
                onLanguageChange={setLanguage}
              />
              <span className="text-xs text-slate-500 font-medium">or type below</span>
            </div>

            <div className="relative group flex items-center bg-[#111928] border border-slate-800 rounded-xl shadow-lg shadow-black/20 focus-within:border-teal-500/50 focus-within:ring-2 ring-teal-500/20 transition-all p-2">
              <input
                className="flex-1 bg-transparent outline-none px-4 py-3 text-base text-slate-100 placeholder:text-slate-500"
                placeholder="Describe your situation (e.g., 'I lost money to a UPI scam')..."
                value={input}
                disabled={loading}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              />
              <button
                onClick={() => sendMessage()}
                disabled={loading || !input.trim()}
                className="p-3 rounded-lg bg-teal-600 hover:bg-teal-500 text-slate-950 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <Send size={20} />
              </button>
            </div>
            <p className="mt-4 text-[11px] text-center text-slate-500 font-medium tracking-wide uppercase">
              General information only • Not legal advice
            </p>
          </div>
        </div>
      </main>

    </div>
  );
}
