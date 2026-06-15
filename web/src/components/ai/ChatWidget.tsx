
"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Bot, User } from "lucide-react";
import { useChat } from "@/lib/hooks/useChat";
import { cn } from "@/lib/utils";

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const { messages, loading, sendMessage } = useChat();
  const handleSend = () => { if (!input.trim() || loading) return; sendMessage(input.trim()); setInput(""); };
  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed bottom-24 right-6 w-80 sm:w-96 bg-[#0D1117] rounded-2xl shadow-2xl shadow-purple-900/40 border border-purple-800/40 overflow-hidden z-50 flex flex-col" style={{ maxHeight: "500px" }}>
            <div className="bg-gradient-to-r from-violet-700 to-purple-700 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center"><Bot className="h-4 w-4 text-white" /></div>
                <div><p className="text-white text-sm font-bold">AV Agency AI</p><p className="text-purple-200 text-xs">AI-powered assistant</p></div>
              </div>
              <button onClick={() => setOpen(false)} className="text-purple-200 hover:text-white"><X className="h-5 w-5" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#0D1117]">
              {messages.length === 0 && (
                <div className="text-center py-8">
                  <Bot className="h-8 w-8 text-purple-600 mx-auto mb-3" />
                  <p className="text-sm text-gray-500">Hi! Ask me about our AI services, POCs, pricing or how we can help your business.</p>
                </div>
              )}
              {messages.map((m) => (
                <div key={m.id} className={cn("flex gap-2", m.role === "user" ? "justify-end" : "justify-start")}>
                  {m.role === "assistant" && <div className="w-6 h-6 bg-purple-900/50 rounded-full flex items-center justify-center flex-shrink-0 mt-1"><Bot className="h-3 w-3 text-purple-400" /></div>}
                  <div className={cn("max-w-[80%] px-3 py-2 rounded-xl text-sm", m.role === "user" ? "bg-purple-600 text-white rounded-tr-none" : "bg-[#161B22] text-gray-300 border border-white/5 rounded-tl-none")}>
                    {m.content}
                  </div>
                  {m.role === "user" && <div className="w-6 h-6 bg-purple-700 rounded-full flex items-center justify-center flex-shrink-0 mt-1"><User className="h-3 w-3 text-white" /></div>}
                </div>
              ))}
              {loading && (
                <div className="flex gap-2 items-center">
                  <div className="w-6 h-6 bg-purple-900/50 rounded-full flex items-center justify-center"><Bot className="h-3 w-3 text-purple-400" /></div>
                  <div className="bg-[#161B22] border border-white/5 rounded-xl px-3 py-2 flex gap-1">
                    {[0,1,2].map(i => <span key={i} className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce" style={{animationDelay:`${i*0.15}s`}} />)}
                  </div>
                </div>
              )}
            </div>
            <div className="p-3 border-t border-white/5 bg-[#0A0E17] flex gap-2">
              <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && handleSend()} placeholder="Ask about our AI services..." className="flex-1 text-sm px-3 py-2 bg-[#161B22] border border-white/10 rounded-xl text-gray-300 placeholder:text-gray-600 focus:outline-none focus:border-purple-500" />
              <button onClick={handleSend} disabled={!input.trim() || loading} className="w-9 h-9 bg-purple-600 rounded-xl flex items-center justify-center hover:bg-purple-500 disabled:opacity-50 transition-colors flex-shrink-0 shadow-lg shadow-purple-500/20">
                <Send className="h-4 w-4 text-white" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <button onClick={() => setOpen(!open)} className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-violet-600 to-purple-600 rounded-full shadow-xl shadow-purple-500/30 flex items-center justify-center hover:from-violet-500 hover:to-purple-500 transition-all duration-200 hover:scale-110 z-50">
        <AnimatePresence mode="wait">
          {open ? <motion.div key="x" initial={{rotate:-90,opacity:0}} animate={{rotate:0,opacity:1}} exit={{rotate:90,opacity:0}}><X className="h-6 w-6 text-white" /></motion.div>
                : <motion.div key="chat" initial={{rotate:90,opacity:0}} animate={{rotate:0,opacity:1}} exit={{rotate:-90,opacity:0}}><MessageSquare className="h-6 w-6 text-white" /></motion.div>}
        </AnimatePresence>
      </button>
    </>
  );
}
