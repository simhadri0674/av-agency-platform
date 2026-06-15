import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import { QueryProvider } from "@/components/shared/QueryProvider";
import { Toaster } from "@/components/ui/toaster";
import { ChatWidget } from "@/components/ai/ChatWidget";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: "AV Agency — AI-First Engineering Agency", template: "%s | AV Agency" },
  description: "We design and build AI agents, automation pipelines, RAG systems, and enterprise-grade backend solutions that help businesses innovate and scale.",
  keywords: ["AI agency", "LLM", "RAG", "AI agents", "LangGraph", "FastAPI", "Neo4j", "MCP servers", "automation"],
  openGraph: { type: "website", siteName: "AV Agency", images: [{ url: "/og.png", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", site: "@avagency" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <QueryProvider>
            {children}
            <ChatWidget />
            <Toaster />
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
