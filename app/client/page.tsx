"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Search, X, Phone, Mail, Award, ChevronRight, Save } from "lucide-react";
import { clients as seedClients, Client } from "@/lib/data";

const fmt = (n: number) =>
  n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${(n / 1000).toFixed(0)}K`;

const statusStyle: Record<Client["status"], { bg: string; text: string }> = {
  VIP:     { bg: "rgba(201,168,76,0.15)", text: "#C9A84C" },
  Regular: { bg: "rgba(26,90,139,0.15)",  text: "#5B9BD5" },
  New:     { bg: "rgba(42,122,69,0.15)",  text: "#4CAF82" },
};

const EMPTY_FORM = {
  name: "", company: "", phone: "", email: "",
  city: "", preferredEventType: "Wedding", notes: "",
};

const labelStyle: React.CSSProperties = {
  display: "block", fontSize: "11px", fontWeight: 500, color: "var(--text-muted)", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.08em",
};

function AddClientModal({ onClose, onAdd }: { onClose: () => void; onAdd: (c: Client) => void }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState("");

  const set = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) { setError("Name is required"); return; }
    if (!form.company.trim()) { setError("Company is required"); return; }

    const initials = form.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
    onAdd({
      id: `client-${Date.now()}`,
      name: form.name.trim(),
      company: form.company.trim(),
      phone: form.phone || "-",
      email: form.email || "-",
      city: form.city || "-",
      totalSpend: 0,
      totalEvents: 0,
      status: "New",
      avatar: initials,
      tags: [],
      notes: form.notes,
      lastEventDate: new Date().toISOString().split("T")[0],
      preferredEventType: form.preferredEventType,
    });
    onClose();
  };

  return (
    <div className="emb-modal-overlay" onClick={onClose}>
      <div className="emb-modal" onClick={(e) => e.stopPropagation()}>
        <div className="emb-modal-header">
          <h2 className="emb-modal-title">Add New Client</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", padding: 4 }}>
            <X size={18} />
          </button>
        </div>
        <form onSubmit={handleSubmit} style={{ padding: "20px 24px" }}>
          {error && <p style={{ fontSize: "13px", color: "#E05555", background: "rgba(224,85,85,0.1)", padding: "8px 12px", borderRadius: "6px", marginBottom: "14px" }}>{error}</p>}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
            <div>
              <label style={labelStyle}>Full Name *</label>
              <input value={form.name} onChange={(e) => set("name", e.target.value)} className="emb-input" placeholder="Arjun Kapoor" />
            </div>
            <div>
              <label style={labelStyle}>Company *</label>
              <input value={form.company} onChange={(e) => set("company", e.target.value)} className="emb-input" placeholder="Company / Family name" />
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
            <div>
              <label style={labelStyle}>Phone</label>
              <input value={form.phone} onChange={(e) => set("phone", e.target.value)} className="emb-input" placeholder="+91 98765 00000" />
            </div>
            <div>
              <label style={labelStyle}>Email</label>
              <input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} className="emb-input" placeholder="client@example.com" />
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
            <div>
              <label style={labelStyle}>City</label>
              <input value={form.city} onChange={(e) => set("city", e.target.value)} className="emb-input" placeholder="Mumbai" />
            </div>
            <div>
              <label style={labelStyle}>Preferred Event</label>
              <select value={form.preferredEventType} onChange={(e) => set("preferredEventType", e.target.value)} className="emb-input">
                {["Wedding", "Corporate", "Private"].map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <div style={{ marginBottom: "20px" }}>
            <label style={labelStyle}>Notes</label>
            <textarea value={form.notes} onChange={(e) => set("notes", e.target.value)} rows={2} className="emb-input" placeholder="Any preferences or special notes…" style={{ resize: "none" }} />
          </div>
          <div style={{ display: "flex", gap: "12px" }}>
            <button type="button" onClick={onClose} className="btn-ghost" style={{ flex: 1, justifyContent: "center" }}>Cancel</button>
            <button type="submit" className="btn-primary" style={{ flex: 1, justifyContent: "center" }}>
              <Save size={14} /> Add Client
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function ClientsPage() {
  const router = useRouter();
  const [clients, setClients] = useState<Client[]>(seedClients);
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);

  const filtered = clients.filter(
    (c) =>
      !search ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.company.toLowerCase().includes(search.toLowerCase()) ||
      c.city.toLowerCase().includes(search.toLowerCase())
  );

  const totalRevenue = clients.reduce((s, c) => s + c.totalSpend, 0);
  const vipCount = clients.filter((c) => c.status === "VIP").length;

  return (
    <div style={{ padding: "24px", minHeight: "100vh" }}>
      {showAdd && (
        <AddClientModal
          onClose={() => setShowAdd(false)}
          onAdd={(c) => setClients((p) => [c, ...p])}
        />
      )}

      {/* Header */}
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px", marginBottom: "24px" }}>
        <div>
          <p style={{ color: "var(--text-muted)", fontSize: "13px", marginTop: "4px" }}>
            {clients.length} clients · {fmt(totalRevenue)} total revenue · {vipCount} VIP
          </p>
        </div>
        <button onClick={() => setShowAdd(true)} className="btn-primary">
          <Plus size={15} /> Add Client
        </button>
      </div>

      {/* Search */}
      <div style={{ position: "relative", marginBottom: "24px", maxWidth: "280px" }}>
        <Search size={14} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)", pointerEvents: "none" }} />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search clients…"
          className="emb-input"
          style={{ paddingLeft: "32px", paddingRight: search ? "32px" : "12px" }}
        />
        {search && (
          <button onClick={() => setSearch("")} style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}>
            <X size={13} />
          </button>
        )}
      </div>

      {/* Client Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "16px" }}>
        {filtered.map((client) => {
          const st = statusStyle[client.status];
          return (
            <div
              key={client.id}
              onClick={() => router.push(`/client/${client.id}`)}
              style={{
                background: "var(--bg-surface)", border: "1px solid var(--border)", borderRadius: "12px", padding: "18px", cursor: "pointer", transition: "all 0.15s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--crimson)"; e.currentTarget.style.transform = "translateY(-1px)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = "none"; }}
            >
              <div style={{ display: "flex", alignItems: "flex-start", gap: "12px", marginBottom: "14px" }}>
                <div style={{ width: 44, height: 44, borderRadius: "10px", background: "var(--crimson)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Cormorant Garamond', serif", fontSize: "17px", fontWeight: 700, flexShrink: 0 }}>
                  {client.avatar}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <h3 style={{ fontSize: "14px", fontWeight: 500, color: "var(--text-primary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{client.name}</h3>
                    {client.status === "VIP" && <Award size={12} style={{ color: "var(--gold)", flexShrink: 0 }} />}
                  </div>
                  <p style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "2px" }}>{client.company}</p>
                  <p style={{ fontSize: "12px", color: "var(--text-muted)" }}>{client.city}</p>
                </div>
                <ChevronRight size={15} style={{ color: "var(--text-muted)", marginTop: "4px", flexShrink: 0 }} />
              </div>

              {/* Tags */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "14px" }}>
                <span style={{ fontSize: "10px", fontWeight: 500, padding: "2px 9px", borderRadius: "20px", background: st.bg, color: st.text }}>{client.status}</span>
                {client.tags.slice(0, 2).map((tag) => (
                  <span key={tag} style={{ fontSize: "10px", padding: "2px 9px", borderRadius: "20px", background: "var(--bg-raised)", color: "var(--text-muted)", border: "1px solid var(--border)" }}>{tag}</span>
                ))}
              </div>

              {/* Stats */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "14px" }}>
                <div style={{ background: "var(--bg-raised)", borderRadius: "8px", padding: "10px 12px" }}>
                  <p style={{ fontSize: "10px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em" }}>Total Spend</p>
                  <p style={{ fontSize: "14px", fontFamily: "'Cormorant Garamond', serif", color: "var(--crimson)", marginTop: "2px" }}>{fmt(client.totalSpend)}</p>
                </div>
                <div style={{ background: "var(--bg-raised)", borderRadius: "8px", padding: "10px 12px" }}>
                  <p style={{ fontSize: "10px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em" }}>Events</p>
                  <p style={{ fontSize: "14px", fontFamily: "'Cormorant Garamond', serif", color: "var(--text-primary)", marginTop: "2px" }}>{client.totalEvents}</p>
                </div>
              </div>

              {/* Contact */}
              <div style={{ display: "flex", gap: "12px", paddingTop: "12px", borderTop: "1px solid var(--border)", fontSize: "11px", color: "var(--text-muted)" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "4px" }}><Phone size={11} /> {client.phone}</span>
                <span style={{ display: "flex", alignItems: "center", gap: "4px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}><Mail size={11} /> {client.email}</span>
              </div>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div style={{ gridColumn: "1/-1", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "80px 0", color: "var(--text-muted)" }}>
            <div style={{ width: 56, height: 56, borderRadius: "50%", border: "2px dashed var(--border)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "12px" }}>
              <Search size={22} />
            </div>
            <p style={{ fontSize: "14px", fontWeight: 500 }}>No clients found</p>
          </div>
        )}
      </div>
    </div>
  );
}
