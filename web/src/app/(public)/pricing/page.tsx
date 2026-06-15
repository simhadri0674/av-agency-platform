
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";
import { Check } from "lucide-react";
export const metadata = { title: "Pricing" };

const PLANS = [
  { name:"Starter", price:"$5,000", period:"one-time", desc:"Perfect for MVP AI projects.", highlighted:false, cta:"Start a Project",
    features:["RAG chatbot or AI agent","FastAPI backend (5 endpoints)","Qdrant vector store","Staging deployment","2-week delivery","30-day bug warranty"] },
  { name:"Professional", price:"$15,000", period:"one-time", desc:"Full-stack AI product with production infra.", highlighted:true, cta:"Most Popular",
    features:["Multi-source RAG + hybrid search","LangGraph agent system","FastAPI + PostgreSQL + Redis","GCP Cloud Run deployment","CI/CD pipeline","8-week delivery","60-day support"] },
  { name:"Enterprise", price:"Custom", period:"project-based", desc:"Large-scale AI systems, full ownership.", highlighted:false, cta:"Contact Us",
    features:["Everything in Professional","Neo4j knowledge graph","Multi-agent orchestration","MCP server development","Custom monitoring","Security audit","Dedicated Slack","SLA agreement"] },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#0A0A1B]">
      <Navbar />
      <main>
        <section className="pt-32 pb-20 bg-gradient-to-b from-[#0D0D2B] to-[#0A0A1B] text-center">
          <div className="max-w-4xl mx-auto px-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-purple-400 mb-4">Pricing</p>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4">Simple, Transparent <span className="text-gradient">Pricing</span></h1>
            <p className="text-xl text-gray-500">Fixed-price projects. No hidden fees. You own the code.</p>
          </div>
        </section>
        <section className="max-w-6xl mx-auto px-4 py-16">
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {PLANS.map(p => (
              <div key={p.name} className={`rounded-2xl p-8 border-2 ${p.highlighted ? "border-purple-500 bg-gradient-to-br from-violet-900/50 to-purple-900/30 shadow-2xl shadow-purple-500/20" : "border-white/5 bg-[#0D1117]"}`}>
                <h3 className="text-xl font-black text-white mb-1">{p.name}</h3>
                <p className="text-sm text-gray-500 mb-5">{p.desc}</p>
                <div className="mb-6">
                  <span className="text-4xl font-black text-white">{p.price}</span>
                  <span className="text-sm text-gray-500 ml-2">{p.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {p.features.map(f => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-gray-400">
                      <Check className={`h-4 w-4 flex-shrink-0 mt-0.5 ${p.highlighted ? "text-purple-400" : "text-purple-500"}`} />{f}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className={`block w-full text-center py-3 rounded-xl font-bold text-sm transition-all ${p.highlighted ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white hover:from-violet-500 hover:to-purple-500 shadow-lg shadow-purple-500/30" : "border border-white/10 text-gray-300 hover:border-purple-500/40 hover:text-white"}`}>{p.cta}</Link>
              </div>
            ))}
          </div>
          <div className="rounded-2xl bg-[#0D1117] border border-purple-500/20 p-8">
            <div className="flex flex-col md:flex-row gap-8 items-center justify-between">
              <div>
                <h3 className="text-xl font-black text-white mb-2">AI Ops Retainer</h3>
                <p className="text-gray-500 text-sm mb-4">Ongoing maintenance, monitoring, and improvements post-launch.</p>
                <div className="grid grid-cols-2 gap-2">
                  {["20 hrs/month engineering","LLM cost monitoring","Bug fixes (P0/P1)","Monthly health report","Model updates & tuning","Priority support"].map(f => (
                    <div key={f} className="flex items-center gap-2 text-xs text-gray-400"><Check className="h-3 w-3 text-purple-400" />{f}</div>
                  ))}
                </div>
              </div>
              <div className="text-center flex-shrink-0">
                <div className="text-4xl font-black text-gradient">$3,500</div>
                <div className="text-gray-500 text-sm">/month · 3-month min</div>
                <Link href="/contact" className="mt-4 block bg-gradient-to-r from-violet-600 to-purple-600 text-white px-8 py-3 rounded-xl font-bold text-sm hover:from-violet-500 hover:to-purple-500 transition-all shadow-lg shadow-purple-500/20">Get Retainer</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
