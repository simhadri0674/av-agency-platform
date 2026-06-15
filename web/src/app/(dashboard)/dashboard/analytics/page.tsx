
export default function AnalyticsPage() {
  const metrics = [
    { label:"Monthly Revenue", value:"$47,500", change:"+22%", period:"vs last month" },
    { label:"Leads This Month", value:"18", change:"+8", period:"vs last month" },
    { label:"Avg Project Value", value:"$23,750", change:"+15%", period:"vs last quarter" },
    { label:"Client Retention", value:"94%", change:"+2%", period:"vs last year" },
  ];
  return (
    <div className="p-8">
      <h1 className="text-2xl font-black text-white mb-6">Analytics</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {metrics.map(m => (
          <div key={m.label} className="p-5 rounded-2xl bg-[#0D1117] border border-white/5">
            <p className="text-xs text-gray-500 mb-2">{m.label}</p>
            <p className="text-2xl font-black text-white mb-1">{m.value}</p>
            <p className="text-xs text-emerald-400">{m.change} <span className="text-gray-600">{m.period}</span></p>
          </div>
        ))}
      </div>
      <div className="p-8 rounded-2xl bg-[#0D1117] border border-white/5 text-center text-gray-600">
        <p className="text-sm">📊 Full analytics dashboard — connect your data source to enable charts</p>
        <p className="text-xs mt-2">Powered by Recharts + TanStack Query</p>
      </div>
    </div>
  );
}
