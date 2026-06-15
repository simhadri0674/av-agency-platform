
"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true); setError("");
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/v1/auth/login`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form), credentials: "include" });
      if (res.ok) router.push("/dashboard"); else setError("Invalid email or password.");
    } catch { setError("Cannot connect to server."); } finally { setLoading(false); }
  };
  return (
    <div className="min-h-screen bg-[#0A0A1B] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-purple-700 rounded-xl flex items-center justify-center"><span className="text-white font-black text-sm">AV</span></div>
            <span className="font-bold text-xl text-white">AV <span className="text-gradient">Agency</span></span>
          </Link>
          <h1 className="text-2xl font-black text-white">Welcome back</h1>
          <p className="text-gray-500 mt-1 text-sm">Sign in to your account</p>
        </div>
        <div className="bg-[#0D1117] rounded-2xl p-8 border border-white/5">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div><Label>Email</Label><Input type="email" placeholder="you@company.com" required className="mt-1" value={form.email} onChange={e => setForm({...form,email:e.target.value})} /></div>
            <div><Label>Password</Label><Input type="password" placeholder="••••••••" required className="mt-1" value={form.password} onChange={e => setForm({...form,password:e.target.value})} /></div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <Button type="submit" disabled={loading} className="w-full h-12">{loading ? "Signing in..." : "Sign in →"}</Button>
          </form>
          <p className="text-center text-sm text-gray-600 mt-6">No account? <Link href="/signup" className="text-purple-400 hover:underline font-medium">Sign up</Link></p>
        </div>
      </div>
    </div>
  );
}
