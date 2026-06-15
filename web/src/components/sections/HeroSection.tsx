
"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Play, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const FLOATING_PILLS = [
  { label: "AI Agents", sub: "LangGraph", color: "from-violet-600/80 to-purple-700/80", pos: "top-[22%] left-[8%]", delay: 0.2 },
  { label: "RAG Systems", sub: "Vector Search", color: "from-blue-600/80 to-indigo-700/80", pos: "top-[12%] right-[20%]", delay: 0.4 },
  { label: "MCP Servers", sub: "Tool Integration", color: "from-emerald-600/80 to-teal-700/80", pos: "bottom-[28%] left-[6%]", delay: 0.6 },
  { label: "Knowledge Graphs", sub: "Neo4j", color: "from-orange-500/80 to-amber-600/80", pos: "bottom-[20%] right-[8%]", delay: 0.8 },
  { label: "Automation", sub: "n8n • Workflows", color: "from-pink-600/80 to-rose-700/80", pos: "top-[55%] right-[5%]", delay: 1.0 },
];

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center hero-bg overflow-hidden pt-16">
      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: "linear-gradient(rgba(124,58,237,1) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,1) 1px, transparent 1px)",
        backgroundSize: "60px 60px"
      }} />

      {/* Background orbital circles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] hidden xl:block pointer-events-none">
        <div className="w-full h-full rounded-full border border-purple-500/10 animate-[spin_30s_linear_infinite]" />
        <div className="absolute inset-8 rounded-full border border-cyan-500/10 animate-[spin_20s_linear_infinite_reverse]" />
        <div className="absolute inset-16 rounded-full bg-gradient-to-br from-purple-900/30 to-cyan-900/20 border border-purple-600/20" />
      </div>

      {/* Floating pill cards */}
      {FLOATING_PILLS.map((p) => (
        <motion.div key={p.label}
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: p.delay, duration: 0.6 }}
          className={`absolute ${p.pos} hidden xl:flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-gradient-to-r ${p.color} backdrop-blur-sm border border-white/10 shadow-xl hero-pill-card z-10`}
          style={{ animation: `float ${6 + Math.random() * 2}s ease-in-out infinite`, animationDelay: `${p.delay}s` }}>
          <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center">
            <Sparkles className="h-3.5 w-3.5 text-white" />
          </div>
          <div>
            <p className="text-white text-xs font-bold leading-none">{p.label}</p>
            <p className="text-white/70 text-[10px] mt-0.5">{p.sub}</p>
          </div>
        </motion.div>
      ))}


      {/* Content */}
      <div className="relative z-20 max-w-4xl mx-auto px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="hero-pill inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-xs font-medium mb-8">
          <Sparkles className="h-3 w-3" />
          AI-Powered • Intelligent • Scalable
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 tracking-tight">
          Building Intelligent<br />
          Systems that<br />
          <span className="text-gradient">Drive Real Impact.</span>
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          AV Agency delivers end-to-end AI, Automation and Software Engineering solutions that help enterprises solve complex problems and scale with confidence.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button size="lg" asChild className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white border-0 shadow-xl shadow-purple-500/30 gap-2 rounded-xl px-8 h-13">
            <Link href="/services">Explore Our Services <ArrowRight className="h-4 w-4" /></Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="border-gray-700 text-gray-300 hover:bg-white/5 hover:border-gray-600 rounded-xl gap-2 h-13">
            <Link href="/pocs"><Play className="h-4 w-4" /> See POCs</Link>
          </Button>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
          className="flex items-center justify-center gap-3 text-sm text-gray-500">
          <div className="flex -space-x-2">
            {["A","B","C","D"].map((l, i) => (
              <div key={i} className={`w-8 h-8 rounded-full border-2 border-[#0A0A1B] flex items-center justify-center text-xs font-bold text-white ${["bg-violet-600","bg-blue-600","bg-emerald-600","bg-pink-600"][i]}`}>{l}</div>
            ))}
          </div>
          <span>Trusted by <strong className="text-gray-300">50+ companies</strong> worldwide</span>
        </motion.div>
      </div>
    </section>
  );
}
