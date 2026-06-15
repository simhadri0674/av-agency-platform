
import Link from "next/link";
import { Github, Linkedin, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react";

const COLS = {
  Services: [
    { label: "AI Agents", href: "/services/ai-agents" },
    { label: "RAG Systems", href: "/services/rag" },
    { label: "MCP Servers", href: "/services/mcp" },
    { label: "Knowledge Graphs", href: "/services/knowledge-graphs" },
    { label: "Backend Engineering", href: "/services/backend" },
    { label: "Cloud & DevOps", href: "/services/cloud" },
  ],
  Solutions: [
    { label: "Incident Automation", href: "/ai-solutions/enterprise" },
    { label: "AI Chatbots", href: "/ai-solutions/llm" },
    { label: "AI Search", href: "/ai-solutions/rag-pipelines" },
    { label: "Graph Analytics", href: "/ai-solutions/vector-db" },
    { label: "Predictive Analytics", href: "/ai-solutions/enterprise" },
  ],
  Company: [
    { label: "About Us", href: "/company" },
    { label: "Our Team", href: "/company#team" },
    { label: "Careers", href: "/careers" },
    { label: "Partners", href: "/company#partners" },
    { label: "Contact Us", href: "/contact" },
  ],
  Resources: [
    { label: "Blog", href: "/blog" },
    { label: "Documentation", href: "/docs" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "POCs", href: "/pocs" },
    { label: "Support Center", href: "/support" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-[#060610] border-t border-purple-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-violet-600 to-purple-700 rounded-xl flex items-center justify-center">
                <span className="text-white font-black text-sm">AV</span>
              </div>
              <span className="font-bold text-lg text-white">AV <span className="text-gradient">Agency</span></span>
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed mb-6">
              AI Automation & Engineering solutions that drive real impact. We build intelligent systems that help enterprises automate, analyze and grow with AI.
            </p>
            <div className="flex gap-3 mb-6">
              {[
                { Icon: Github, href: "#" }, { Icon: Linkedin, href: "#" },
                { Icon: Twitter, href: "#" }, { Icon: Youtube, href: "#" },
              ].map(({ Icon, href }, i) => (
                <a key={i} href={href} className="w-8 h-8 rounded-lg bg-purple-900/30 border border-purple-800/30 flex items-center justify-center text-gray-500 hover:text-purple-400 hover:border-purple-600/50 transition-all duration-200">
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
            <div className="space-y-2">
              {[
                { Icon: Mail, text: "hello@avagency.com" },
                { Icon: Phone, text: "+91 97054 00675" },
                { Icon: MapPin, text: "Hyderabad, India" },
              ].map(({ Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-xs text-gray-600">
                  <Icon className="h-3 w-3 text-purple-600" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(COLS).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-4">{section}</h4>
              <ul className="space-y-2.5">
                {links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-sm text-gray-600 hover:text-purple-400 transition-colors duration-150">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-purple-900/20 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-700">
          <p>© {new Date().getFullYear()} AV Agency. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-purple-400 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-purple-400 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
