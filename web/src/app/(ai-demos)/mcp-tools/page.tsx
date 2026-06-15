
"use client";
import { useState } from "react";
import { Play, Server } from "lucide-react";
const TOOLS = [
  { name:"search_knowledge_base", desc:"Query internal knowledge base with RAG", params:["query: string","limit: number"], category:"Search" },
  { name:"create_incident_ticket", desc:"Create a ServiceNow incident ticket", params:["title: string","priority: string","description: string"], category:"ServiceNow" },
  { name:"query_graph", desc:"Execute Cypher query on Neo4j graph", params:["cypher: string","limit: number"], category:"Neo4j" },
  { name:"get_service_status", desc:"Get real-time service health status", params:["service_name: string"], category:"Monitoring" },
  { name:"run_rag_pipeline", desc:"Execute multi-source RAG query", params:["query: string","collections: string[]"], category:"RAG" },
  { name:"send_notification", desc:"Send Slack/email notification", params:["channel: string","message: string"], category:"Notifications" },
];
export default function MCPToolsPage() {
  const [selected, setSelected] = useState<typeof TOOLS[0]|null>(null);
  const [result, setResult] = useState<string|null>(null);
  const invoke = async (tool: typeof TOOLS[0]) => {
    setSelected(tool); setResult(null);
    await new Promise(r=>setTimeout(r,800));
    setResult(`✅ Tool invoked: ${tool.name}\n⏱️  Execution time: 0.23s\n📤 Response:\n{\n  "status": "success",\n  "tool": "${tool.name}",\n  "result": "Tool executed successfully with demo parameters",\n  "timestamp": "${new Date().toISOString()}"\n}`);
  };
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold mb-4"><Server className="h-3.5 w-3.5"/>MCP Server Hub</div>
        <h1 className="text-3xl font-black text-white mb-3">Model Context Protocol Tools</h1>
        <p className="text-gray-500">Browse and invoke AI-exposed business tools via MCP</p>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-3">Available Tools ({TOOLS.length})</p>
          {TOOLS.map(tool=>(
            <button key={tool.name} onClick={()=>invoke(tool)} className={`w-full text-left p-4 rounded-xl border transition-all duration-200 ${selected?.name===tool.name?"border-cyan-500/50 bg-cyan-500/5":"border-white/5 bg-[#0D1117] hover:border-cyan-500/20 hover:bg-[#111]"}`}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-bold text-white font-mono">{tool.name}</span>
                <span className="px-2 py-0.5 text-[10px] font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 rounded-full">{tool.category}</span>
              </div>
              <p className="text-xs text-gray-500">{tool.desc}</p>
            </button>
          ))}
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-3">Tool Output</p>
          <div className="rounded-xl bg-[#0D1117] border border-cyan-800/20 overflow-hidden h-full min-h-80">
            <div className="flex items-center gap-2 px-4 py-2 bg-[#0A0E17] border-b border-cyan-900/20">
              <div className="flex gap-1"><div className="w-2 h-2 rounded-full bg-red-500/60"/><div className="w-2 h-2 rounded-full bg-yellow-500/60"/><div className="w-2 h-2 rounded-full bg-green-500/60"/></div>
              <span className="text-[10px] text-gray-600 font-mono ml-1">mcp://av-agency/tools</span>
            </div>
            <div className="p-5 font-mono text-xs">
              {!selected&&<p className="text-gray-600">← Select a tool to invoke it</p>}
              {selected&&!result&&<div className="flex items-center gap-2 text-cyan-400"><div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"/><span>Invoking {selected.name}...</span></div>}
              {result&&<pre className="text-gray-300 whitespace-pre-wrap text-xs leading-relaxed">{result}</pre>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
