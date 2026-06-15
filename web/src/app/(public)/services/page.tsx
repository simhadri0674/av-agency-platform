
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CTABanner } from "@/components/sections/CTABanner";
import Link from "next/link";
import { ArrowRight, Bot, Search, Server, GitFork, Code, Cloud, Database, Lightbulb } from "lucide-react";
export const metadata = { title: "Services" };
const SERVICES = [
  { Icon: Bot, title: "AI Agents & Automation", desc: "LangGraph-powered intelligent agents that reason, plan and act to automate complex enterprise workflows. Multi-agent orchestration, tool-use, and human-in-the-loop capabilities.", features: ["LangGraph state machines", "Multi-agent systems", "Tool calling & APIs", "Human approval workflows"], tech: ["LangGraph","LangChain","OpenAI","FastAPI"], href: "/services/ai-agents", color: "from-violet-600 to-purple-700" },
  { Icon: Search, title: "RAG & AI Search", desc: "Production-grade Retrieval-Augmented Generation systems with hybrid search, semantic reranking, and multi-source document ingestion.", features: ["Hybrid dense + sparse search", "Cohere reranking", "Multi-source ingestion", "LangSmith observability"], tech: ["Qdrant","LangChain","OpenAI","pgvector"], href: "/services/rag", color: "from-blue-600 to-indigo-700" },
  { Icon: Server, title: "MCP Servers", desc: "Model Context Protocol servers that expose your business tools, APIs, and databases to AI models in a standardized, secure way.", features: ["Custom tool definitions", "API integrations", "Resource exposure", "Multi-model support"], tech: ["MCP SDK","FastAPI","Python","Docker"], href: "/services/mcp", color: "from-emerald-600 to-teal-700" },
  { Icon: GitFork, title: "Knowledge Graphs", desc: "Neo4j knowledge graphs for entity relationships, incident RCA, dependency mapping, and AI reasoning over complex organizational data.", features: ["Entity modeling", "Cypher optimization", "AI graph traversal", "Visual exploration"], tech: ["Neo4j","Cypher","LangChain","Python"], href: "/services/knowledge-graphs", color: "from-orange-500 to-amber-600" },
  { Icon: Code, title: "Backend Engineering", desc: "High-performance async Python APIs built for AI workloads — streaming, WebSockets, JWT auth, RBAC, and scalable microservices.", features: ["Async FastAPI", "JWT + OAuth2", "Rate limiting + RBAC", "Auto Swagger docs"], tech: ["FastAPI","PostgreSQL","Redis","Docker"], href: "/services/backend", color: "from-cyan-600 to-sky-700" },
  { Icon: Cloud, title: "Cloud & DevOps", desc: "GCP-native AI infrastructure — Cloud Run, Vertex AI, Terraform IaC, CI/CD pipelines, and Kubernetes-ready architectures.", features: ["GCP Cloud Run", "Terraform IaC", "GitHub Actions CI/CD", "K8s-ready"], tech: ["GCP","Terraform","Docker","GitHub Actions"], href: "/services/cloud", color: "from-pink-600 to-rose-700" },
  { Icon: Database, title: "Data & Integrations", desc: "ServiceNow, Jira, Confluence, Salesforce integrations. ETL pipelines, data warehousing, and event-driven architectures.", features: ["ServiceNow automation", "ETL pipelines", "Event-driven arch", "Data warehousing"], tech: ["n8n","Apache Kafka","Airflow","PostgreSQL"], href: "/services/data", color: "from-indigo-600 to-violet-700" },
  { Icon: Lightbulb, title: "AI Consulting", desc: "Strategy, architecture design, and proof of concept development to enterprise implementation roadmaps.", features: ["AI readiness assessment", "Architecture design", "POC development", "Team training"], tech: ["Strategy","Architecture","POC","Training"], href: "/services/consulting", color: "from-amber-500 to-orange-600" },
];
export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#0A0A1B]">
      <Navbar />
      <main>
        <section className="pt-32 pb-20 bg-gradient-to-b from-[#0D0D2B] to-[#0A0A1B]">
          <div className="max-w-5xl mx-auto px-4 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-purple-400 mb-4">What We Do</p>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-6">End-to-End AI &amp; Engineering <span className="text-gradient">Services</span></h1>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto">Intelligent agents that automate workflows and drive efficiency. Built for enterprise scale.</p>
          </div>
        </section>
        <section className="py-16 max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-6">
            {SERVICES.map(s => (
              <Link key={s.title} href={s.href} className="group block p-6 rounded-2xl bg-[#0D1117] border border-white/5 hover:border-purple-500/30 card-glow transition-all duration-300">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform shadow-lg`}>
                  <s.Icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-gradient transition-all">{s.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">{s.desc}</p>
                <ul className="space-y-1.5 mb-5">
                  {s.features.map(f => <li key={f} className="flex items-center gap-2 text-xs text-gray-500"><span className="w-1 h-1 rounded-full bg-purple-500 flex-shrink-0" />{f}</li>)}
                </ul>
                <div className="flex flex-wrap gap-2 mb-4">
                  {s.tech.map(t => <span key={t} className="px-2 py-0.5 text-[10px] font-semibold bg-purple-500/10 text-purple-300 border border-purple-500/20 rounded-full">{t}</span>)}
                </div>
                <span className="inline-flex items-center gap-1 text-sm text-purple-400 font-medium">Learn more <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" /></span>
              </Link>
            ))}
          </div>
        </section>
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}
