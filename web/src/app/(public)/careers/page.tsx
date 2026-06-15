
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";
export const metadata = { title: "Careers" };
const ROLES = [
  { title:"Senior AI Engineer", type:"Full-time", location:"Remote / Bangalore", desc:"Build LangGraph agents, RAG pipelines, and production AI systems for enterprise clients.", skills:["Python","LangChain","LangGraph","FastAPI","Qdrant"] },
  { title:"ML Engineer — RAG Systems", type:"Full-time", location:"Remote", desc:"Design and optimize hybrid retrieval systems with embedding models and vector databases.", skills:["Python","Qdrant","Cohere","OpenAI","PostgreSQL"] },
  { title:"Backend Engineer (FastAPI)", type:"Full-time", location:"Remote / Bangalore", desc:"Build scalable async APIs for AI workloads. Expert in Python, PostgreSQL, Redis.", skills:["FastAPI","PostgreSQL","Redis","Docker","GCP"] },
  { title:"AI Solutions Architect", type:"Contract", location:"Remote", desc:"Lead technical discovery, architecture design, and POC development for enterprise clients.", skills:["System Design","LLMs","Neo4j","Cloud","Python"] },
];
export default function CareersPage() {
  return (
    <div className="min-h-screen bg-[#0A0A1B]">
      <Navbar />
      <main>
        <section className="pt-32 pb-20 bg-gradient-to-b from-[#0D0D2B] to-[#0A0A1B] text-center">
          <div className="max-w-3xl mx-auto px-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-purple-400 mb-4">Join Us</p>
            <h1 className="text-4xl md:text-5xl font-black text-white mb-4">Build the <span className="text-gradient">Future of AI</span></h1>
            <p className="text-xl text-gray-500">We&apos;re a small, elite team. Every hire matters. Remote-first.</p>
          </div>
        </section>
        <section className="max-w-4xl mx-auto px-4 py-16 space-y-5">
          {ROLES.map(r => (
            <div key={r.title} className="p-6 rounded-2xl bg-[#0D1117] border border-white/5 hover:border-purple-500/20 card-glow transition-all duration-300">
              <div className="flex items-start justify-between gap-4 mb-3">
                <h3 className="font-black text-white text-lg">{r.title}</h3>
                <div className="flex gap-2 flex-shrink-0">
                  <span className="px-2.5 py-1 text-xs font-semibold bg-purple-500/10 text-purple-300 border border-purple-500/20 rounded-full">{r.type}</span>
                  <span className="px-2.5 py-1 text-xs text-gray-500 bg-white/5 border border-white/5 rounded-full">{r.location}</span>
                </div>
              </div>
              <p className="text-sm text-gray-500 mb-4">{r.desc}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {r.skills.map(s => <span key={s} className="px-2 py-0.5 text-xs bg-white/5 text-gray-400 border border-white/10 rounded-full">{s}</span>)}
              </div>
              <Link href="/contact" className="inline-flex items-center gap-2 px-5 py-2.5 bg-purple-600 hover:bg-purple-500 text-white text-sm font-bold rounded-xl transition-colors shadow-lg shadow-purple-500/20">Apply Now →</Link>
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}
