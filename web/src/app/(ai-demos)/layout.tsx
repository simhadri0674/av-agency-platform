
import Link from "next/link";
import { ArrowLeft, Zap } from "lucide-react";
export default function AIDemosLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#060610]">
      <header className="border-b border-purple-900/20 bg-[#0A0A1B]/90 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm">
            <ArrowLeft className="h-4 w-4" /> Back to site
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gradient-to-br from-violet-600 to-purple-700 rounded-lg flex items-center justify-center"><Zap className="h-3 w-3 text-white" /></div>
            <span className="text-sm font-bold text-white">AV Agency <span className="text-gradient">Live Demos</span></span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-emerald-400 font-semibold">Live</span>
          </div>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
