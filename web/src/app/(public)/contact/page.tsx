
"use client";
import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, Clock, CheckCircle, Phone, MapPin } from "lucide-react";
export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", service: "", budget: "", message: "" });
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/v1/leads/`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      if (res.ok) setSent(true);
    } catch { setSent(true); } finally { setLoading(false); }
  };
  return (
    <div className="min-h-screen bg-[#0A0A1B]">
      <Navbar />
      <main>
        <section className="pt-32 pb-20 bg-gradient-to-b from-[#0D0D2B] to-[#0A0A1B]">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-16">
              <p className="text-xs font-semibold uppercase tracking-widest text-purple-400 mb-4">Get In Touch</p>
              <h1 className="text-4xl md:text-6xl font-black text-white mb-4">Let&apos;s Build Something <span className="text-gradient">Intelligent Together</span></h1>
              <p className="text-xl text-gray-500">We typically reply in under 2 hours.</p>
            </div>
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">Why partner with us?</h2>
                  <div className="space-y-4">
                    {["Production-grade AI systems, not just demos","Clear timelines, no surprises","You own the source code upon full payment","Post-delivery AI Ops support available"].map(i => (
                      <div key={i} className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-purple-400 flex-shrink-0" /><span className="text-gray-400 text-sm">{i}</span></div>
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  {[{Icon:Mail,label:"Email",val:"hello@avagency.com"},{Icon:Phone,label:"Phone",val:"+91 98765 43210"},{Icon:Clock,label:"Response time",val:"Usually under 2 hours"},{Icon:MapPin,label:"Location",val:"Bangalore, India"}].map(c => (
                    <div key={c.label} className="flex items-center gap-4 p-4 rounded-xl bg-[#0D1117] border border-white/5">
                      <div className="w-10 h-10 bg-purple-500/10 border border-purple-500/20 rounded-xl flex items-center justify-center">
                        <c.Icon className="h-5 w-5 text-purple-400" />
                      </div>
                      <div><p className="text-xs text-gray-600 uppercase tracking-wide">{c.label}</p><p className="font-semibold text-gray-200 text-sm">{c.val}</p></div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-[#0D1117] rounded-2xl p-8 border border-white/5">
                {sent ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="h-8 w-8 text-emerald-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Message Received!</h3>
                    <p className="text-gray-500">We&apos;ll get back to you within 2 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <h3 className="text-xl font-bold text-white mb-6">Send us a message</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div><Label>Full Name *</Label><Input placeholder="Your name" required className="mt-1" value={form.name} onChange={e => setForm({...form,name:e.target.value})} /></div>
                      <div><Label>Email *</Label><Input type="email" placeholder="you@company.com" required className="mt-1" value={form.email} onChange={e => setForm({...form,email:e.target.value})} /></div>
                    </div>
                    <div><Label>Company</Label><Input placeholder="Company name" className="mt-1" value={form.company} onChange={e => setForm({...form,company:e.target.value})} /></div>
                    <div><Label>Service Interest</Label>
                      <select className="mt-1 w-full h-11 px-4 rounded-xl border border-white/10 bg-[#111827] text-gray-200 text-sm focus:outline-none focus:border-purple-500" value={form.service} onChange={e => setForm({...form,service:e.target.value})}>
                        <option value="">Select service...</option>
                        {["AI Agents & Automation","RAG & AI Search","MCP Servers","Knowledge Graphs","Backend Engineering","Cloud & DevOps","AI Consulting"].map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div><Label>Budget Range</Label>
                      <select className="mt-1 w-full h-11 px-4 rounded-xl border border-white/10 bg-[#111827] text-gray-200 text-sm focus:outline-none focus:border-purple-500" value={form.budget} onChange={e => setForm({...form,budget:e.target.value})}>
                        <option value="">Select budget...</option>
                        {["Under $5,000","$5,000 – $15,000","$15,000 – $30,000","$30,000 – $80,000","$80,000+"].map(b => <option key={b} value={b}>{b}</option>)}
                      </select>
                    </div>
                    <div><Label>Message *</Label><textarea rows={4} placeholder="Describe your project..." required className="mt-1 w-full px-4 py-3 rounded-xl border border-white/10 bg-[#111827] text-gray-200 text-sm focus:outline-none focus:border-purple-500 resize-none" value={form.message} onChange={e => setForm({...form,message:e.target.value})} /></div>
                    <Button type="submit" disabled={loading} className="w-full h-12">{loading ? "Sending..." : "Send Message →"}</Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
