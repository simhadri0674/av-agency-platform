
"use client";
import { useState } from "react";
import { Send, Loader2 } from "lucide-react";
export default function RAGChatPage() {
  const [messages, setMessages] = useState<{role:string;content:string}[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const send = async () => {
    if(!input.trim()) return;
    const userMsg = {role:"user",content:input};
    setMessages(prev=>[...prev,userMsg]); setInput(""); setLoading(true);
    await new Promise(r=>setTimeout(r,1200));
    const resp = {role:"assistant",content:`Based on the knowledge base, I found 4 relevant documents with 94% confidence:\n\n${input.includes("incident")||input.includes("rca")?"The incident resolution process follows these steps:\n1. Alert detected by monitoring system\n2. RAG agent searches similar past incidents\n3. Neo4j graph identifies root cause dependencies\n4. AI suggests remediation with confidence score\n5. Auto-resolve or escalate based on threshold":"Our AI services include RAG systems, LangGraph agents, MCP servers, Neo4j knowledge graphs, and FastAPI backends. Each solution is production-grade and delivered with full source code ownership.\n\nFor more details, visit /services or book a call at hello@avagency.com"}\n\n📚 Sources: knowledge_base_v2.json (score: 0.94), agency_services.md (score: 0.87)`};
    setMessages(prev=>[...prev,resp]); setLoading(false);
  };
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-semibold mb-4">🔍 RAG Chat Demo</div>
        <h1 className="text-3xl font-black text-white mb-3">RAG-Powered Knowledge Chat</h1>
        <p className="text-gray-500">Hybrid search + semantic reranking in action</p>
      </div>
      <div className="rounded-2xl bg-[#0D1117] border border-purple-800/30 overflow-hidden shadow-2xl">
        <div className="flex items-center gap-2 px-5 py-3 bg-[#0A0E17] border-b border-purple-900/20">
          <div className="flex gap-1.5"><div className="w-3 h-3 rounded-full bg-red-500/70"/><div className="w-3 h-3 rounded-full bg-yellow-500/70"/><div className="w-3 h-3 rounded-full bg-green-500/70"/></div>
          <span className="text-xs text-gray-500 font-mono ml-2">RAG Chat — Qdrant + OpenAI + Cohere Rerank</span>
        </div>
        <div className="p-5 min-h-72 space-y-4 font-mono text-sm">
          {messages.length===0 && <div className="text-gray-600 text-xs">Ask anything about our services, processes, or capabilities...</div>}
          {messages.map((m,i)=>(
            <div key={i} className={`flex gap-3 ${m.role==="user"?"justify-end":""}`}>
              {m.role==="assistant"&&<div className="w-6 h-6 rounded-full bg-purple-900/50 flex items-center justify-center flex-shrink-0 mt-1"><span className="text-purple-400 text-[10px]">AI</span></div>}
              <div className={`max-w-[85%] text-xs px-3 py-2 rounded-xl whitespace-pre-wrap leading-relaxed ${m.role==="user"?"bg-purple-600 text-white rounded-tr-none":"bg-[#161B22] text-gray-300 border border-white/5 rounded-tl-none"}`}>{m.content}</div>
            </div>
          ))}
          {loading&&<div className="flex gap-3"><div className="w-6 h-6 rounded-full bg-purple-900/50 flex items-center justify-center"><Loader2 className="h-3 w-3 text-purple-400 animate-spin"/></div><div className="bg-[#161B22] border border-white/5 rounded-xl px-3 py-2 text-xs text-gray-500">Searching knowledge base...</div></div>}
        </div>
        <div className="px-4 py-3 border-t border-purple-900/20 bg-[#0A0E17] flex gap-3">
          <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Ask about our services, POCs, pricing..." className="flex-1 bg-transparent text-gray-300 text-sm placeholder:text-gray-600 outline-none font-mono"/>
          <button onClick={send} disabled={loading} className="px-4 py-2 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white text-xs font-bold rounded-xl transition-colors"><Send className="h-4 w-4"/></button>
        </div>
      </div>
    </div>
  );
}
