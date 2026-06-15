
export default function LeadsPage() {
  const leads = [
    { name:"Rajesh Kumar", email:"rajesh@fintech.com", company:"FinTech Co", service:"AI Agents", status:"qualified", date:"2024-07-18", budget:"$15k-30k" },
    { name:"Sarah Mitchell", email:"sarah@itsvc.com", company:"IT Services", service:"RAG System", status:"contacted", date:"2024-07-16", budget:"$30k+" },
    { name:"Arjun Sharma", email:"arjun@healthsaas.io", company:"HealthSaaS", service:"FastAPI", status:"new", date:"2024-07-14", budget:"$5k-15k" },
    { name:"Priya Nair", email:"priya@enterprise.com", company:"Enterprise Corp", service:"MCP Servers", status:"proposal_sent", date:"2024-07-10", budget:"$30k+" },
  ];
  const STATUS: Record<string,string> = { new:"bg-blue-500/10 text-blue-300 border-blue-500/20", contacted:"bg-amber-500/10 text-amber-300 border-amber-500/20", qualified:"bg-purple-500/10 text-purple-300 border-purple-500/20", proposal_sent:"bg-cyan-500/10 text-cyan-300 border-cyan-500/20", closed_won:"bg-emerald-500/10 text-emerald-300 border-emerald-500/20" };
  return (
    <div className="p-8">
      <h1 className="text-2xl font-black text-white mb-6">Leads CRM</h1>
      <div className="bg-[#0D1117] rounded-2xl border border-white/5 overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-white/5 text-left text-xs text-gray-500 uppercase tracking-wide"><th className="px-5 py-3">Contact</th><th className="px-5 py-3">Company</th><th className="px-5 py-3">Service</th><th className="px-5 py-3">Budget</th><th className="px-5 py-3">Status</th><th className="px-5 py-3">Date</th></tr></thead>
          <tbody className="divide-y divide-white/5">
            {leads.map(l=>(
              <tr key={l.email} className="hover:bg-white/2 transition-colors">
                <td className="px-5 py-4"><p className="font-semibold text-white text-sm">{l.name}</p><p className="text-xs text-gray-500">{l.email}</p></td>
                <td className="px-5 py-4 text-gray-400 text-sm">{l.company}</td>
                <td className="px-5 py-4 text-gray-400 text-sm">{l.service}</td>
                <td className="px-5 py-4 text-gray-400 text-sm">{l.budget}</td>
                <td className="px-5 py-4"><span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${STATUS[l.status]||"bg-gray-500/10 text-gray-400"}`}>{l.status.replace("_"," ")}</span></td>
                <td className="px-5 py-4 text-gray-500 text-xs">{l.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
