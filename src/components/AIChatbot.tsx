import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Leaf, Sparkles, AlertCircle } from "lucide-react";
import { ChatMessage } from "../types";

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "model",
      text: "Hi there! I'm EcoGuide, the AI Assistant for the Global Waste Cleanup Fund. How can I help you support sustainability or manage waste in Kitchener-Waterloo today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to the latest message
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading]);

  const suggestionChips = [
    "Recycling guidelines?",
    "How can I volunteer?",
    "Book a waste audit",
    "Commercial services",
  ];

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    setErrorStatus(null);
    const userMsgId = `user-${Date.now()}`;
    const userMsg: ChatMessage = {
      id: userMsgId,
      role: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage("");
    setIsLoading(true);

    try {
      // Package conversation history in chronological order. Strip out ID for backend parsing.
      const conversationHistory = messages.map((m) => ({
        role: m.role,
        text: m.text,
      }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: conversationHistory,
        }),
      });

      if (!response.ok) {
        throw new Error("Chat service returned an error status.");
      }

      const data = await response.json();

      const modelMsg: ChatMessage = {
        id: `model-${Date.now()}`,
        role: "model",
        text: data.text || "I was unable to formulate a complete response. Please contact our team at 519-722-2750.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, modelMsg]);
    } catch (err: any) {
      console.error("Chat failure:", err);
      setErrorStatus("Connection issues. Please check back soon or dial 519-722-2750.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputMessage.trim()) {
      handleSendMessage(inputMessage);
    }
  };

  const handleChipClick = (chipText: string) => {
    handleSendMessage(chipText);
  };

  return (
    <div id="ai-chatbot-widget" className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Floating button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-4 py-3.5 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95 cursor-pointer border border-emerald-500/20"
          id="btn-open-chatbot"
          aria-label="Open AI Assistant"
        >
          <MessageSquare className="w-5 h-5 text-emerald-100" />
          <span className="text-sm font-semibold tracking-wide">Ask EcoGuide AI</span>
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-100"></span>
          </span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          className="w-[360px] md:w-[400px] h-[520px] rounded-2xl bg-white border border-slate-200 shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-300"
          id="chatbot-window"
        >
          {/* Header */}
          <div className="bg-slate-50 border-b border-slate-200 p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-emerald-50 rounded-full border border-emerald-100">
                <Leaf className="w-4.5 h-4.5 text-emerald-600 rotate-12" />
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1.5">
                  <h3 className="font-bold text-slate-900 text-sm">EcoGuide Assistant</h3>
                  <span className="bg-emerald-50 text-emerald-805 text-[10px] uppercase tracking-wider font-bold px-1.5 py-0.5 rounded border border-emerald-100">
                    Active
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 font-semibold">Global Waste Cleanup Fund</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 px-1.5 hover:bg-slate-100 text-slate-400 hover:text-slate-800 rounded-lg transition-colors cursor-pointer"
              id="btn-close-chatbot"
              aria-label="Close Chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-slate-50" id="chatbot-message-list">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex flex-col max-w-[85%] ${
                  message.role === "user" ? "ml-auto items-end" : "mr-auto items-start"
                }`}
              >
                <div
                  className={`px-3.5 py-2.5 rounded-2xl text-sm text-left ${
                    message.role === "user"
                      ? "bg-gradient-to-br from-emerald-600 to-emerald-700 text-white rounded-tr-none shadow shadow-emerald-650/10"
                      : "bg-white border border-slate-200 text-slate-800 rounded-tl-none shadow-sm leading-relaxed"
                  }`}
                >
                  {message.text}
                </div>
                <span className="text-[10px] text-slate-400 mt-1 px-1 font-mono">{message.timestamp}</span>
              </div>
            ))}

            {/* Error state */}
            {errorStatus && (
              <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs text-left">
                <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span>{errorStatus}</span>
              </div>
            )}

            {/* Typing Indicator */}
            {isLoading && (
              <div className="flex items-center gap-1.5 py-2 px-3 bg-white border border-slate-150 rounded-xl mr-auto max-w-[60px]">
                <span className="inline-block w-2 h-2 bg-emerald-500 rounded-full animate-bounce shrink-0" style={{ animationDelay: "0ms" }} />
                <span className="inline-block w-2 h-2 bg-emerald-500 rounded-full animate-bounce shrink-0" style={{ animationDelay: "150ms" }} />
                <span className="inline-block w-2 h-2 bg-emerald-500 rounded-full animate-bounce shrink-0" style={{ animationDelay: "300ms" }} />
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggestion Chips */}
          <div className="px-4 py-2 bg-slate-50 border-t border-slate-150 overflow-x-auto whitespace-nowrap scrollbar-none flex gap-1.5">
            {suggestionChips.map((chipText, index) => (
              <button
                key={index}
                onClick={() => handleChipClick(chipText)}
                className="bg-white hover:bg-slate-100 text-slate-600 hover:text-emerald-700 text-sm px-3 py-1.5 rounded-full border border-slate-200 transition-all cursor-pointer whitespace-nowrap active:scale-95 shadow-xs"
              >
                {chipText}
              </button>
            ))}
          </div>

          {/* Footer Input */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-slate-200 flex gap-2 items-center"
          >
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Ask about local recycling, services, or events..."
              className="flex-1 bg-slate-50 border border-slate-200 focus:border-emerald-500 rounded-xl px-3.5 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none font-medium text-left"
              disabled={isLoading}
              id="chatbot-input"
            />
            <button
              type="submit"
              disabled={isLoading || !inputMessage.trim()}
              className="p-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-100 text-white disabled:text-slate-400 rounded-xl transition-all shadow cursor-pointer flex items-center justify-center shrink-0 active:scale-95"
              id="btn-chatbot-send"
              aria-label="Send Message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          {/* Watermark */}
          <div className="bg-slate-50 px-4 py-2 border-t border-slate-100 text-center text-[10px] text-slate-400 flex items-center justify-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
            <span>AI powered responses | Designed by iWebNext</span>
          </div>
        </div>
      )}
    </div>
  );
}
