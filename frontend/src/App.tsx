import React, { useEffect, useState } from 'react';
import { LayoutDashboard, Box, AlertTriangle, Wrench, CheckCircle2 } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

const DEPT_DATA = [
  { name: 'IT Infra', count: 12 },
  { name: 'Manufacturing', count: 8 },
  { name: 'Facilities', count: 5 },
];

export default function App() {
  const [kpis, setKpis] = useState({
    totalEquipment: 0,
    operational: 0,
    underRepair: 0,
    pendingTickets: 0,
  });

  useEffect(() => {
    const apiBase = import.meta.env.VITE_API_URL || '/api';
    fetch(`${apiBase}/dashboard/summary`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.kpis) setKpis(d.kpis);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
      <aside className="w-64 bg-[#0f172a] text-white p-5 space-y-4">
        <div className="font-bold text-lg">EquipTrack</div>
        <div className="text-xs text-slate-400">Render + GitHub Ready</div>
        <div className="flex items-center gap-2 bg-[#1e3a8a] px-3 py-2 rounded-lg text-sm">
          <LayoutDashboard className="w-4 h-4" />
          <span>Dashboard</span>
        </div>
      </aside>
      <main className="flex-1 p-8 space-y-6">
        <h1 className="text-2xl font-bold text-[#0f172a]">Organization Equipment Dashboard</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card title="Total Equipment" value={kpis.totalEquipment} icon={Box} />
          <Card title="Operational" value={kpis.operational} icon={CheckCircle2} />
          <Card title="Under Repair" value={kpis.underRepair} icon={Wrench} />
          <Card title="Pending Tickets" value={kpis.pendingTickets} icon={AlertTriangle} />
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <h2 className="text-sm font-semibold mb-4">Equipment by Department</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DEPT_DATA}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#1e3a8a" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </main>
    </div>
  );
}

function Card({ title, value, icon: Icon }: { title: string; value: number; icon: React.ElementType }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between">
      <div>
        <p className="text-xs text-slate-500">{title}</p>
        <p className="text-2xl font-bold text-[#0f172a] mt-1">{value}</p>
      </div>
      <Icon className="w-5 h-5 text-[#1e3a8a]" />
    </div>
  );
}
