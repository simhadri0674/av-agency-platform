
export default function DashboardPage() {
  const stats = [
    { label:"Total Projects", value:"80", change:"+12%", color:"from-violet-600 to-purple-700" },
    { label:"AI Agents", value:"24", change:"+8%", color:"from-blue-600 to-indigo-700" },
    { label:"RAG Pipelines", value:"15", change:"+15%", color:"from-emerald-600 to-teal-700" },
    { label:"Incidents Processed", value:"12.4K", change:"+18%", color:"from-orange-500 to-amber-600" },
  ];
  const flows = ["ServiceNow Incident","→ RAG Engine (Qdrant)","→ Neo4j Graph","→ AI Agent (LangGraph)","→ Resolution Generated"];
  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div><h1 className="text-2xl font-black text-white">Welcome back, Admin 👋</h1><p className="text-gray-500 text-sm mt-1">Here&apos;s what&apos;s happening with your systems today.</p></div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold"><div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> All systems operational</div>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map(s => (
          <div key={s.label} className="p-5 rounded-2xl bg-[#0D1117] border border-white/5">
            <p className="text-xs text-gray-500 mb-2">{s.label}</p>
            <p className="text-3xl font-black text-white mb-1">{s.value}</p>
            <p className="text-xs text-emerald-400 font-semibold">↑ {s.change}</p>
          </div>
        ))}
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-[#0D1117] border border-white/5">
          <h3 className="text-sm font-bold text-white mb-4">System Health</h3>
          <div className="space-y-3">
            {["AI Agents — Operational","RAG Engine — Healthy","Neo4j Graph — Connected","MCP Servers — Active","API Gateway — 99.9% uptime"].map(s => (
              <div key={s} className="flex items-center gap-2 text-xs text-gray-400">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />{s}
              </div>
            ))}
          </div>
        </div>
        <div className="p-6 rounded-2xl bg-[#0D1117] border border-white/5">
          <h3 className="text-sm font-bold text-white mb-4">Live AI Flow</h3>
          <div className="space-y-2">
            {flows.map((f, i) => (
              <div key={f} className={`flex items-center gap-2 text-xs px-3 py-2 rounded-lg ${i===0?"bg-purple-500/10 text-purple-300":i===flows.length-1?"bg-emerald-500/10 text-emerald-300":"bg-white/3 text-gray-400"}`}>
                <div className={`w-1.5 h-1.5 rounded-full ${i===0?"bg-purple-400":i===flows.length-1?"bg-emerald-400":"bg-gray-600"}`} />
                {f}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
