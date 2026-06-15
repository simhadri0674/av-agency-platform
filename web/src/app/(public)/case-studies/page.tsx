
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CTABanner } from "@/components/sections/CTABanner";
export const metadata = { title: "Case Studies" };
const CASES = [
  { client:"FinTech Company", industry:"Finance", title:"AI Incident RCA Reduces MTTR by 91%", desc:"Deployed LangGraph RCA agent with Neo4j dependency graph. AI now auto-resolves 80% of incidents without human intervention.", metrics:[{v:"91%",l:"MTTR reduction"},{v:"80%",l:"Auto-resolved"},{v:"$120K",l:"Annual savings"}], tech:["LangGraph","Neo4j","Qdrant","FastAPI"] },
  { client:"IT Services Platform", industry:"Technology", title:"RAG System Improves Knowledge Retrieval by 70%", desc:"Multi-source RAG pipeline with Qdrant hybrid search and Cohere reranking. Deployed across 500+ engineers globally.", metrics:[{v:"70%",l:"Faster search"},{v:"500+",l:"Engineers served"},{v:"94%",l:"Accuracy"} ], tech:["RAG","Qdrant","Cohere","LangChain"] },
  { client:"Healthcare SaaS", industry:"Healthcare", title:"MCP Server Connects 20+ Enterprise Tools", desc:"Built MCP server hub integrating ServiceNow, Jira, Confluence, and 17 custom APIs. AI models now access all business data in real-time.", metrics:[{v:"20+",l:"Tools connected"},{v:"3x",l:"Developer speed"},{v:"<2s",l:"Response time"}], tech:["MCP","FastAPI","ServiceNow","Jira"] },
];
export default function CaseStudiesPage() {
  return (
    <div className="min-h-screen bg-[#0A0A1B]">
      <Navbar />
      <main>
        <section className="pt-32 pb-20 bg-gradient-to-b from-[#0D0D2B] to-[#0A0A1B] text-center">
          <div className="max-w-4xl mx-auto px-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-purple-400 mb-4">Proof of Results</p>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-6">Real Impact from <span className="text-gradient">Real AI Systems</span></h1>
            <p className="text-xl text-gray-500">Not demos. Production systems delivering measurable business value.</p>
          </div>
        </section>
        <section className="max-w-5xl mx-auto px-4 py-16 space-y-8">
          {CASES.map(c => (
            <div key={c.title} className="rounded-2xl bg-[#0D1117] border border-white/5 hover:border-purple-500/20 overflow-hidden card-glow transition-all duration-300">
              <div className="p-8">
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 text-xs font-bold bg-purple-500/10 text-purple-300 border border-purple-500/20 rounded-full">{c.industry}</span>
                  <span className="px-3 py-1 text-xs text-gray-500 bg-white/5 border border-white/5 rounded-full">{c.client}</span>
                </div>
                <h3 className="text-2xl font-black text-white mb-3">{c.title}</h3>
                <p className="text-gray-500 mb-6 leading-relaxed">{c.desc}</p>
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {c.metrics.map(m => (
                    <div key={m.l} className="text-center p-4 rounded-xl bg-purple-500/5 border border-purple-500/10">
                      <div className="text-2xl font-black text-gradient">{m.v}</div>
                      <div className="text-xs text-gray-500 mt-1">{m.l}</div>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  {c.tech.map(t => <span key={t} className="px-2.5 py-1 text-xs font-semibold bg-white/5 text-gray-400 border border-white/10 rounded-full">{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </section>
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}
