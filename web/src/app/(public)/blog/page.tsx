
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";
export const metadata = { title: "Blog" };
const POSTS = [
  { slug: "building-production-rag", title: "Building Production-Grade RAG Systems in 2024", excerpt: "The real challenges of deploying RAG pipelines at scale — chunking, reranking, and hybrid search strategies.", date: "2024-07-15", readTime: "8 min", tag: "RAG", tagColor: "bg-violet-500/10 text-violet-300 border-violet-500/20" },
  { slug: "langgraph-stateful-agents", title: "LangGraph for Stateful AI Agents", excerpt: "How LangGraph transforms agent development with cycles, memory, and human-in-the-loop workflows.", date: "2024-07-08", readTime: "10 min", tag: "Agents", tagColor: "bg-blue-500/10 text-blue-300 border-blue-500/20" },
  { slug: "neo4j-ai-reasoning", title: "Knowledge Graphs for AI Reasoning", excerpt: "Using Neo4j to give your AI system structured world knowledge and multi-hop reasoning capabilities.", date: "2024-06-30", readTime: "7 min", tag: "Neo4j", tagColor: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20" },
  { slug: "mcp-future-ai", title: "MCP Servers: The Future of AI Integration", excerpt: "Model Context Protocol explained — why it matters and how to build production MCP tools.", date: "2024-06-22", readTime: "6 min", tag: "MCP", tagColor: "bg-cyan-500/10 text-cyan-300 border-cyan-500/20" },
  { slug: "fastapi-ai-backends", title: "FastAPI for AI-Ready Backends", excerpt: "Designing async FastAPI services that handle LLM workloads, streaming responses, and high concurrency.", date: "2024-06-10", readTime: "9 min", tag: "FastAPI", tagColor: "bg-orange-500/10 text-orange-300 border-orange-500/20" },
  { slug: "qdrant-vs-pinecone", title: "Qdrant vs Pinecone vs ChromaDB in 2024", excerpt: "A production engineer's honest comparison of the top three vector databases for enterprise RAG systems.", date: "2024-06-01", readTime: "11 min", tag: "Vector DBs", tagColor: "bg-pink-500/10 text-pink-300 border-pink-500/20" },
];
export default function BlogPage() {
  return (
    <div className="min-h-screen bg-[#0A0A1B]">
      <Navbar />
      <main>
        <section className="pt-32 pb-20 bg-gradient-to-b from-[#0D0D2B] to-[#0A0A1B] text-center">
          <div className="max-w-4xl mx-auto px-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-purple-400 mb-4">Insights</p>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-6">AI Engineering <span className="text-gradient">Blog</span></h1>
            <p className="text-xl text-gray-500">Real-world lessons from building production AI systems.</p>
          </div>
        </section>
        <section className="max-w-5xl mx-auto px-4 py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {POSTS.map(p => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="group block p-6 rounded-2xl bg-[#0D1117] border border-white/5 hover:border-purple-500/30 card-glow transition-all duration-300">
                <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold border mb-4 ${p.tagColor}`}>{p.tag}</span>
                <h3 className="font-bold text-white mb-2 group-hover:text-gradient transition-all leading-snug">{p.title}</h3>
                <p className="text-xs text-gray-500 mb-4 line-clamp-2 leading-relaxed">{p.excerpt}</p>
                <div className="flex justify-between text-xs text-gray-600">
                  <span>{new Date(p.date).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})}</span>
                  <span>{p.readTime} read</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
