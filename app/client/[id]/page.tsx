"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft, Phone, Mail, MapPin, Calendar, Star,
  Tag, ChevronRight, X, Save, Edit2, Plus, Heart,
  Users, DollarSign,
} from "lucide-react";
import { clients as allClients } from "@/lib/data";
import type { Client } from "@/lib/data";

const fmt = (n: number) =>
  n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${(n / 1000).toFixed(0)}K`;

const statusStyle: Record<string, { bg: string; text: string; border: string }> = {
  VIP:     { bg: "rgba(201,168,76,0.15)", text: "#C9A84C", border: "rgba(201,168,76,0.35)" },
  Regular: { bg: "rgba(26,90,139,0.15)",  text: "#5B9BD5", border: "rgba(26,90,139,0.35)" },
  New:     { bg: "rgba(42,122,69,0.15)",  text: "#4CAF82", border: "rgba(42,122,69,0.35)" },
};

const demoTimeline = [
  { id: 1, event: "Silver Anniversary Gala",  date: "Apr 14, 2025", guests: 180, value: 850000, type: "Anniversary" },
  { id: 2, event: "Corporate Dinner — Q4",    date: "Nov 28, 2024", guests: 95,  value: 420000, type: "Corporate" },
  { id: 3, event: "Daughter's Engagement",    date: "Aug 5, 2024",  guests: 220, value: 680000, type: "Social" },
];

const demoPreferences = [
  { label: "Cuisine",       value: "North Indian, Continental" },
  { label: "Music",         value: "Live Ghazals, Soft Jazz" },
  { label: "Flowers",       value: "White orchids, Roses" },
  { label: "Decor Style",   value: "Classic with modern accents" },
  { label: "Seating",       value: "Round tables, 8–10 pax" },
  { label: "Allergies",     value: "Shellfish (host)" },
];

const demoReferrals = [
  { name: "Kavita Mehra",    event: "Son's Wedding",  date: "Mar 2025", value: 920000 },
  { name: "Rajesh Oberoi",   event: "Corporate Gala", date: "Jan 2025", value: 480000 },
];

const lbl: React.CSSProperties = {
  display: "block", fontSize: "11px", fontWeight: 500,
  color: "var(--text-muted)", marginBottom: "6px",
  textTransform: "uppercase", letterSpacing: "0.08em",
};

const card: React.CSSProperties = {
  background: "var(--bg-surface)",
  border: "1px solid var(--border)",
  borderRadius: "12px",
  padding: "18px",
};

function EditClientModal({ client, onClose, onSave }: {
  client: Client; onClose: () => void; onSave: (c: Client) => void;
}) {
  const [form, setForm] = useState({
    name: client.name, company: client.company, phone: client.phone,
    email: client.email, city: client.city, status: client.status,
    preferredEventType: client.preferredEventType ?? "", notes: client.notes,
  });
  const set = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...client, ...form, status: form.status as Client["status"] });
    onClose();
  };

  return (
    <div className="emb-modal-overlay" onClick={onClose}>
      <div className="emb-modal" onClick={(e) => e.stopPropagation()}>
        <div className="emb-modal-header">
          <h2 className="emb-modal-title">Edit Client</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", padding: 4 }}><X size={18} /></button>
        </div>
        <form onSubmit={handleSave} style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: "14px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            <div><label style={lbl}>Name</label><input value={form.name} onChange={(e) => set("name", e.target.value)} className="emb-input" /></div>
            <div><label style={lbl}>Company</label><input value={form.company} onChange={(e) => set("company", e.target.value)} className="emb-input" /></div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            <div><label style={lbl}>Phone</label><input value={form.phone} onChange={(e) => set("phone", e.target.value)} className="emb-input" /></div>
            <div><label style={lbl}>Email</label><input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} className="emb-input" /></div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            <div><label style={lbl}>City</label><input value={form.city} onChange={(e) => set("city", e.target.value)} className="emb-input" /></div>
            <div><label style={lbl}>Status</label><select value={form.status} onChange={(e) => set("status", e.target.value)} className="emb-input">{["VIP","Regular","New"].map((s) => <option key={s} value={s}>{s}</option>)}</select></div>
          </div>
          <div><label style={lbl}>Preferred Event Type</label><input value={form.preferredEventType} onChange={(e) => set("preferredEventType", e.target.value)} className="emb-input" /></div>
          <div><label style={lbl}>Notes</label><textarea value={form.notes} onChange={(e) => set("notes", e.target.value)} rows={3} className="emb-input" style={{ resize: "none" }} /></div>
          <div style={{ display: "flex", gap: "10px" }}>
            <button type="button" onClick={onClose} className="btn-ghost" style={{ flex: 1, justifyContent: "center" }}>Cancel</button>
            <button type="submit" className="btn-primary" style={{ flex: 1, justifyContent: "center" }}><Save size={14} /> Save Changes</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function ClientDetailPage() {
  const params = useParams();
  const router = useRouter();
  const clientId = params?.id as string;

  const [client, setClient] = useState<Client>(allClients.find((c) => c.id === clientId) ?? allClients[0]);
  const [activeTab, setActiveTab] = useState<"history" | "prefs" | "referrals">("history");
  const [showEdit, setShowEdit] = useState(false);

  const cfg = statusStyle[client.status] ?? statusStyle.Regular;

  return (
    <div style={{ minHeight: "100vh", padding: "24px" }}>
      {showEdit && <EditClientModal client={client} onClose={() => setShowEdit(false)} onSave={(c) => setClient(c)} />}

      {/* Breadcrumb */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px", paddingBottom: "16px", borderBottom: "1px solid var(--border)" }}>
        <button onClick={() => router.push("/client")} style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", color: "var(--text-muted)", background: "none", border: "none", cursor: "pointer", padding: 0 }}>
          <ArrowLeft size={15} /> Clients
        </button>
        <ChevronRight size={13} style={{ color: "var(--text-muted)" }} />
        <span style={{ fontSize: "13px", color: "var(--text-primary)", fontWeight: 500 }}>{client.name}</span>
        <div style={{ marginLeft: "auto", display: "flex", gap: "8px" }}>
          <button onClick={() => setShowEdit(true)} className="btn-ghost" style={{ fontSize: "12px", padding: "5px 12px" }}><Edit2 size={13} /> Edit</button>
          <button className="btn-primary" style={{ fontSize: "12px", padding: "5px 12px" }}><Plus size={13} /> New Lead</button>
        </div>
      </div>

      {/* Hero Banner */}
      <div style={{ background: "linear-gradient(135deg, #1A0A0A 0%, #2D1010 40%, #1A1000 100%)", borderRadius: "14px", padding: "28px 24px", marginBottom: "20px", position: "relative", overflow: "hidden", border: "1px solid rgba(139,26,26,0.3)" }}>
        <div style={{ position: "absolute", inset: 0, opacity: 0.04, backgroundImage: "repeating-linear-gradient(45deg, var(--gold) 0, var(--gold) 1px, transparent 0, transparent 50%)", backgroundSize: "20px 20px" }} />
        <div style={{ position: "relative", display: "flex", alignItems: "center", gap: "20px" }}>
          <div style={{ width: 70, height: 70, borderRadius: "50%", background: "linear-gradient(135deg, var(--crimson), #5A0F0F)", border: "2px solid rgba(201,168,76,0.4)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Cormorant Garamond',serif", fontSize: "26px", fontWeight: 700, color: "#F0EDE8", flexShrink: 0 }}>
            {client.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
              <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "26px", fontWeight: 700, color: "#F0EDE8", lineHeight: 1 }}>{client.name}</h1>
              <span style={{ fontSize: "11px", fontWeight: 600, padding: "3px 10px", borderRadius: "20px", background: cfg.bg, color: cfg.text, border: `1px solid ${cfg.border}` }}>{client.status}</span>
            </div>
            <p style={{ fontSize: "13px", color: "rgba(240,237,232,0.6)", marginBottom: "12px" }}>{client.company} · {client.city}</p>
            <div style={{ display: "flex", gap: "24px" }}>
              {[
                { icon: DollarSign, value: fmt(client.totalSpend),     label: "Total Spend" },
                { icon: Calendar,   value: String(client.totalEvents), label: "Events" },
                { icon: Star,       value: client.preferredEventType ?? "—", label: "Prefers" },
              ].map(({ icon: Icon, value, label }) => (
                <div key={label}>
                  <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                    <Icon size={12} style={{ color: "var(--gold)" }} />
                    <span style={{ fontSize: "16px", fontWeight: 700, color: "#F0EDE8", fontFamily: "'Cormorant Garamond',serif" }}>{value}</span>
                  </div>
                  <p style={{ fontSize: "11px", color: "rgba(240,237,232,0.45)", marginTop: "1px" }}>{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: "20px", alignItems: "start" }}>

        {/* LEFT */}
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>

          {/* Contact */}
          <div style={card}>
            <p style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-primary)", marginBottom: "12px" }}>Contact Info</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "9px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", color: "var(--text-primary)" }}><Phone size={13} style={{ color: "var(--crimson)", flexShrink: 0 }} />{client.phone}</div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", color: "var(--text-primary)", overflow: "hidden" }}><Mail size={13} style={{ color: "var(--crimson)", flexShrink: 0 }} /><span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{client.email}</span></div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", color: "var(--text-primary)" }}><MapPin size={13} style={{ color: "var(--crimson)", flexShrink: 0 }} />{client.city}</div>
            </div>
            {client.tags && client.tags.length > 0 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "12px", paddingTop: "12px", borderTop: "1px solid var(--border)" }}>
                {client.tags.map((tag) => (
                  <span key={tag} style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "11px", padding: "3px 9px", borderRadius: "20px", background: "var(--bg-raised)", color: "var(--text-muted)", border: "1px solid var(--border)" }}><Tag size={9} /> {tag}</span>
                ))}
              </div>
            )}
          </div>

          {/* Key Facts */}
          <div style={card}>
            <p style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-primary)", marginBottom: "12px" }}>Key Facts</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {[
                { icon: DollarSign, label: "Total Spend",   value: fmt(client.totalSpend) },
                { icon: Calendar,   label: "Events Hosted", value: `${client.totalEvents} events` },
                { icon: Star,       label: "Last Event",    value: client.lastEventDate ? new Date(client.lastEventDate).toLocaleDateString("en-IN", { month: "short", year: "numeric" }) : "—" },
                { icon: Heart,      label: "Event Pref",    value: client.preferredEventType ?? "—" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <Icon size={13} style={{ color: "var(--gold)", flexShrink: 0 }} />
                  <span style={{ fontSize: "11px", color: "var(--text-muted)", width: "80px", flexShrink: 0 }}>{label}</span>
                  <span style={{ fontSize: "13px", color: "var(--text-primary)", fontWeight: 500 }}>{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div style={card}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
              <p style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-primary)" }}>Notes</p>
              <button onClick={() => setShowEdit(true)} style={{ fontSize: "12px", color: "var(--crimson)", background: "none", border: "none", cursor: "pointer" }}>Edit</button>
            </div>
            <p style={{ fontSize: "13px", color: "var(--text-secondary)", lineHeight: 1.7 }}>{client.notes || "No notes yet."}</p>
          </div>
        </div>

        {/* RIGHT */}
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div style={{ ...card, padding: 0, overflow: "hidden" }}>
            <div style={{ display: "flex", borderBottom: "1px solid var(--border)" }}>
              {(["history", "prefs", "referrals"] as const).map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab)} style={{ flex: 1, padding: "12px 8px", fontSize: "13px", fontWeight: 500, border: "none", cursor: "pointer", background: activeTab === tab ? "var(--crimson-light)" : "transparent", color: activeTab === tab ? "var(--crimson)" : "var(--text-muted)", borderBottom: activeTab === tab ? "2px solid var(--crimson)" : "2px solid transparent" }}>
                  {tab === "history" ? "Event History" : tab === "prefs" ? "Preferences" : "Referrals"}
                </button>
              ))}
            </div>
            <div style={{ padding: "20px" }}>
              {activeTab === "history" && (
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {demoTimeline.map((ev) => (
                    <div key={ev.id} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "14px", borderRadius: "10px", border: "1px solid var(--border)", background: "var(--bg-raised)" }}>
                      <div style={{ width: 42, height: 42, borderRadius: "10px", background: "var(--crimson-light)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <Calendar size={16} style={{ color: "var(--crimson)" }} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>{ev.event}</p>
                        <div style={{ display: "flex", gap: "14px", marginTop: "4px" }}>
                          <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>{ev.date}</span>
                          <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>{ev.guests} guests</span>
                          <span style={{ fontSize: "12px", color: "var(--gold)" }}>{fmt(ev.value)}</span>
                        </div>
                      </div>
                      <span style={{ fontSize: "11px", padding: "3px 9px", borderRadius: "20px", background: "var(--bg-surface)", color: "var(--text-muted)", border: "1px solid var(--border)" }}>{ev.type}</span>
                    </div>
                  ))}
                  <button style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", color: "var(--crimson)", background: "none", border: "none", cursor: "pointer", marginTop: "6px", padding: 0 }}><Plus size={13} /> Log new event</button>
                </div>
              )}
              {activeTab === "prefs" && (
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {demoPreferences.map((p) => (
                    <div key={p.label} style={{ display: "flex", gap: "14px", padding: "12px 14px", borderRadius: "8px", background: "var(--bg-raised)", border: "1px solid var(--border)" }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <Heart size={13} style={{ color: "var(--crimson)" }} />
                      </div>
                      <div>
                        <p style={{ fontSize: "11px", color: "var(--text-muted)", marginBottom: "2px", textTransform: "uppercase", letterSpacing: "0.06em" }}>{p.label}</p>
                        <p style={{ fontSize: "13px", color: "var(--text-primary)", fontWeight: 500 }}>{p.value}</p>
                      </div>
                    </div>
                  ))}
                  <button style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", color: "var(--crimson)", background: "none", border: "none", cursor: "pointer", marginTop: "6px", padding: 0 }}><Plus size={13} /> Add preference</button>
                </div>
              )}
              {activeTab === "referrals" && (
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {demoReferrals.map((ref) => (
                    <div key={ref.name} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "14px", borderRadius: "10px", border: "1px solid var(--border)", background: "var(--bg-raised)" }}>
                      <div style={{ width: 40, height: 40, borderRadius: "50%", background: "var(--bg-surface)", border: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontFamily: "'Cormorant Garamond',serif", fontSize: "15px", fontWeight: 700, color: "var(--gold)" }}>
                        {ref.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                      </div>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>{ref.name}</p>
                        <p style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "2px" }}>{ref.event} · {ref.date}</p>
                      </div>
                      <span style={{ fontSize: "13px", fontWeight: 600, color: "var(--gold)", fontFamily: "'Cormorant Garamond',serif" }}>{fmt(ref.value)}</span>
                    </div>
                  ))}
                  <div style={{ marginTop: "14px", padding: "14px", borderRadius: "10px", background: "var(--crimson-light)", border: "1px solid rgba(139,26,26,0.25)", display: "flex", alignItems: "center", gap: "10px" }}>
                    <Users size={16} style={{ color: "var(--crimson)", flexShrink: 0 }} />
                    <p style={{ fontSize: "13px", color: "var(--text-primary)" }}>Referred <strong style={{ color: "var(--gold)" }}>{demoReferrals.length} clients</strong> worth <strong style={{ color: "var(--gold)" }}>{fmt(demoReferrals.reduce((s, r) => s + r.value, 0))}</strong> in bookings</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
