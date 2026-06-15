
"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Link from "next/link";
import { ArrowRight, Play, Bot, Server, GitFork, MessageSquare } from "lucide-react";

const POCS = [
  {
    title: "AI Incident RCA Agent",
    desc: "Automated RCA using RAG, Neo4j and incident history. Finds root causes in minutes.",
    tags: ["RAG", "Neo4j", "LLM"],
    href: "/pocs/incident-rca",
    Icon: Bot,
    color: "from-violet-600 to-purple-700",
    accent: "border-violet-500/30",
  },
  {
    title: "MCP Server Hub",
    desc: "Connect tools, APIs & databases via MCP protocol. Enterprise integration layer.",
    tags: ["MCP", "Tools", "API"],
    href: "/pocs/mcp-hub",
    Icon: Server,
    color: "from-blue-600 to-indigo-700",
    accent: "border-blue-500/30",
  },
  {
    title: "Knowledge Graph Explorer",
    desc: "Visualize relationships, dependencies and impact analysis across your systems.",
    tags: ["Neo4j", "Graph", "Analytics"],
    href: "/pocs/knowledge-graph",
    Icon: GitFork,
    color: "from-emerald-600 to-teal-700",
    accent: "border-emerald-500/30",
  },
  {
    title: "AI Chat Assistant",
    desc: "Enterprise chatbot with RAG and real-time data retrieval across all knowledge bases.",
    tags: ["RAG", "Chat", "LLM"],
    href: "/pocs/ai-chat",
    Icon: MessageSquare,
    color: "from-orange-500 to-amber-600",
    accent: "border-orange-500/30",
  },
];

const TAG_COLORS: Record<string, string> = {
  RAG: "bg-purple-500/10 text-purple-300 border-purple-500/20",
  Neo4j: "bg-green-500/10 text-green-300 border-green-500/20",
  LLM: "bg-blue-500/10 text-blue-300 border-blue-500/20",
  MCP: "bg-cyan-500/10 text-cyan-300 border-cyan-500/20",
  Tools: "bg-pink-500/10 text-pink-300 border-pink-500/20",
  API: "bg-indigo-500/10 text-indigo-300 border-indigo-500/20",
  Graph: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
  Analytics: "bg-amber-500/10 text-amber-300 border-amber-500/20",
  Chat: "bg-rose-500/10 text-rose-300 border-rose-500/20",
};

export function FeaturedPOCs() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <section ref={ref} className="py-24 bg-[#060610]">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="flex items-end justify-between mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-purple-400 mb-3">Featured POCs</p>
            <h2 className="text-3xl md:text-4xl font-black text-white">Explore our working <span className="text-gradient">Proof of Concepts</span></h2>
          </div>
          <Link href="/pocs" className="hidden md:flex items-center gap-2 text-sm text-gray-400 hover:text-purple-400 transition-colors font-medium">
            View all POCs <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {POCS.map((poc, i) => (
            <motion.div key={poc.title}
              initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.1 }}>
              <Link href={poc.href}
                className={`group block rounded-2xl bg-[#0D1117] border ${poc.accent} hover:border-opacity-70 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-900/20`}>
                {/* POC thumbnail */}
                <div className={`h-40 bg-gradient-to-br ${poc.color} relative overflow-hidden`}>
                  <div className="absolute inset-0 flex items-center justify-center opacity-20">
                    <div className="w-32 h-32 rounded-full border-4 border-white/30" />
                    <div className="absolute w-20 h-20 rounded-full border-2 border-white/20" />
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 flex items-center justify-center">
                      <poc.Icon className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 right-3">
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/30 text-white text-xs font-medium">
                      <Play className="h-3 w-3" /> Live Demo
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-white mb-2 group-hover:text-gradient transition-all">{poc.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed mb-4">{poc.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {poc.tags.map((tag) => (
                      <span key={tag} className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${TAG_COLORS[tag] || "bg-gray-500/10 text-gray-400 border-gray-500/20"}`}>{tag}</span>
                    ))}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
