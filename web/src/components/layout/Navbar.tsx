
"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Moon, Sun, ChevronDown, Zap } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const SERVICES_MENU = [
  { label: "AI Agents & Automation", href: "/services/ai-agents", icon: "🤖" },
  { label: "RAG & AI Search", href: "/services/rag", icon: "🔍" },
  { label: "MCP Servers", href: "/services/mcp", icon: "🔌" },
  { label: "Knowledge Graphs", href: "/services/knowledge-graphs", icon: "🕸️" },
  { label: "Backend Engineering", href: "/services/backend", icon: "⚡" },
  { label: "Cloud & DevOps", href: "/services/cloud", icon: "☁️" },
  { label: "Data & Integrations", href: "/services/data", icon: "🔗" },
  { label: "AI Consulting", href: "/services/consulting", icon: "💡" },
];

const AI_SOLUTIONS_MENU = [
  { label: "Large Language Models", href: "/ai-solutions/llm", icon: "🧠" },
  { label: "LangGraph Agents", href: "/ai-solutions/langgraph", icon: "🔄" },
  { label: "Vector Databases", href: "/ai-solutions/vector-db", icon: "💾" },
  { label: "RAG Pipelines", href: "/ai-solutions/rag-pipelines", icon: "📡" },
  { label: "MCP Integrations", href: "/ai-solutions/mcp", icon: "🔌" },
  { label: "Enterprise AI Workflows", href: "/ai-solutions/enterprise", icon: "🏢" },
];

const NAV = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", hasMenu: true, menu: SERVICES_MENU },
  { label: "AI Solutions", href: "/ai-solutions", hasMenu: true, menu: AI_SOLUTIONS_MENU },
  { label: "POCs", href: "/pocs" },
  { label: "Company", href: "/company", hasMenu: true, menu: [
    { label: "About Us", href: "/company", icon: "👥" },
    { label: "Our Team", href: "/company#team", icon: "🌟" },
    { label: "Careers", href: "/careers", icon: "💼" },
    { label: "Contact", href: "/contact", icon: "📬" },
  ]},
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "nav-blur border-b border-purple-900/30 shadow-lg shadow-purple-900/10" : "bg-transparent"
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-gradient-to-br from-violet-600 to-purple-700 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/30">
            <span className="text-white font-black text-sm">AV</span>
          </div>
          <span className="font-bold text-lg text-white">AV <span className="text-gradient">Agency</span></span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV.map((item) => (
            <div key={item.label} className="relative"
              onMouseEnter={() => item.hasMenu && setActiveMenu(item.label)}
              onMouseLeave={() => setActiveMenu(null)}>
              <Link href={item.href}
                className={cn(
                  "flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                  pathname === item.href ? "text-purple-400 bg-purple-500/10" : "text-gray-300 hover:text-white hover:bg-white/5"
                )}>
                {item.label}
                {item.hasMenu && <ChevronDown className="h-3.5 w-3.5 opacity-60" />}
              </Link>
              <AnimatePresence>
                {item.hasMenu && activeMenu === item.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full left-0 mt-1 w-64 rounded-2xl border border-purple-800/30 bg-[#0D0D20]/95 backdrop-blur-xl shadow-2xl shadow-purple-900/30 p-2"
                  >
                    {(item.menu || []).map((sub) => (
                      <Link key={sub.label} href={sub.href}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-300 hover:text-white hover:bg-purple-500/10 transition-all duration-150">
                        <span className="text-base">{sub.icon}</span>
                        {sub.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Right actions */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            className={cn(
              "p-2 rounded-lg transition-colors",
              mounted
                ? resolvedTheme === "dark"
                  ? "text-yellow-200 bg-white/10 hover:bg-white/15"
                  : "text-sky-200 bg-slate-900/20 hover:bg-slate-900/30"
                : "text-gray-400 hover:text-white hover:bg-white/5"
            )}
            aria-label="Toggle theme"
            aria-pressed={mounted && resolvedTheme === "dark"}>
            {mounted && resolvedTheme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <Button variant="ghost" size="sm" asChild className="text-gray-300 hover:text-white">
            <Link href="/login">Login</Link>
          </Button>
          <Button size="sm" asChild className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white border-0 shadow-lg shadow-purple-500/30">
            <Link href="/contact">Get Started →</Link>
          </Button>
        </div>

        {/* Mobile */}
        <button className="lg:hidden p-2 text-gray-400 hover:text-white" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#0A0A1B]/98 border-t border-purple-900/30 px-4 py-4 space-y-2">
            {NAV.map((item) => (
              <Link key={item.label} href={item.href}
                className="block px-3 py-2.5 text-gray-300 hover:text-white hover:bg-purple-500/10 rounded-xl text-sm font-medium transition-colors"
                onClick={() => setMobileOpen(false)}>
                {item.label}
              </Link>
            ))}
            <div className="pt-3 flex flex-col gap-2">
              <Button variant="outline" size="sm" asChild className="border-purple-700/50 text-gray-300"><Link href="/login">Login</Link></Button>
              <Button size="sm" asChild className="bg-gradient-to-r from-violet-600 to-purple-600 text-white border-0"><Link href="/contact">Get Started →</Link></Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
