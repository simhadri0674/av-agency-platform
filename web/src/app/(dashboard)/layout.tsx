
import Link from "next/link";
import { LayoutDashboard, Bot, Server, GitFork, Radio, BarChart3, Users, Settings, FolderOpen } from "lucide-react";
const NAV = [
  { href:"/dashboard", label:"Overview", Icon:LayoutDashboard },
  { href:"/dashboard/projects", label:"Projects", Icon:FolderOpen },
  { href:"/dashboard/ai-agents", label:"AI Agents", Icon:Bot },
  { href:"/dashboard/mcp-servers", label:"MCP Servers", Icon:Server },
  { href:"/dashboard/knowledge-graph", label:"Knowledge Graph", Icon:GitFork },
  { href:"/dashboard/rag-pipelines", label:"RAG Pipelines", Icon:Radio },
  { href:"/dashboard/analytics", label:"Analytics", Icon:BarChart3 },
  { href:"/dashboard/team", label:"Team", Icon:Users },
  { href:"/dashboard/settings", label:"Settings", Icon:Settings },
];
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#060610] flex">
      <aside className="w-60 bg-[#0A0A1B] border-r border-white/5 flex flex-col flex-shrink-0">
        <div className="p-5 border-b border-white/5">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-gradient-to-br from-violet-600 to-purple-700 rounded-lg flex items-center justify-center"><span className="text-white font-black text-xs">AV</span></div>
            <span className="font-bold text-white">AV <span className="text-gradient text-sm">Agency</span></span>
          </Link>
        </div>
        <nav className="flex-1 p-3 space-y-0.5">
          {NAV.map(item => (
            <Link key={item.href} href={item.href} className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium text-gray-500 hover:bg-purple-500/10 hover:text-purple-300 transition-all duration-150 group">
              <item.Icon className="h-4 w-4 group-hover:text-purple-400 transition-colors" />{item.label}
            </Link>
          ))}
        </nav>
        <div className="p-3 border-t border-white/5"><Link href="/" className="text-xs text-gray-600 hover:text-purple-400 px-3 py-1 block transition-colors">← Back to site</Link></div>
      </aside>
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}
