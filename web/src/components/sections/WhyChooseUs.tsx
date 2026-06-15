
"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Brain, Shield, Zap, Code, TrendingUp, HeartHandshake } from "lucide-react";

const REASONS = [
  { Icon: Brain, title: "Deep AI Expertise", desc: "Experienced in agents, RAG, LLMs & graph AI.", color: "text-violet-400" },
  { Icon: Shield, title: "Production-Grade", desc: "Enterprise-ready, secure and scalable solutions.", color: "text-blue-400" },
  { Icon: Zap, title: "Fast Delivery", desc: "Agile delivery with clear milestones and demos.", color: "text-yellow-400" },
  { Icon: Code, title: "Modern Stack", desc: "FastAPI, Next.js, Docker, K8s, Cloud-native.", color: "text-emerald-400" },
  { Icon: TrendingUp, title: "Cost Effective", desc: "Optimized solutions that reduce operational costs.", color: "text-pink-400" },
  { Icon: HeartHandshake, title: "Long-term Support", desc: "24/7 monitoring, maintenance and enhancements.", color: "text-cyan-400" },
];

export function WhyChooseUs() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <section ref={ref} className="py-24 bg-[#060610]">
      <div className="max-w-5xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400 mb-3">Why Choose AV Agency?</p>
          <h2 className="text-3xl md:text-4xl font-black text-white">We combine <span className="text-gradient">AI, Engineering &amp; Innovation</span></h2>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {REASONS.map((r, i) => (
            <motion.div key={r.title}
              initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.08 }}
              className="p-5 rounded-2xl bg-[#0D1117] border border-white/5 hover:border-purple-500/20 card-glow group">
              <div className={`w-10 h-10 rounded-xl bg-[#161B22] border border-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <r.Icon className={`h-5 w-5 ${r.color}`} />
              </div>
              <h3 className="font-bold text-white text-sm mb-2">{r.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
