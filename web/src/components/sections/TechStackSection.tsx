
"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const TECH = [
  { name: "Python", color: "text-yellow-400" },
  { name: "FastAPI", color: "text-teal-400" },
  { name: "Next.js", color: "text-white" },
  { name: "LangGraph", color: "text-green-400" },
  { name: "Qdrant", color: "text-pink-400" },
  { name: "Neo4j", color: "text-cyan-400" },
  { name: "PostgreSQL", color: "text-blue-400" },
  { name: "Docker", color: "text-sky-400" },
  { name: "Kubernetes", color: "text-blue-300" },
  { name: "Redis", color: "text-red-400" },
  { name: "GCP/AWS", color: "text-orange-400" },
  { name: "TypeScript", color: "text-blue-400" },
];

export function TechStackSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <section ref={ref} className="py-20 section-bg">
      <div className="max-w-5xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-purple-400 mb-3">Our Tech Stack</p>
          <h2 className="text-2xl md:text-3xl font-black text-white">Best-in-class <span className="text-gradient">open-source</span> &amp; cloud technologies</h2>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3">
          {TECH.map((t, i) => (
            <motion.div key={t.name}
              initial={{ opacity: 0, scale: 0.9 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: i * 0.05 }}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0D1117] border border-white/5 hover:border-purple-500/30 hover:bg-purple-500/5 transition-all duration-200 cursor-default group">
              <div className={`w-2 h-2 rounded-full ${t.color.replace("text-", "bg-")}`} />
              <span className={`text-sm font-medium ${t.color} group-hover:brightness-125 transition-all`}>{t.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
