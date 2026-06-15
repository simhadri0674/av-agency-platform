"use client";
import { useState, useCallback } from "react";
interface Message { id: string; role: "user" | "assistant"; content: string; }

const RESPONSES: Record<string, string> = {
  default: "I can help you learn about AV Agency's AI services. We specialize in RAG systems, LangGraph agents, MCP servers, Neo4j knowledge graphs, and FastAPI backends. What would you like to know?",
  rag: "Our RAG systems use Qdrant for vector storage, hybrid search (dense + BM25), and Cohere reranking for high precision retrieval. We've achieved 70%+ accuracy improvements for clients. Want a demo?",
  agent: "We build LangGraph agents with stateful workflows, tool-use, memory, and human-in-the-loop capabilities. Our AI Incident RCA Agent automatically resolves 80% of incidents without human intervention.",
  mcp: "Our MCP (Model Context Protocol) servers expose your business tools and data to AI models in a standardized way — perfect for enterprise integrations with ServiceNow, Jira, Confluence, and custom APIs.",
  price: "Projects start from $5,000 for MVP builds. Enterprise AI systems range $20,000-$80,000. We also offer AI Ops retainers from $3,500/month. Contact us for a custom quote!",
  neo4j: "Neo4j knowledge graphs are one of our strongest differentiators. We model entity relationships and enable multi-hop traversal for AI reasoning — perfect for incident RCA, dependency mapping, and intelligent search.",
  poc: "We have 4 live POCs: AI Incident RCA Agent, MCP Server Hub, Knowledge Graph Explorer, and AI Chat Assistant. You can try them all at avagency.com/pocs",
};

function getResponse(msg: string): string {
  const m = msg.toLowerCase();
  if (m.includes("rag") || m.includes("retrieval") || m.includes("search") || m.includes("vector")) return RESPONSES.rag;
  if (m.includes("agent") || m.includes("langraph") || m.includes("automat")) return RESPONSES.agent;
  if (m.includes("mcp") || m.includes("protocol")) return RESPONSES.mcp;
  if (m.includes("price") || m.includes("cost") || m.includes("budget") || m.includes("how much")) return RESPONSES.price;
  if (m.includes("neo4j") || m.includes("graph") || m.includes("knowledge")) return RESPONSES.neo4j;
  if (m.includes("poc") || m.includes("demo") || m.includes("proof")) return RESPONSES.poc;
  return RESPONSES.default;
}

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const sendMessage = useCallback(async (content: string) => {
    setMessages(prev => [...prev, { id: Date.now().toString(), role: "user", content }]);
    setLoading(true);
    await new Promise(r => setTimeout(r, 800 + Math.random() * 600));
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_AI_URL || "http://localhost:8000"}/api/v1/chat`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: content }),
      });
      const data = await res.json();
      setMessages(prev => [...prev, { id: (Date.now()+1).toString(), role: "assistant", content: data.response }]);
    } catch {
      setMessages(prev => [...prev, { id: (Date.now()+1).toString(), role: "assistant", content: getResponse(content) }]);
    } finally { setLoading(false); }
  }, []);
  return { messages, loading, sendMessage };
}
