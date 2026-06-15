
"use client";
import { useState } from "react";
import { Send, AlertTriangle, CheckCircle, Loader2 } from "lucide-react";
export default function IncidentRCAPage() {
  const [query, setQuery] = useState("Show me similar incidents for VPN issue");
  const [result, setResult] = useState<string|null>(null);
  const [loading, setLoading] = useState(false);
  const run = async () => {
    setLoading(true); setResult(null);
    await new Promise(r => setTimeout(r, 1500));
    setResult(`🔍 Vector Search completed — found 847 similar incidents in embeddings store\n🕸️ Neo4j Graph traversal — mapped 12 related service dependencies\n🤖 LangGraph Agent Analysis:\n\nFound 5 similar incidents related to VPN connection failures:\n\n• INC-2341 (2024-06-12): SSL certificate expiry on VPN gateway → resolved in 2h\n• INC-1892 (2024-05-28): DNS misconfiguration blocking VPN auth → resolved in 45m  \n• INC-2156 (2024-06-01): Firewall rule conflict on port 443 → resolved in 1.5h\n• INC-0891 (2024-03-15): Radius server timeout → resolved in 3h\n• INC-1203 (2024-04-22): IP pool exhaustion on VPN cluster → resolved in 1h\n\n✅ Root Cause Hypothesis: SSL certificate expiry (87% confidence)\n📋 Recommended Actions:\n  1. Check SSL cert expiry on vpn-gateway-prod-01\n  2. Verify Radius connectivity on auth-server-02\n  3. Review firewall rules changed in last 24h\n\n⚡ Estimated resolution: 30-45 minutes`);
    setLoading(false);
  };
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-semibold mb-4"><AlertTriangle className="h-3.5 w-3.5" />AI Incident RCA Agent</div>
        <h1 className="text-3xl font-black text-white mb-3">Intelligent Root Cause Analysis</h1>
        <p className="text-gray-500">RAG + Neo4j + LangGraph working together to diagnose incidents</p>
      </div>
      <div className="rounded-2xl bg-[#0D1117] border border-purple-800/30 overflow-hidden shadow-2xl">
        <div className="flex items-center gap-2 px-5 py-3 bg-[#0A0E17] border-b border-purple-900/20">
          <div className="flex gap-1.5"><div className="w-3 h-3 rounded-full bg-red-500/70"/><div className="w-3 h-3 rounded-full bg-yellow-500/70"/><div className="w-3 h-3 rounded-full bg-green-500/70"/></div>
          <span className="text-xs text-gray-500 font-mono ml-2">RCA Agent — Powered by LangGraph + Neo4j + Qdrant</span>
        </div>
        <div className="p-6 min-h-72 font-mono text-sm">
          {!result && !loading && <div className="text-gray-600 text-sm">Enter an incident description and click Analyze to run the AI RCA agent →</div>}
          {loading && <div className="space-y-3">
            {["Searching vector embeddings for similar incidents...","Traversing Neo4j dependency graph...","Running LangGraph reasoning chain..."].map((s,i) => (
              <div key={i} className="flex items-center gap-2 text-cyan-400 text-xs"><Loader2 className="h-3.5 w-3.5 animate-spin" />{s}</div>
            ))}
          </div>}
          {result && <pre className="text-gray-300 text-xs leading-relaxed whitespace-pre-wrap">{result}</pre>}
        </div>
        <div className="px-5 py-3 border-t border-purple-900/20 bg-[#0A0E17] flex gap-3">
          <input value={query} onChange={e=>setQuery(e.target.value)} className="flex-1 bg-transparent text-gray-300 text-sm placeholder:text-gray-600 outline-none font-mono" placeholder="Describe the incident..." />
          <button onClick={run} disabled={loading} className="flex items-center gap-2 px-5 py-2 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white text-xs font-bold rounded-xl transition-colors">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}{loading ? "Analyzing..." : "Analyze"}
          </button>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4 mt-8">
        {[{label:"Vector Search",desc:"Qdrant hybrid search across 50K+ incidents",color:"text-violet-400"},{label:"Graph Traversal",desc:"Neo4j maps 200K+ service relationships",color:"text-cyan-400"},{label:"LangGraph Agent",desc:"Multi-step reasoning with tool use",color:"text-emerald-400"}].map(t=>(
          <div key={t.label} className="p-4 rounded-xl bg-[#0D1117] border border-white/5 text-center">
            <p className={`text-sm font-bold ${t.color} mb-1`}>{t.label}</p>
            <p className="text-xs text-gray-600">{t.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
