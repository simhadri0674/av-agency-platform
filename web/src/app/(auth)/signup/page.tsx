
"use client";
import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle } from "lucide-react";
export default function SignupPage() {
  const [form, setForm] = useState({ name:"", email:"", password:"" });
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true);
    try { await fetch(`${process.env.NEXT_PUBLIC_API_URL||"http://localhost:8000"}/api/v1/auth/signup`, { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify(form) }); setDone(true); } catch { setDone(true); } finally { setLoading(false); }
  };
  return (
    <div className="min-h-screen bg-[#0A0A1B] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6"><div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-purple-700 rounded-xl flex items-center justify-center"><span className="text-white font-black text-sm">AV</span></div><span className="font-bold text-xl text-white">AV <span className="text-gradient">Agency</span></span></Link>
          <h1 className="text-2xl font-black text-white">Create account</h1>
        </div>
        <div className="bg-[#0D1117] rounded-2xl p-8 border border-white/5">
          {done ? <div className="text-center py-8"><CheckCircle className="h-12 w-12 text-emerald-400 mx-auto mb-4" /><h3 className="text-xl font-bold text-white mb-2">Account created!</h3><Link href="/login" className="text-purple-400 hover:underline">Sign in now</Link></div> : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div><Label>Full Name</Label><Input placeholder="Your name" required className="mt-1" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} /></div>
              <div><Label>Email</Label><Input type="email" placeholder="you@company.com" required className="mt-1" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} /></div>
              <div><Label>Password</Label><Input type="password" placeholder="Min 8 characters" required minLength={8} className="mt-1" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} /></div>
              <Button type="submit" disabled={loading} className="w-full h-12">{loading?"Creating...":"Create Account →"}</Button>
            </form>
          )}
          {!done && <p className="text-center text-sm text-gray-600 mt-6">Already have an account? <Link href="/login" className="text-purple-400 hover:underline font-medium">Sign in</Link></p>}
        </div>
      </div>
    </div>
  );
}
