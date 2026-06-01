"use client";

import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { TrendingUp, TrendingDown, Award, Target } from "lucide-react";
import { revenueData, leadSourceData, funnelData, teamData } from "@/lib/data";

const fmt = (n: number) =>
  n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${(n / 1000).toFixed(0)}K`;

const kpis = [
  { label: "Total Revenue (YTD)", value: "₹1.24Cr", change: "+22%", up: true, icon: TrendingUp, accent: "var(--crimson)" },
  { label: "Avg. Event Value", value: "₹5.8L", change: "+8%", up: true, icon: Award, accent: "var(--gold)" },
  { label: "Leads Generated", value: "240", change: "+14%", up: true, icon: Target, accent: "#2D7DD2" },
  { label: "Churn Rate", value: "12%", change: "+3%", up: false, icon: TrendingDown, accent: "#E05555" },
];

const tooltipStyle = {
  background: "var(--bg-raised)",
  border: "1px solid var(--border)",
  borderRadius: "8px",
  fontSize: "12px",
  color: "var(--text-primary)",
};

export default function AnalyticsPage() {
  const totalRevenue = revenueData.reduce((s, d) => s + d.revenue, 0);
  const totalTarget = revenueData.reduce((s, d) => s + d.target, 0);
  const achievement = Math.round((totalRevenue / totalTarget) * 100);

  return (
    <div style={{ padding: "24px", minHeight: "100vh", display: "flex", flexDirection: "column", gap: "20px" }}>
      {/* Header */}
      <div>
        <p style={{ color: "var(--text-muted)", fontSize: "13px", marginTop: "4px" }}>Business intelligence — FY 2025</p>
      </div>

      {/* KPI Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="metric-card">
              <div className="metric-top-border" style={{ background: kpi.accent }} />
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
                <p className="metric-label" style={{ marginBottom: 0 }}>{kpi.label}</p>
                <Icon size={15} style={{ color: kpi.up ? "#4CAF82" : "#E05555", flexShrink: 0 }} />
              </div>
              <p className="metric-value">{kpi.value}</p>
              <p className={`metric-delta ${kpi.up ? "delta-up" : "delta-down"}`} style={{ marginTop: "8px" }}>
                {kpi.change} vs last year
              </p>
            </div>
          );
        })}
      </div>

      {/* Revenue vs Target */}
      <div className="card">
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "8px" }}>
          <div>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "18px", fontWeight: 600, color: "var(--text-primary)" }}>Revenue vs Target</h2>
            <p style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "2px" }}>Monthly performance against annual targets</p>
          </div>
          <div style={{ textAlign: "right" }}>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "24px", fontWeight: 700, color: "var(--crimson)" }}>{achievement}%</p>
            <p style={{ fontSize: "11px", color: "var(--text-muted)" }}>Annual target achieved</p>
          </div>
        </div>
        <div style={{ height: "6px", background: "var(--bg-raised)", borderRadius: "4px", marginBottom: "20px", overflow: "hidden" }}>
          <div style={{ height: "100%", borderRadius: "4px", width: `${Math.min(achievement, 100)}%`, background: "linear-gradient(90deg, var(--crimson), var(--gold))" }} />
        </div>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={revenueData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "var(--text-muted)" }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "var(--text-muted)" }} tickFormatter={(v) => `₹${v / 100000}L`} />
            <Tooltip formatter={(value) => fmt(Number(value ?? 0))} contentStyle={tooltipStyle} />
            <Legend wrapperStyle={{ fontSize: "12px", color: "var(--text-muted)" }} />
            <Bar dataKey="revenue" fill="var(--crimson)" radius={[4, 4, 0, 0]} name="Revenue" />
            <Bar dataKey="target" fill="var(--gold)" radius={[4, 4, 0, 0]} name="Target" opacity={0.65} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Middle Row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        {/* Lead Sources Pie */}
        <div className="card">
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "18px", fontWeight: 600, color: "var(--text-primary)", marginBottom: "4px" }}>Lead Sources</h2>
          <p style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "16px" }}>Where your leads are coming from</p>
          <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
            <ResponsiveContainer width={180} height={180}>
              <PieChart>
                <Pie data={leadSourceData} cx="50%" cy="50%" innerRadius={45} outerRadius={80} dataKey="value">
                  {leadSourceData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${Number(value ?? 0)}%`} contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
              {leadSourceData.map((src) => (
                <div key={src.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ width: 10, height: 10, borderRadius: "50%", background: src.color, flexShrink: 0 }} />
                    <span style={{ fontSize: "13px", color: "var(--text-secondary)" }}>{src.name}</span>
                  </div>
                  <span style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-primary)" }}>{src.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Conversion Funnel */}
        <div className="card">
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "18px", fontWeight: 600, color: "var(--text-primary)", marginBottom: "4px" }}>Conversion Funnel</h2>
          <p style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "16px" }}>Lead journey through the sales pipeline</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {funnelData.map((item, i) => {
              const pct = Math.round((item.count / funnelData[0].count) * 100);
              const convRate = i > 0 ? Math.round((item.count / funnelData[i - 1].count) * 100) : 100;
              return (
                <div key={item.stage}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "4px" }}>
                    <span style={{ fontSize: "13px", fontWeight: 500, color: "var(--text-secondary)" }}>{item.stage}</span>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      {i > 0 && <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>↓ {convRate}% from prev</span>}
                      <span style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-primary)" }}>{item.count}</span>
                    </div>
                  </div>
                  <div style={{ height: "28px", background: "var(--bg-raised)", borderRadius: "6px", overflow: "hidden" }}>
                    <div style={{ height: "100%", borderRadius: "6px", width: `${pct}%`, background: item.color, minWidth: "50px", display: "flex", alignItems: "center", paddingLeft: "10px" }}>
                      <span style={{ fontSize: "11px", color: "#fff", fontWeight: 600 }}>{pct}%</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: "16px", paddingTop: "16px", borderTop: "1px solid var(--border)", display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
            <span style={{ color: "var(--text-muted)" }}>Overall conversion</span>
            <span style={{ fontWeight: 700, color: "var(--crimson)" }}>
              {Math.round((funnelData[3].count / funnelData[0].count) * 100)}%
            </span>
          </div>
        </div>
      </div>

      {/* Team Performance */}
      <div className="card">
        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "18px", fontWeight: 600, color: "var(--text-primary)", marginBottom: "4px" }}>Team Performance</h2>
        <p style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "16px" }}>Individual sales executive metrics</p>
        <div className="table-wrap">
          <table className="emb-table">
            <thead>
              <tr>
                <th>Executive</th>
                <th style={{ textAlign: "right" }}>Leads</th>
                <th style={{ textAlign: "right" }}>Converted</th>
                <th style={{ textAlign: "right" }}>Rate</th>
                <th style={{ textAlign: "right" }}>Revenue</th>
                <th>Performance</th>
              </tr>
            </thead>
            <tbody>
              {teamData.map((member, i) => {
                const rate = Math.round((member.converted / member.leads) * 100);
                const barPct = Math.round((member.revenue / teamData[0].revenue) * 100);
                return (
                  <tr key={member.name}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        {i === 0 && <span style={{ color: "var(--gold)" }}>🏆</span>}
                        <div style={{ width: 30, height: 30, borderRadius: "50%", background: i === 0 ? "var(--gold)" : "var(--crimson)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: 700, flexShrink: 0 }}>
                          {member.avatar}
                        </div>
                        <span style={{ fontSize: "13px", fontWeight: 500, color: "var(--text-primary)" }}>{member.name}</span>
                      </div>
                    </td>
                    <td style={{ textAlign: "right" }}>{member.leads}</td>
                    <td style={{ textAlign: "right" }}>{member.converted}</td>
                    <td style={{ textAlign: "right" }}>
                      <span style={{
                        fontSize: "11px", fontWeight: 600, padding: "2px 8px", borderRadius: "20px",
                        background: rate >= 50 ? "rgba(42,122,69,0.15)" : rate >= 40 ? "rgba(201,168,76,0.15)" : "rgba(139,26,26,0.15)",
                        color: rate >= 50 ? "#4CAF82" : rate >= 40 ? "#C9A84C" : "#E05555",
                      }}>
                        {rate}%
                      </span>
                    </td>
                    <td style={{ textAlign: "right", fontFamily: "'Cormorant Garamond', serif", fontSize: "15px", color: "var(--gold)" }}>{fmt(member.revenue)}</td>
                    <td style={{ width: "120px" }}>
                      <div style={{ height: "6px", background: "var(--bg-raised)", borderRadius: "4px", overflow: "hidden" }}>
                        <div style={{ height: "100%", borderRadius: "4px", width: `${barPct}%`, background: i === 0 ? "var(--gold)" : "var(--crimson)" }} />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Events trend */}
      <div className="card">
        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "18px", fontWeight: 600, color: "var(--text-primary)", marginBottom: "4px" }}>Events Trend</h2>
        <p style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "16px" }}>Number of events catered per month</p>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={revenueData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "var(--text-muted)" }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "var(--text-muted)" }} />
            <Tooltip contentStyle={tooltipStyle} />
            <Line type="monotone" dataKey="events" stroke="var(--gold)" strokeWidth={2.5} dot={{ r: 4, fill: "var(--gold)" }} name="Events" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
