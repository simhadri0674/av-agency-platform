
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CTABanner } from "@/components/sections/CTABanner";
import { CheckCircle, Zap, Shield, Globe, Award } from "lucide-react";
export const metadata = { title: "Company" };
export default function CompanyPage() {
  return (
    <div className="min-h-screen bg-[#0A0A1B]">
      <Navbar />
      <main>
        <section className="pt-32 pb-20 bg-gradient-to-b from-[#0D0D2B] to-[#0A0A1B] text-center">
          <div className="max-w-4xl mx-auto px-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-purple-400 mb-4">About AV Agency</p>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-6">We Build AI Systems <span className="text-gradient">That Actually Work</span></h1>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto">Not demos. Not prototypes. Production systems that deliver real business value at enterprise scale.</p>
          </div>
        </section>
        <section className="py-20 max-w-5xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-3xl font-black text-white mb-6">Why AV Agency?</h2>
              <div className="space-y-4">
                {["AI-first approach — every solution has AI at its core","Production-grade architecture from day one","End-to-end delivery — from ideation to deployment","24/7 monitoring, maintenance and support","Transparent pricing and clear milestones","You own 100% of the source code"].map(t => (
                  <div key={t} className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-purple-400 flex-shrink-0 mt-0.5" /><span className="text-gray-400">{t}</span></div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[{Icon:Zap,t:"AI-First",d:"AI at the core"},{Icon:Shield,t:"Production Grade",d:"Enterprise ready"},{Icon:Globe,t:"End-to-End",d:"Ideation to deploy"},{Icon:Award,t:"Innovation",d:"Cutting-edge tech"}].map(v => (
                <div key={v.t} className="p-5 rounded-2xl bg-[#0D1117] border border-white/5 card-glow text-center">
                  <div className="w-10 h-10 bg-purple-500/10 border border-purple-500/20 rounded-xl flex items-center justify-center mx-auto mb-3"><v.Icon className="h-5 w-5 text-purple-400" /></div>
                  <p className="font-bold text-white text-sm">{v.t}</p>
                  <p className="text-xs text-gray-500 mt-1">{v.d}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-black text-white mb-8 text-center">Our Core Capabilities</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {["AI Agents — LangGraph, LLMs, Multi-agent systems","RAG Systems — Qdrant, Embeddings, Hybrid Search","MCP Servers — Custom tools, Integrations, APIs","Neo4j Graph — Knowledge Graphs, RCA, Relationships","Automation — n8n, Workflows, Process Automation","Cloud Engineering — GCP, AWS, DevOps, CI/CD"].map(cap => (
                <div key={cap} className="p-4 rounded-xl bg-[#0D1117] border border-white/5 hover:border-purple-500/20 transition-colors">
                  <p className="text-sm font-bold text-white mb-1">{cap.split(" — ")[0]}</p>
                  <p className="text-xs text-gray-500">{cap.split(" — ")[1]}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}
