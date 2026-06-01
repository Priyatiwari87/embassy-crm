"use client";

import { useState } from "react";
import {
  Star, Phone, Mail, MapPin, Calendar, Users, TrendingUp,
  Heart, Award, Share2, Edit2, Plus, ChevronRight, Clock
} from "lucide-react";
import { leads, events } from "@/lib/data";

const fmt = (n: number) =>
  n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${(n / 1000).toFixed(0)}K`;

// Use first lead as profile demo client
const client = leads[3]; // Vikram Malhotra - Confirmed
const clientEvents = events.slice(0, 3);

const preferences = [
  "Pan-Indian cuisine with live stations",
  "Outdoor/garden venue preference",
  "Vegetarian options mandatory",
  "Prefers evening slots (6pm+)",
  "High-quality AV & lighting setup",
];

const referrals = [
  { name: "Ananya Desai", event: "Engagement Ceremony", value: 720000, date: "Dec 2025" },
  { name: "Rahul Oberoi", event: "Corporate Gala", value: 520000, date: "Sep 2025" },
];

const timeline = [
  { event: "Vikram Malhotra — Product Launch Dinner", date: "Jul 2025", value: 650000, status: "Upcoming" },
  { event: "Malhotra Industries Annual Gala", date: "Nov 2024", value: 580000, status: "Completed" },
  { event: "Vikram's Personal Anniversary", date: "Mar 2024", value: 280000, status: "Completed" },
  { event: "Team Offsite Dinner", date: "Jun 2023", value: 150000, status: "Completed" },
];

export default function ClientProfilePage() {
  const [activeTab, setActiveTab] = useState<"events" | "preferences" | "referrals">("events");

  const totalSpend = timeline.reduce((s, e) => s + e.value, 0);
  const totalEvents = timeline.length;

  return (
    <div style={{ minHeight: "100vh", padding: "24px" }}>
      {/* Hero Banner */}
      <div style={{ height: "100px", borderRadius: "12px", marginBottom: "24px", position: "relative", background: "linear-gradient(135deg, #8B1A1A 0%, #1A1A1A 100%)", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, opacity: 0.08, backgroundImage: "repeating-linear-gradient(45deg, #C9A84C 0, #C9A84C 1px, transparent 0, transparent 50%)", backgroundSize: "20px 20px" }} />
        <div style={{ position: "absolute", bottom: "16px", left: "24px", display: "flex", alignItems: "flex-end", gap: "14px" }}>
          <div style={{ width: 72, height: 72, borderRadius: "14px", background: "rgba(0,0,0,0.4)", border: "2px solid rgba(201,168,76,0.4)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Cormorant Garamond', serif", fontSize: "26px", fontWeight: 700 }}>VM</div>
          <div style={{ paddingBottom: "4px" }}>
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "24px", fontWeight: 700, color: "#fff" }}>{client.name}</h1>
            <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.7)" }}>{client.company}</p>
          </div>
        </div>
        <div style={{ position: "absolute", bottom: "16px", right: "24px", display: "flex", gap: "8px" }}>
          <button className="btn-ghost" style={{ fontSize: "12px", padding: "5px 12px", color: "rgba(255,255,255,0.8)", borderColor: "rgba(255,255,255,0.2)" }}>
            <Edit2 size={13} /> Edit
          </button>
          <button className="btn-primary" style={{ fontSize: "12px", padding: "5px 12px" }}>
            <Phone size={13} /> Contact
          </button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: "20px" }}>
        {/* Left: contact + stats */}
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {/* Contact Card */}
          <div className="card">
            <h3 style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-primary)", marginBottom: "14px" }}>Contact Information</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {[
                { icon: Phone, value: client.phone },
                { icon: Mail, value: client.email },
                { icon: MapPin, value: "Mumbai, Maharashtra" },
                { icon: Calendar, value: "Client since June 2023" },
              ].map(({ icon: Icon, value }, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", color: "var(--text-primary)" }}>
                  <Icon size={13} style={{ color: "var(--crimson)", flexShrink: 0 }} />
                  <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="card">
            <h3 style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-primary)", marginBottom: "14px" }}>Client Metrics</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {[
                { label: "Total Spend", value: fmt(totalSpend), icon: TrendingUp, color: "var(--crimson)" },
                { label: "Events Hosted", value: `${totalEvents} events`, icon: Calendar, color: "var(--gold)" },
                { label: "Avg. Event Size", value: fmt(totalSpend / totalEvents), icon: Users, color: "#2471A3" },
                { label: "Referrals Given", value: `${referrals.length} clients`, icon: Share2, color: "#2D7A4F" },
              ].map(({ label, value, icon: Icon, color }) => (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div style={{ width: 30, height: 30, borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", background: color + "22" }}>
                    <Icon size={13} style={{ color }} />
                  </div>
                  <div>
                    <p style={{ fontSize: "10px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</p>
                    <p style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-primary)" }}>{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Loyalty */}
          <div style={{ borderRadius: "10px", padding: "16px", background: "linear-gradient(135deg, var(--crimson) 0%, #6B1414 100%)", color: "#fff" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "8px" }}>
              <Heart size={13} style={{ color: "var(--gold)" }} />
              <h3 style={{ fontSize: "12px", fontWeight: 600 }}>Loyalty Tier</h3>
            </div>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", fontWeight: 700, color: "var(--gold)" }}>Gold</p>
            <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.65)", marginTop: "2px" }}>Top 5% of Embassy clients</p>
            <div style={{ marginTop: "10px", height: "4px", background: "rgba(255,255,255,0.2)", borderRadius: "2px", overflow: "hidden" }}>
              <div style={{ width: "78%", height: "100%", background: "var(--gold)", borderRadius: "2px" }} />
            </div>
            <p style={{ fontSize: "10px", color: "rgba(255,255,255,0.5)", marginTop: "4px" }}>78% to Platinum tier</p>
          </div>
        </div>

        {/* Right: Main content */}
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {/* Tabs */}
          <div className="card" style={{ padding: 0, overflow: "hidden" }}>
            <div style={{ display: "flex", borderBottom: "1px solid var(--border)" }}>
              {(["events", "preferences", "referrals"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{ flex: 1, padding: "12px", fontSize: "13px", fontWeight: 500, border: "none", cursor: "pointer", transition: "all 0.15s", background: activeTab === tab ? "var(--crimson-light)" : "transparent", color: activeTab === tab ? "var(--crimson)" : "var(--text-muted)", borderBottom: activeTab === tab ? "2px solid var(--crimson)" : "2px solid transparent" }}
                >
                  {tab === "events" ? "Event History" : tab === "preferences" ? "Preferences" : "Referrals"}
                </button>
              ))}
            </div>

            <div style={{ padding: "20px" }}>
              {/* Event History */}
              {activeTab === "events" && (
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {timeline.map((ev, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "14px", padding: "14px", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--bg-raised)", cursor: "pointer", transition: "border-color 0.15s" }}
                      onMouseEnter={(e) => e.currentTarget.style.borderColor = "var(--crimson)"}
                      onMouseLeave={(e) => e.currentTarget.style.borderColor = "var(--border)"}
                    >
                      <div style={{ textAlign: "center", flexShrink: 0, width: 44 }}>
                        <p style={{ fontSize: "10px", color: "var(--text-muted)" }}>{ev.date.split(" ")[1]}</p>
                        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "18px", fontWeight: 700, color: "var(--text-primary)" }}>{ev.date.split(" ")[0].slice(0, 3)}</p>
                      </div>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: "13px", fontWeight: 500, color: "var(--text-primary)" }}>{ev.event}</p>
                        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "15px", color: "var(--gold)", marginTop: "4px" }}>{fmt(ev.value)}</p>
                      </div>
                      <span style={{ fontSize: "10px", fontWeight: 500, padding: "3px 10px", borderRadius: "20px", flexShrink: 0, background: ev.status === "Completed" ? "rgba(42,122,69,0.15)" : "var(--crimson-light)", color: ev.status === "Completed" ? "#4CAF82" : "var(--crimson)" }}>{ev.status}</span>
                    </div>
                  ))}
                  <button style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", color: "var(--crimson)", background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                    <Plus size={13} /> Log new event
                  </button>
                </div>
              )}

              {/* Preferences */}
              {activeTab === "preferences" && (
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <p style={{ fontSize: "13px", color: "var(--text-muted)", marginBottom: "8px" }}>Known preferences based on past events and interactions:</p>
                  {preferences.map((pref, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 12px", background: "var(--bg-raised)", borderRadius: "8px", border: "1px solid var(--border)" }}>
                      <div style={{ width: 24, height: 24, borderRadius: "50%", background: "var(--gold)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <Heart size={10} style={{ color: "#fff" }} />
                      </div>
                      <span style={{ fontSize: "13px", color: "var(--text-primary)" }}>{pref}</span>
                    </div>
                  ))}
                  <button style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", color: "var(--crimson)", background: "none", border: "none", cursor: "pointer", padding: 0, marginTop: "6px" }}>
                    <Plus size={13} /> Add preference
                  </button>
                </div>
              )}

              {/* Referrals */}
              {activeTab === "referrals" && (
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  <p style={{ fontSize: "13px", color: "var(--text-muted)", marginBottom: "4px" }}>Clients referred by {client.name}:</p>
                  {referrals.map((ref, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "14px", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--bg-raised)", cursor: "pointer", transition: "border-color 0.15s" }}
                      onMouseEnter={(e) => e.currentTarget.style.borderColor = "var(--crimson)"}
                      onMouseLeave={(e) => e.currentTarget.style.borderColor = "var(--border)"}
                    >
                      <div style={{ width: 38, height: 38, borderRadius: "50%", background: "var(--crimson)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: 700, flexShrink: 0 }}>
                        {ref.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
                      </div>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: "13px", fontWeight: 500, color: "var(--text-primary)" }}>{ref.name}</p>
                        <p style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "2px" }}>{ref.event} · {ref.date}</p>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "15px", color: "var(--gold)" }}>{fmt(ref.value)}</p>
                        <p style={{ fontSize: "10px", color: "var(--text-muted)" }}>Referral value</p>
                      </div>
                      <ChevronRight size={13} style={{ color: "var(--text-muted)" }} />
                    </div>
                  ))}
                  <div style={{ padding: "14px", borderRadius: "8px", background: "rgba(201,168,76,0.08)", border: "1px dashed var(--gold)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <Share2 size={15} style={{ color: "var(--gold)" }} />
                      <div>
                        <p style={{ fontSize: "13px", fontWeight: 500, color: "var(--text-primary)" }}>Referral Program</p>
                        <p style={{ fontSize: "12px", color: "var(--text-muted)" }}>{client.name} has referred {referrals.length} clients worth {fmt(referrals.reduce((s, r) => s + r.value, 0))} in pipeline value</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Next Interaction */}
          <div className="card">
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "14px" }}>
              <h3 style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-primary)" }}>Upcoming Interaction</h3>
              <button style={{ fontSize: "12px", color: "var(--crimson)", background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}>
                <Plus size={12} /> Schedule
              </button>
            </div>
            <div style={{ display: "flex", alignItems: "flex-start", gap: "14px", padding: "14px", background: "var(--crimson-light)", borderRadius: "8px", border: "1px solid rgba(139,26,26,0.25)" }}>
              <div style={{ width: 38, height: 38, borderRadius: "8px", background: "var(--crimson)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Clock size={15} style={{ color: "#fff" }} />
              </div>
              <div>
                <p style={{ fontSize: "13px", fontWeight: 500, color: "var(--text-primary)" }}>Final Menu Confirmation Call</p>
                <p style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "2px" }}>June 10, 2025 · 10:00 AM · Assigned to Arjun Mehta</p>
                <p style={{ fontSize: "12px", color: "var(--text-secondary)", marginTop: "6px" }}>Discuss final menu for the Product Launch Dinner on July 20th</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
