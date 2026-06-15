
"use client";
import { useState } from "react";
import { Search } from "lucide-react";
export default function Neo4jExplorerPage() {
  const [query, setQuery] = useState("MATCH (s:Service)-[r:DEPENDS_ON]->(t:Service) WHERE s.name = 'PaymentService' RETURN s,r,t LIMIT 10");
  const [ran, setRan] = useState(false);
  const results = [{from:"PaymentService",rel:"DEPENDS_ON",to:"AuthService",strength:"CRITICAL"},{from:"PaymentService",rel:"DEPENDS_ON",to:"PostgreSQL-Cluster",strength:"CRITICAL"},{from:"PaymentService",rel:"CALLS",to:"NotificationService",strength:"HIGH"},{from:"PaymentService",rel:"READS_FROM",to:"Redis-Cache",strength:"MEDIUM"},{from:"PaymentService",rel:"PUBLISHES_TO",to:"EventBus",strength:"HIGH"}];
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-semibold mb-4">🕸️ Knowledge Graph Explorer</div>
        <h1 className="text-3xl font-black text-white mb-3">Neo4j Knowledge Graph</h1>
        <p className="text-gray-500">Query 200K+ nodes and relationships in real-time</p>
      </div>
      <div className="rounded-2xl bg-[#0D1117] border border-emerald-800/30 overflow-hidden shadow-2xl">
        <div className="flex items-center gap-2 px-5 py-3 bg-[#0A0E17] border-b border-emerald-900/20">
          <div className="flex gap-1.5"><div className="w-3 h-3 rounded-full bg-red-500/70"/><div className="w-3 h-3 rounded-full bg-yellow-500/70"/><div className="w-3 h-3 rounded-full bg-green-500/70"/></div>
          <span className="text-xs text-gray-500 font-mono ml-2">Neo4j Cypher Query Console</span>
        </div>
        <div className="p-5">
          <textarea value={query} onChange={e=>setQuery(e.target.value)} rows={3} className="w-full bg-[#161B22] border border-emerald-800/20 rounded-xl p-4 text-xs font-mono text-emerald-300 placeholder:text-gray-600 focus:outline-none focus:border-emerald-500/50 resize-none mb-4"/>
          <button onClick={()=>setRan(true)} className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold rounded-xl transition-colors mb-6"><Search className="h-4 w-4"/>Run Query</button>
          {ran && (
            <div className="space-y-2">
              <p className="text-xs text-gray-500 mb-3">Results: {results.length} relationships found · 0.043s</p>
              {results.map((r,i)=>(
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-[#161B22] border border-white/5 text-xs font-mono">
                  <span className="text-violet-300 font-bold">{r.from}</span>
                  <span className="text-gray-600">→</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${r.rel==="DEPENDS_ON"?"bg-emerald-500/10 text-emerald-300":r.rel==="CALLS"?"bg-blue-500/10 text-blue-300":"bg-orange-500/10 text-orange-300"}`}>{r.rel}</span>
                  <span className="text-gray-600">→</span>
                  <span className="text-cyan-300 font-bold">{r.to}</span>
                  <span className={`ml-auto px-2 py-0.5 rounded-full text-[10px] ${r.strength==="CRITICAL"?"bg-red-500/10 text-red-300":r.strength==="HIGH"?"bg-orange-500/10 text-orange-300":"bg-gray-500/10 text-gray-400"}`}>{r.strength}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="mt-6 grid grid-cols-4 gap-3">
        {[{v:"200K+",l:"Total Nodes"},{v:"1.2M+",l:"Relationships"},{v:"<50ms",l:"Query Time"},{v:"99.9%",l:"Uptime"}].map(s=>(
          <div key={s.l} className="p-4 rounded-xl bg-[#0D1117] border border-white/5 text-center"><div className="text-xl font-black text-gradient">{s.v}</div><div className="text-xs text-gray-500 mt-1">{s.l}</div></div>
        ))}
      </div>
    </div>
  );
}
