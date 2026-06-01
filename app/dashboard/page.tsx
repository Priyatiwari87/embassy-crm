"use client";

import Link from "next/link";
import { TrendingUp, TrendingDown, Users, CalendarDays, Target } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { revenueData, leads, leadSources } from "@/lib/data";

const metrics = [
  {
    label: "Total Revenue",
    value: "₹78L",
    delta: "+18%",
    trend: "up",
    accent: "var(--crimson)",
  },
  {
    label: "Active Leads",
    value: "19",
    delta: "+6 this week",
    trend: "up",
    accent: "var(--gold)",
  },
  {
    label: "Events This Month",
    value: "18",
    delta: "3 pending confirm",
    trend: "neutral",
    accent: "#2D7DD2",
  },
  {
    label: "Conversion Rate",
    value: "42%",
    delta: "-2% vs last month",
    trend: "down",
    accent: "#4CAF82",
  },
];

const PIE_COLORS = ["#8B1A1A", "#C9A84C", "#2D7DD2", "#4CAF82"];

const upcomingEvents = [
  { title: "Sharma Family Wedding", date: "21 Jun", type: "Wedding" },
  { title: "Innotech Corporate Gala", date: "04 Jul", type: "Corporate" },
  { title: "Navratri Private Dinner", date: "12 Jul", type: "Private" },
];

const typeColors: Record<string, string> = {
  Wedding: "#8B1A1A",
  Corporate: "#2D7DD2",
  Private: "#C9A84C",
};

const statusColors: Record<string, { bg: string; color: string }> = {
  Confirmed: { bg: "rgba(42,122,69,0.15)", color: "#4CAF82" },
  Proposal: { bg: "rgba(91,45,168,0.15)", color: "#9B72CF" },
  Tasting: { bg: "rgba(201,168,76,0.15)", color: "#C9A84C" },
  Enquiry: { bg: "rgba(26,90,139,0.15)", color: "#5B9BD5" },
};

export default function DashboardPage() {
  return (
    <div style={{ padding: "24px", minHeight: "100vh" }}>
      {/* Metrics row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "16px",
          marginBottom: "24px",
        }}
      >
        {metrics.map((m) => (
          <div key={m.label} className="metric-card">
            <div
              className="metric-top-border"
              style={{ background: m.accent }}
            />
            <div className="metric-label">{m.label}</div>
            <div className="metric-value">{m.value}</div>
            <div
              className={`metric-delta ${
                m.trend === "up"
                  ? "delta-up"
                  : m.trend === "down"
                  ? "delta-down"
                  : "delta-neutral"
              }`}
            >
              {m.trend === "up" && <TrendingUp size={13} />}
              {m.trend === "down" && <TrendingDown size={13} />}
              {m.delta}
            </div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "16px",
          marginBottom: "24px",
        }}
      >
        {/* Revenue Trend */}
        <div className="card">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "16px",
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "18px",
                  fontWeight: 600,
                  color: "var(--text-primary)",
                }}
              >
                Revenue Trend
              </div>
              <div
                style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "2px" }}
              >
                Monthly revenue vs. target
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={revenueData}>
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: "var(--text-muted)" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis hide />
              <Tooltip
                contentStyle={{
                  background: "var(--bg-raised)",
                  border: "1px solid var(--border)",
                  borderRadius: "8px",
                  fontSize: "12px",
                  color: "var(--text-primary)",
                }}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                formatter={((v: number) => `₹${(v / 100000).toFixed(1)}L`) as any}
              />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="var(--crimson)"
                strokeWidth={2}
                dot={false}
                name="Revenue"
              />
              <Line
                type="monotone"
                dataKey="target"
                stroke="var(--gold)"
                strokeWidth={1.5}
                strokeDasharray="4 4"
                dot={false}
                name="Target"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Lead Sources */}
        <div className="card">
          <div
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "18px",
              fontWeight: 600,
              color: "var(--text-primary)",
              marginBottom: "4px",
            }}
          >
            Lead Sources
          </div>
          <div
            style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "14px" }}
          >
            Distribution this quarter
          </div>
          <ResponsiveContainer width="100%" height={140}>
            <PieChart>
              <Pie
                data={leadSources}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={65}
                dataKey="value"
                paddingAngle={3}
              >
                {leadSources.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "var(--bg-raised)",
                  border: "1px solid var(--border)",
                  borderRadius: "8px",
                  fontSize: "12px",
                  color: "var(--text-primary)",
                }}
                formatter={((v: number) => [`${v}%`, ""]) as any}
              />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {leadSources.map((s, i) => (
              <div
                key={s.name}
                style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "11px" }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: PIE_COLORS[i % PIE_COLORS.length],
                    flexShrink: 0,
                  }}
                />
                <span style={{ color: "var(--text-muted)" }}>
                  {s.name} {s.value}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "16px",
        }}
      >
        {/* Recent Leads */}
        <div className="card">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "14px",
            }}
          >
            <div
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "18px",
                fontWeight: 600,
                color: "var(--text-primary)",
              }}
            >
              Recent Leads
            </div>
            <Link
              href="/leads"
              style={{ fontSize: "12px", color: "var(--crimson)", textDecoration: "none" }}
            >
              View all →
            </Link>
          </div>
          <div className="table-wrap">
            <table className="emb-table">
              <thead>
                <tr>
                  <th>Client</th>
                  <th>Event</th>
                  <th>Value</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {leads.slice(0, 4).map((l) => {
                  const sc = statusColors[l.status] ?? {
                    bg: "transparent",
                    color: "var(--text-muted)",
                  };
                  return (
                    <tr key={l.id}>
                      <td style={{ color: "var(--text-primary)" }}>
                        <Link
                          href={`/leads/${l.id}`}
                          style={{ color: "inherit", textDecoration: "none" }}
                        >
                          {l.client}
                        </Link>
                      </td>
                      <td>{l.event}</td>
                      <td className="td-value">
                        ₹{(l.value / 100000).toFixed(1)}L
                      </td>
                      <td>
                        <span
                          style={{
                            background: sc.bg,
                            color: sc.color,
                            fontSize: "11px",
                            padding: "3px 8px",
                            borderRadius: "20px",
                            fontWeight: 500,
                          }}
                        >
                          {l.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="card">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "14px",
            }}
          >
            <div
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "18px",
                fontWeight: 600,
                color: "var(--text-primary)",
              }}
            >
              Upcoming Events
            </div>
            <Link
              href="/calendar"
              style={{ fontSize: "12px", color: "var(--crimson)", textDecoration: "none" }}
            >
              Calendar →
            </Link>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {upcomingEvents.map((ev) => (
              <div
                key={ev.title}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "10px",
                  borderRadius: "8px",
                  background: "var(--bg-raised)",
                  border: "1px solid var(--border)",
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    background: typeColors[ev.type] ?? "var(--bg-raised)",
                    borderRadius: "8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#fff",
                    textAlign: "center",
                    lineHeight: 1.2,
                  }}
                >
                  {ev.date.split(" ")[0]}
                  <br />
                  <span style={{ fontSize: "10px", opacity: 0.8 }}>
                    {ev.date.split(" ")[1]}
                  </span>
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontSize: "13px",
                      fontWeight: 500,
                      color: "var(--text-primary)",
                    }}
                  >
                    {ev.title}
                  </div>
                  <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "2px" }}>
                    {ev.type}
                  </div>
                </div>
                <CalendarDays size={15} style={{ color: "var(--text-muted)" }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

