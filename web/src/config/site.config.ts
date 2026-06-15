export const SITE = {
  name: "AV Agency",
  tagline: "Building Intelligent Systems that Drive Real Impact",
  description: "AV Agency delivers end-to-end AI, Automation and Software Engineering solutions.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  email: "avagency@gmail.com",
  phone: "+91 97054 00675",
  location: "Hyderabad, India",
};

export const POCS = [
  { id: "rca", title: "AI Incident RCA Agent", slug: "incident-rca", desc: "Automated RCA using RAG, Neo4j and incident history.", tags: ["RAG", "Neo4j", "LLM"], color: "from-violet-600 to-purple-700" },
  { id: "mcp", title: "MCP Server Hub", slug: "mcp-hub", desc: "Connect tools, APIs & databases via MCP protocol.", tags: ["MCP", "Tools", "API"], color: "from-blue-600 to-indigo-700" },
  { id: "graph", title: "Knowledge Graph Explorer", slug: "knowledge-graph", desc: "Visualize relationships and dependencies with Neo4j.", tags: ["Neo4j", "Graph", "Analytics"], color: "from-emerald-600 to-teal-700" },
  { id: "chat", title: "AI Chat Assistant", slug: "ai-chat", desc: "Enterprise chatbot with RAG and real-time data retrieval.", tags: ["RAG", "Chat", "LLM"], color: "from-orange-500 to-amber-600" },
] as const;
