
"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Star } from "lucide-react";

const TESTIMONIALS = [
  {
    quote: "AV Agency helped us automate our incident management completely. The AI RCA engine is a game changer.",
    name: "Rajesh Kumar",
    role: "CTO, FinTech Company",
    rating: 5,
    avatar: "RK",
    color: "from-violet-600 to-purple-700",
  },
  {
    quote: "Their RAG system improved our knowledge retrieval accuracy by 70% across our teams. Outstanding work.",
    name: "Sarah Mitchell",
    role: "Head of Ops, IT Services",
    rating: 5,
    avatar: "SM",
    color: "from-blue-600 to-indigo-700",
  },
  {
    quote: "Professional team, deep technical expertise and amazing support. Highly recommended for AI projects.",
    name: "Arjun Sharma",
    role: "Product Owner, SaaS Startup",
    rating: 5,
    avatar: "AS",
    color: "from-emerald-600 to-teal-700",
  },
];

export function TestimonialsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <section ref={ref} className="py-24 section-bg">
      <div className="max-w-5xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-purple-400 mb-3">Client Reviews</p>
          <h2 className="text-3xl md:text-4xl font-black text-white">What Our <span className="text-gradient">Clients Say</span></h2>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div key={t.name}
              initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.12 }}
              className="p-6 rounded-2xl bg-[#0D1117] border border-white/5 hover:border-purple-500/20 card-glow">
              <div className="flex gap-0.5 mb-4">
                {Array(t.rating).fill(0).map((_, j) => <Star key={j} className="h-4 w-4 fill-yellow-400 text-yellow-400" />)}
              </div>
              <p className="text-sm text-gray-400 leading-relaxed mb-6 italic">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
