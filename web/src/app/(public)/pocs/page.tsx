
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CTABanner } from "@/components/sections/CTABanner";
import Link from "next/link";
import { Play, Bot, Server, GitFork, MessageSquare } from "lucide-react";
export const metadata = { title: "POCs" };
const POCS = [
  { Icon: Bot, title: "AI Incident RCA Agent", slug: "incident-rca", desc: "End-to-end RCA automation using RAG, LLMs and Neo4j graph database. Identifies root causes in minutes instead of hours.", tags: ["RAG","Neo4j","LLM","LangGraph"], problem: "Incident resolution taking hours of manual investigation", solution: "AI agent traverses knowledge graph to find similar incidents and suggests fixes", metric: "91% faster RCA", color: "from-violet-600 to-purple-700", live: true },
  { Icon: Server, title: "MCP Server Hub", slug: "mcp-hub", desc: "Connect tools, APIs & databases via Model Context Protocol. Seamless AI-to-enterprise integration layer.", tags: ["MCP","Tools","API","FastAPI"], problem: "AI models can't access business tools and real-time data", solution: "MCP server exposes 20+ business tools to any AI model via standardized protocol", metric: "20+ tools connected", color: "from-blue-600 to-indigo-700", live: true },
  { Icon: GitFork, title: "Knowledge Graph Explorer", slug: "knowledge-graph", desc: "Real-time infrastructure mapping using Neo4j & AI. Visualize dependencies, relationships, and impact analysis.", tags: ["Neo4j","Graph","Analytics","Cypher"], problem: "No visibility into complex system dependencies and relationships", solution: "Neo4j graph with 50K+ nodes auto-built from logs, CMDB, and monitoring data", metric: "50K+ nodes mapped", color: "from-emerald-600 to-teal-700", live: true },
  { Icon: MessageSquare, title: "Enterprise RAG Assistant", slug: "rag-assistant", desc: "Document intelligence with hybrid search & semantic retrieval across all enterprise knowledge bases.", tags: ["RAG","Chat","LLM","Qdrant"], problem: "Employees spend 30% of time searching for information across siloed systems", solution: "RAG assistant indexes all knowledge bases with hybrid search and Cohere reranking", metric: "70% faster search", color: "from-orange-500 to-amber-600", live: false },
];
export default function POCsPage() {
  return (
    <div className="min-h-screen bg-[#0A0A1B]">
      <Navbar />
      <main>
        <section className="pt-32 pb-20 bg-gradient-to-b from-[#0D0D2B] to-[#0A0A1B] text-center">
          <div className="max-w-4xl mx-auto px-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-purple-400 mb-4">Proof of Concepts</p>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-6">Featured <span className="text-gradient">POCs</span> &amp; Case Studies</h1>
            <p className="text-xl text-gray-500">Working AI systems you can try right now.</p>
          </div>
        </section>
        <section className="py-16 max-w-6xl mx-auto px-4 space-y-8">
          {POCS.map(poc => (
            <div key={poc.slug} className="rounded-2xl bg-[#0D1117] border border-white/5 hover:border-purple-500/20 overflow-hidden card-glow transition-all duration-300">
              <div className={`h-36 bg-gradient-to-br ${poc.color} relative flex items-center justify-center`}>
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 30% 50%, rgba(255,255,255,0.3) 0%, transparent 50%)" }} />
                <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 flex items-center justify-center">
                  <poc.Icon className="h-8 w-8 text-white" />
                </div>
                <div className="absolute top-4 right-4 flex items-center gap-2">
                  <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${poc.live ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" : "bg-gray-500/20 text-gray-400 border border-gray-500/20"}`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${poc.live ? "bg-emerald-400" : "bg-gray-500"}`} />
                    {poc.live ? "Live Demo" : "Coming Soon"}
                  </div>
                </div>
                <div className="absolute bottom-4 right-4 text-2xl font-black text-white/20">{poc.metric}</div>
              </div>
              <div className="p-8">
                <h3 className="text-xl font-black text-white mb-3">{poc.title}</h3>
                <p className="text-gray-500 mb-5 leading-relaxed">{poc.desc}</p>
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  <div className="p-4 rounded-xl bg-red-500/5 border border-red-500/10">
                    <p className="text-xs font-semibold text-red-400 mb-2 uppercase tracking-wide">Challenge</p>
                    <p className="text-sm text-gray-400">{poc.problem}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
                    <p className="text-xs font-semibold text-emerald-400 mb-2 uppercase tracking-wide">Our Solution</p>
                    <p className="text-sm text-gray-400">{poc.solution}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {poc.tags.map(tag => <span key={tag} className="px-2.5 py-1 text-xs font-semibold bg-purple-500/10 text-purple-300 border border-purple-500/20 rounded-full">{tag}</span>)}
                </div>
                <div className="flex gap-3">
                  {poc.live && <Link href={`/ai-demos/${poc.slug}`} className="inline-flex items-center gap-2 px-5 py-2.5 bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold rounded-xl transition-colors shadow-lg shadow-purple-500/20"><Play className="h-4 w-4" /> Try Live Demo</Link>}
                  <Link href={`/pocs/${poc.slug}`} className="inline-flex items-center gap-2 px-5 py-2.5 border border-white/10 text-gray-300 hover:border-purple-500/40 hover:text-white text-sm font-semibold rounded-xl transition-all">View Case Study</Link>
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
