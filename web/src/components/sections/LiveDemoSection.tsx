
"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Send, Terminal, CheckCircle } from "lucide-react";

const TABS = ["RAG Chat", "Incident RCA Agent", "Neo4j Explorer", "MCP Tools"];

const DEMO_RESPONSES: Record<string, { prompt: string; steps: string[]; result: string }> = {
  "RAG Chat": {
    prompt: "What is our incident resolution process?",
    steps: ["Vector Search ✓", "Knowledge Graph ✓", "RCA Generated ✓"],
    result: "Based on our knowledge base, the incident resolution process involves: 1) Alert detection via monitoring, 2) RAG-powered triage to find similar past incidents, 3) AI-suggested remediation steps, 4) Auto-escalation if unresolved in 30 minutes."
  },
  "Incident RCA Agent": {
    prompt: "Show me similar incidents for VPN issue",
    steps: ["Vector Search ✓", "Knowledge Graph ✓", "RCA Generated ✓"],
    result: "I found 5 similar incidents related to VPN connection failures:\n• INC-2341: SSL certificate expiry (resolved in 2h)\n• INC-1892: DNS misconfiguration (resolved in 45m)\n• INC-2156: Firewall rule conflict (resolved in 1.5h)\n\nRecommended action: Check SSL certificates first."
  },
  "Neo4j Explorer": {
    prompt: "Map dependencies for payment service",
    steps: ["Graph Query ✓", "Entity Extraction ✓", "Relations Mapped ✓"],
    result: "Payment Service has 12 dependencies identified:\n→ Auth Service (critical)\n→ PostgreSQL cluster (critical)\n→ Redis cache (high)\n→ Notification Service (medium)\n→ 8 downstream consumers detected"
  },
  "MCP Tools": {
    prompt: "List available tools and their capabilities",
    steps: ["Tool Discovery ✓", "Schema Loaded ✓", "Ready ✓"],
    result: "Available MCP Tools:\n• search_knowledge_base — Query internal docs\n• create_incident_ticket — ServiceNow integration\n• query_graph — Neo4j Cypher execution\n• run_rag_pipeline — Multi-source RAG query\n• get_service_status — Real-time monitoring"
  }
};

export function LiveDemoSection() {
  const [activeTab, setActiveTab] = useState("Incident RCA Agent");
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState<typeof DEMO_RESPONSES["RAG Chat"] | null>(null);
  const [loading, setLoading] = useState(false);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const handleDemo = async () => {
    const demo = DEMO_RESPONSES[activeTab];
    setLoading(true);
    setResponse(null);
    await new Promise(r => setTimeout(r, 1200));
    setResponse(demo);
    setLoading(false);
  };

  const demo = DEMO_RESPONSES[activeTab];

  return (
    <section ref={ref} className="py-24 bg-[#0A0A1B]">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-purple-400 mb-3">See Our AI in Action</p>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-3">Try our <span className="text-gradient">live demos</span> &amp; proofs of concept</h2>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }}>
          {/* Tab row */}
          <div className="flex flex-wrap gap-2 mb-4">
            {TABS.map((tab) => (
              <button key={tab} onClick={() => { setActiveTab(tab); setResponse(null); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${activeTab === tab ? "bg-purple-600 text-white shadow-lg shadow-purple-500/30" : "bg-[#111827] text-gray-400 border border-white/5 hover:border-purple-500/30 hover:text-gray-300"}`}>
                {tab}
              </button>
            ))}
          </div>

          {/* Terminal */}
          <div className="terminal-bg rounded-2xl overflow-hidden shadow-2xl shadow-purple-900/20">
            {/* Terminal header */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-purple-900/30 bg-[#0A0E17]">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
              </div>
              <div className="flex items-center gap-2 ml-2">
                <Terminal className="h-3.5 w-3.5 text-purple-400" />
                <span className="text-xs text-gray-500 font-mono">AV Agency AI — {activeTab}</span>
              </div>
            </div>

            {/* Terminal body */}
            <div className="p-6 min-h-[280px] font-mono text-sm">
              {/* Default prompt display */}
              <div className="flex items-start gap-3 mb-4">
                <span className="text-purple-400 mt-0.5">$</span>
                <span className="text-gray-400 text-xs">{demo.prompt}</span>
              </div>

              {loading && (
                <div className="flex items-center gap-2 text-cyan-400 text-xs">
                  <div className="flex gap-1">
                    {[0,1,2].map(i => <span key={i} className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{animationDelay:`${i*0.15}s`}} />)}
                  </div>
                  Processing with AI...
                </div>
              )}

              {response && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {response.steps.map((step) => (
                      <div key={step} className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs">
                        <CheckCircle className="h-3 w-3" /> {step}
                      </div>
                    ))}
                  </div>
                  <div className="p-4 rounded-xl bg-[#161B22] border border-purple-800/20 text-gray-300 text-xs leading-relaxed whitespace-pre-line">
                    {response.result}
                  </div>
                </motion.div>
              )}

              {!response && !loading && (
                <div className="text-gray-600 text-xs mt-4">Click "Run Demo" to see the AI in action →</div>
              )}
            </div>

            {/* Input bar */}
            <div className="px-4 py-3 border-t border-purple-900/20 bg-[#0A0E17] flex gap-3">
              <input value={query || demo.prompt}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={demo.prompt}
                className="flex-1 bg-transparent text-gray-300 text-xs placeholder:text-gray-600 outline-none font-mono" />
              <button onClick={handleDemo} disabled={loading}
                className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold rounded-lg transition-colors disabled:opacity-50 shadow-lg shadow-purple-500/20">
                <Send className="h-3.5 w-3.5" />
                {loading ? "Running..." : "Run Demo"}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
