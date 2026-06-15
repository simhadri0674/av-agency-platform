
"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Brain, Workflow, Database, Radio, Plug, Building } from "lucide-react";

const SOLUTIONS = [
  { Icon: Brain, title: "Large Language Models", sub: "OpenAI, Claude, Gemini", color: "from-violet-500 to-purple-600", glow: "shadow-violet-500/20" },
  { Icon: Workflow, title: "LangGraph Agents", sub: "Multi-agent orchestration", color: "from-blue-500 to-indigo-600", glow: "shadow-blue-500/20" },
  { Icon: Database, title: "Vector Databases", sub: "Qdrant, Pinecone", color: "from-emerald-500 to-teal-600", glow: "shadow-emerald-500/20" },
  { Icon: Radio, title: "RAG Pipelines", sub: "Hybrid search & reranking", color: "from-orange-500 to-amber-600", glow: "shadow-orange-500/20" },
  { Icon: Plug, title: "MCP Integrations", sub: "Tools, APIs, Functions", color: "from-pink-500 to-rose-600", glow: "shadow-pink-500/20" },
  { Icon: Building, title: "Enterprise AI Workflows", sub: "Automation at scale", color: "from-cyan-500 to-sky-600", glow: "shadow-cyan-500/20" },
];

const STATS_ROW = [
  { value: "50+", label: "Projects Delivered" },
  { value: "30+", label: "Enterprise Clients" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "24/7", label: "Support & Monitoring" },
];

export function AISolutionsGrid() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <section ref={ref} className="py-24 bg-[#060610]">
      <div className="max-w-5xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400 mb-3">AI Solutions We Deliver</p>
          <h2 className="text-3xl md:text-4xl font-black text-white">Powered by <span className="text-gradient-cyan">modern AI stack</span></h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
          {SOLUTIONS.map((s, i) => (
            <motion.div key={s.title}
              initial={{ opacity: 0, scale: 0.95 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: i * 0.08 }}
              className={`p-5 rounded-2xl bg-[#0D1117] border border-white/5 hover:border-purple-500/30 transition-all duration-300 group cursor-pointer shadow-lg ${s.glow}`}>
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                <s.Icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-sm font-bold text-white mb-1">{s.title}</h3>
              <p className="text-xs text-gray-500">{s.sub}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS_ROW.map((s) => (
            <div key={s.label} className="text-center p-4 rounded-xl bg-[#0D1117] border border-white/5">
              <div className="text-3xl font-black text-white mb-1">{s.value}</div>
              <div className="text-xs text-gray-500">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
