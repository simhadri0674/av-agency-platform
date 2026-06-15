
"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTABanner() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
  return (
    <section ref={ref} className="py-24 bg-[#060610]">
      <div className="max-w-5xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl cta-gradient p-12 md:p-16 text-center shadow-2xl shadow-purple-900/40">
          {/* BG decoration */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full bg-white/5 blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-cyan-500/10 blur-3xl" />
            <div className="absolute inset-0" style={{
              backgroundImage: "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.03) 0%, transparent 50%)"
            }} />
          </div>

          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-4 leading-tight">
              Let&apos;s Build Something<br />Intelligent Together
            </h2>
            <p className="text-lg text-purple-100/80 mb-10 max-w-xl mx-auto leading-relaxed">
              Empower your business with AI, Automation and Innovation. We typically reply in under 2h.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="bg-white text-purple-800 hover:bg-purple-50 font-bold shadow-xl gap-2 rounded-xl px-8">
                <Link href="/contact"><Calendar className="h-4 w-4" /> Schedule a Call</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-white/30 text-white hover:bg-white/10 rounded-xl gap-2">
                <Link href="/services">Start a Project <ArrowRight className="h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
