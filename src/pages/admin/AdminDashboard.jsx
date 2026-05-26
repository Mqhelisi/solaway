import React, { useEffect, useState } from "react";
import { Admin } from "../../api/client";
import { money } from "../../utils/format";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const COLORS = ["#F26B1F", "#A1A1AA", "#16A34A", "#DC2626"];

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  useEffect(() => {
    Admin.stats().then(setStats).catch(() => {});
  }, []);

  if (!stats) return <div className="p-10 text-grey-500">Loading…</div>;

  const pieData = Object.entries(stats.by_status).map(([name, value]) => ({ name, value }));

  return (
    <div className="p-8 lg:p-10">
      <header className="mb-8">
        <div className="text-xs uppercase tracking-[0.18em] text-brand-orange">Overview</div>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight">Dashboard</h1>
      </header>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Kpi label="Total quotes" value={stats.total_quotes} />
        <Kpi label="Total pipeline" value={money(stats.total_value_usd)} />
        <Kpi label="Won" value={money(stats.won_value_usd)} />
        <Kpi label="Avg quote" value={money(stats.avg_quote_usd)} />
      </div>

      <div className="grid lg:grid-cols-[1fr_1.5fr] gap-5">
        <div className="bg-white rounded-2xl border border-grey-200 p-6">
          <h2 className="text-sm font-bold mb-4">Quotes by status</h2>
          <div className="h-64">
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={pieData}
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4 text-xs">
            {pieData.map((d, i) => (
              <div key={d.name} className="flex items-center gap-2">
                <span className="inline-block w-2.5 h-2.5 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
                <span className="text-grey-500 capitalize">{d.name}:</span>
                <span className="font-semibold tabular-nums">{d.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-grey-200 p-6">
          <h2 className="text-sm font-bold mb-3">Pipeline overview</h2>
          <p className="text-sm text-grey-600">
            You have <strong className="text-brand-black">{stats.by_status.pending}</strong> pending quotes
            worth <strong className="text-brand-black">{money(stats.total_value_usd - stats.won_value_usd)}</strong> in
            potential revenue. Conversion rate so far: <strong className="text-brand-black">{Math.round(stats.conversion_rate * 100)}%</strong>.
          </p>
          <div className="mt-6 pt-6 border-t border-grey-100">
            <div className="text-xs uppercase tracking-[0.18em] text-grey-500 mb-2">Next steps</div>
            <ul className="text-sm text-grey-700 space-y-1.5">
              <li>→ Review pending quotes</li>
              <li>→ Update catalog pricing if needed</li>
              <li>→ Check outbox/ for unsent emails (dev mode)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function Kpi({ label, value }) {
  return (
    <div className="bg-white rounded-2xl border border-grey-200 p-5">
      <div className="text-xs uppercase tracking-[0.18em] text-grey-500">{label}</div>
      <div className="mt-1.5 text-2xl font-extrabold tabular-nums tracking-tight">{value}</div>
    </div>
  );
}
