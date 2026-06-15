
"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Link from "next/link";
import { ArrowRight, Bot, Search, Server, GitFork, Code, Cloud, Database, Lightbulb } from "lucide-react";

const SERVICES = [
  { Icon: Bot, title: "AI Agents & Automation", desc: "Intelligent agents that reason, act and automate complex tasks.", href: "/services/ai-agents", color: "text-violet-400", bg: "bg-violet-500/10 border-violet-500/20" },
  { Icon: Search, title: "RAG & AI Search", desc: "Build domain-aware RAG systems with vector databases.", href: "/services/rag", color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20" },
  { Icon: Server, title: "MCP Servers", desc: "Model Context Protocol servers for tools & enterprise systems.", href: "/services/mcp", color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20" },
  { Icon: GitFork, title: "Knowledge Graphs", desc: "Relationships, dependencies, insights with Neo4j.", href: "/services/knowledge-graphs", color: "text-orange-400", bg: "bg-orange-500/10 border-orange-500/20" },
  { Icon: Code, title: "Backend Engineering", desc: "FastAPI, Python, scalable API & microservices.", href: "/services/backend", color: "text-cyan-400", bg: "bg-cyan-500/10 border-cyan-500/20" },
  { Icon: Cloud, title: "Cloud & DevOps", desc: "Deploy, scale & monitor on modern cloud.", href: "/services/cloud", color: "text-sky-400", bg: "bg-sky-500/10 border-sky-500/20" },
  { Icon: Database, title: "Data & Integrations", desc: "ServiceNow, APIs, Databases, ETL & data pipelines.", href: "/services/data", color: "text-pink-400", bg: "bg-pink-500/10 border-pink-500/20" },
  { Icon: Lightbulb, title: "AI Consulting", desc: "Strategy, architecture & PoC to enterprise implementation.", href: "/services/consulting", color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20" },
];

export function WhatWeDo() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <section ref={ref} className="py-24 section-bg">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }} className="mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-purple-400 mb-3">What We Do</p>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">End-to-End AI &amp; Engineering <span className="text-gradient">Capabilities</span></h2>
          <p className="text-gray-500 max-w-xl">to transform your business</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SERVICES.map((s, i) => (
            <motion.div key={s.title}
              initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.07, duration: 0.5 }}>
              <Link href={s.href} className={`group block p-5 rounded-2xl bg-[#0D1117] border ${s.bg.split(" ")[1]} hover:border-opacity-60 card-glow transition-all duration-300`}>
                <div className={`w-10 h-10 rounded-xl ${s.bg} border flex items-center justify-center mb-4`}>
                  <s.Icon className={`h-5 w-5 ${s.color}`} />
                </div>
                <h3 className="font-bold text-white text-sm mb-2 group-hover:text-gradient transition-all">{s.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed mb-4">{s.desc}</p>
                <span className={`inline-flex items-center gap-1 text-xs ${s.color} font-medium`}>
                  Learn more <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
