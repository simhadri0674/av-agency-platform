import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CTABanner } from "@/components/sections/CTABanner";
import { AISolutionsGrid } from "@/components/sections/AISolutionsGrid";
import { Brain, Workflow, Database, Radio, Plug, Building } from "lucide-react";

export const metadata = { title: "AI Solutions | AV Agency" };

const SOLUTIONS = [
  {
    Icon: Brain,
    title: "Large Language Models",
    sub: "OpenAI · Claude · Gemini",
    desc: "Deploy and fine-tune frontier LLMs for your enterprise use cases — summarization, extraction, classification, generation, and reasoning at scale.",
    color: "from-violet-500 to-purple-600",
    glow: "shadow-violet-500/20",
  },
  {
    Icon: Workflow,
    title: "LangGraph Agents",
    sub: "Multi-agent orchestration",
    desc: "Stateful, cyclical AI agents that plan, reason, and act. Build complex workflows with human-in-the-loop, parallelism, and tool use.",
    color: "from-blue-500 to-indigo-600",
    glow: "shadow-blue-500/20",
  },
  {
    Icon: Database,
    title: "Vector Databases",
    sub: "Qdrant · Pinecone · pgvector",
    desc: "Semantic search and retrieval over millions of documents. Hybrid dense + sparse search with sub-millisecond latency.",
    color: "from-emerald-500 to-teal-600",
    glow: "shadow-emerald-500/20",
  },
  {
    Icon: Radio,
    title: "RAG Pipelines",
    sub: "Hybrid search & reranking",
    desc: "Production-grade Retrieval-Augmented Generation with Cohere reranking, multi-source ingestion, and LangSmith observability.",
    color: "from-orange-500 to-amber-600",
    glow: "shadow-orange-500/20",
  },
  {
    Icon: Plug,
    title: "MCP Integrations",
    sub: "Tools · APIs · Functions",
    desc: "Model Context Protocol servers that expose your business tools and APIs to AI models in a standardized, secure way.",
    color: "from-pink-500 to-rose-600",
    glow: "shadow-pink-500/20",
  },
  {
    Icon: Building,
    title: "Enterprise AI Workflows",
    sub: "Automation at scale",
    desc: "End-to-end intelligent automation for ServiceNow, Jira, Salesforce, and custom enterprise systems. Event-driven and reliable.",
    color: "from-cyan-500 to-sky-600",
    glow: "shadow-cyan-500/20",
  },
];

export default function AISolutionsPage() {
  return (
    <div className="min-h-screen bg-[#0A0A1B]">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-20 bg-gradient-to-b from-[#0D0D2B] to-[#0A0A1B]">
          <div className="max-w-5xl mx-auto px-4 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400 mb-4">AI Solutions We Deliver</p>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-6">
              Powered by a <span className="text-gradient">modern AI stack</span>
            </h1>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto">
              From LLMs and agents to RAG pipelines and enterprise integrations — full-stack AI built for production.
            </p>
          </div>
        </section>

        {/* Solutions grid */}
        <section className="py-16 max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SOLUTIONS.map((s) => (
              <div
                key={s.title}
                className={`p-6 rounded-2xl bg-[#0D1117] border border-white/5 hover:border-purple-500/30 transition-all duration-300 group shadow-lg ${s.glow}`}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                  <s.Icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-white mb-1">{s.title}</h3>
                <p className="text-xs text-cyan-400 font-medium mb-3">{s.sub}</p>
                <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Stats */}
        <section className="py-12 max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: "50+", label: "Projects Delivered" },
              { value: "30+", label: "Enterprise Clients" },
              { value: "98%", label: "Client Satisfaction" },
              { value: "24/7", label: "Support & Monitoring" },
            ].map((s) => (
              <div key={s.label} className="text-center p-5 rounded-xl bg-[#0D1117] border border-white/5">
                <div className="text-3xl font-black text-white mb-1">{s.value}</div>
                <div className="text-xs text-gray-500">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        <AISolutionsGrid />
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}
