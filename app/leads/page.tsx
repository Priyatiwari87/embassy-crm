"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Plus, Search, Phone, Mail, Users, Calendar, ChevronRight, X, Filter,
} from "lucide-react";
import { leads as seedLeads, Lead, LeadStatus, LeadPriority } from "@/lib/data";

const STAGES: (LeadStatus | "All")[] = ["All", "Enquiry", "Tasting", "Proposal", "Confirmed"];

const stageConfig: Record<LeadStatus, { bg: string; text: string; dot: string }> = {
  Enquiry:   { bg: "rgba(26,90,139,0.15)",  text: "#5B9BD5", dot: "#2D7DD2" },
  Tasting:   { bg: "rgba(201,168,76,0.15)", text: "#C9A84C", dot: "#C9A84C" },
  Proposal:  { bg: "rgba(91,45,168,0.15)",  text: "#9B72CF", dot: "#7B52AF" },
  Confirmed: { bg: "rgba(42,122,69,0.15)",  text: "#4CAF82", dot: "#4CAF82" },
};

const priorityColor: Record<string, string> = {
  High: "#8B1A1A", Medium: "#C9A84C", Low: "#6B6B6B",
};

const fmt = (n: number) =>
  n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${(n / 1000).toFixed(0)}K`;

const EMPTY_FORM = {
  name: "", company: "", event: "", guests: "", value: "",
  status: "Enquiry" as LeadStatus, priority: "Medium" as LeadPriority,
  phone: "", email: "", notes: "",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "11px",
  fontWeight: 500,
  color: "var(--text-muted)",
  marginBottom: "6px",
  textTransform: "uppercase",
  letterSpacing: "0.08em",
};

function AddLeadModal({ onClose, onAdd }: { onClose: () => void; onAdd: (lead: Lead) => void }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const set = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Required";
    if (!form.company.trim()) e.company = "Required";
    if (!form.event.trim()) e.event = "Required";
    if (!form.guests || isNaN(Number(form.guests))) e.guests = "Enter a number";
    if (!form.value || isNaN(Number(form.value))) e.value = "Enter a number";
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    const newLead: Lead = {
      id: `lead-${Date.now()}`,
      name: form.name.trim(),
      client: form.name.trim(),
      company: form.company.trim(),
      event: form.event.trim(),
      guests: Number(form.guests),
      value: Number(form.value),
      budget: fmt(Number(form.value)),
      status: form.status,
      stage: form.status,
      priority: form.priority,
      assigneeInitials: form.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase(),
      assignee: form.name.trim(),
      phone: form.phone || "-",
      email: form.email || "-",
      tags: [],
      date: new Date().toISOString().split("T")[0],
      lastContact: new Date().toISOString().split("T")[0],
      notes: form.notes || "",
    };
    onAdd(newLead);
    onClose();
  };

  return (
    <div className="emb-modal-overlay" onClick={onClose}>
      <div className="emb-modal" onClick={(e) => e.stopPropagation()}>
        <div className="emb-modal-header">
          <h2 className="emb-modal-title">New Lead</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", padding: 4 }}>
            <X size={18} />
          </button>
        </div>
        <form onSubmit={handleSubmit} style={{ padding: "20px 24px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
            <div>
              <label style={labelStyle}>Client Name *</label>
              <input value={form.name} onChange={(e) => set("name", e.target.value)} className="emb-input" placeholder="Arjun Kapoor" style={errors.name ? { borderColor: "#E05555" } : {}} />
              {errors.name && <p style={{ fontSize: "11px", color: "#E05555", marginTop: "4px" }}>{errors.name}</p>}
            </div>
            <div>
              <label style={labelStyle}>Company *</label>
              <input value={form.company} onChange={(e) => set("company", e.target.value)} className="emb-input" placeholder="Company name" style={errors.company ? { borderColor: "#E05555" } : {}} />
              {errors.company && <p style={{ fontSize: "11px", color: "#E05555", marginTop: "4px" }}>{errors.company}</p>}
            </div>
          </div>
          <div style={{ marginBottom: "16px" }}>
            <label style={labelStyle}>Event Type *</label>
            <input value={form.event} onChange={(e) => set("event", e.target.value)} className="emb-input" placeholder="Wedding Reception, Corporate Gala…" style={errors.event ? { borderColor: "#E05555" } : {}} />
            {errors.event && <p style={{ fontSize: "11px", color: "#E05555", marginTop: "4px" }}>{errors.event}</p>}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
            <div>
              <label style={labelStyle}>Guests *</label>
              <input type="number" value={form.guests} onChange={(e) => set("guests", e.target.value)} className="emb-input" placeholder="150" style={errors.guests ? { borderColor: "#E05555" } : {}} />
              {errors.guests && <p style={{ fontSize: "11px", color: "#E05555", marginTop: "4px" }}>{errors.guests}</p>}
            </div>
            <div>
              <label style={labelStyle}>Value (₹) *</label>
              <input type="number" value={form.value} onChange={(e) => set("value", e.target.value)} className="emb-input" placeholder="500000" style={errors.value ? { borderColor: "#E05555" } : {}} />
              {errors.value && <p style={{ fontSize: "11px", color: "#E05555", marginTop: "4px" }}>{errors.value}</p>}
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
            <div>
              <label style={labelStyle}>Stage</label>
              <select value={form.status} onChange={(e) => set("status", e.target.value)} className="emb-input">
                {(["Enquiry", "Tasting", "Proposal", "Confirmed"] as LeadStatus[]).map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Priority</label>
              <select value={form.priority} onChange={(e) => set("priority", e.target.value)} className="emb-input">
                {(["High", "Medium", "Low"] as LeadPriority[]).map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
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
          <div style={{ marginBottom: "20px" }}>
            <label style={labelStyle}>Notes</label>
            <textarea value={form.notes} onChange={(e) => set("notes", e.target.value)} rows={2} className="emb-input" placeholder="Any special requirements…" style={{ resize: "none", height: "auto" }} />
          </div>
          <div style={{ display: "flex", gap: "12px" }}>
            <button type="button" onClick={onClose} className="btn-ghost" style={{ flex: 1, justifyContent: "center" }}>Cancel</button>
            <button type="submit" className="btn-primary" style={{ flex: 1, justifyContent: "center" }}>Add Lead</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function LeadsPage() {
  const router = useRouter();
  const [leads, setLeads] = useState<Lead[]>(seedLeads);
  const [filter, setFilter] = useState<LeadStatus | "All">("All");
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);

  const filtered = leads
    .filter((l) => filter === "All" || l.status === filter)
    .filter(
      (l) =>
        !search ||
        l.name.toLowerCase().includes(search.toLowerCase()) ||
        l.company.toLowerCase().includes(search.toLowerCase()) ||
        l.event.toLowerCase().includes(search.toLowerCase())
    );

  const handleAdd = (lead: Lead) => setLeads((p) => [lead, ...p]);

  const totalValue = leads.reduce((s, l) => s + l.value, 0);
  const confirmedCount = leads.filter((l) => l.status === "Confirmed").length;

  return (
    <div style={{ padding: "24px", minHeight: "100vh" }}>
      {showAdd && (
        <AddLeadModal onClose={() => setShowAdd(false)} onAdd={handleAdd} />
      )}

      {/* Header */}
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px", marginBottom: "24px" }}>
        <div>
          <p style={{ color: "var(--text-muted)", fontSize: "13px", marginTop: "4px" }}>
            {leads.length} leads · Pipeline value {fmt(totalValue)} · {confirmedCount} confirmed
          </p>
        </div>
        <button onClick={() => setShowAdd(true)} className="btn-primary">
          <Plus size={15} /> New Lead
        </button>
      </div>

      {/* Filters + Search */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginBottom: "24px" }}>
        <div style={{ display: "flex", gap: "4px", background: "var(--bg-raised)", border: "1px solid var(--border)", borderRadius: "8px", padding: "4px" }}>
          {STAGES.map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              style={{
                padding: "5px 12px",
                fontSize: "12px",
                fontWeight: 500,
                borderRadius: "6px",
                border: "none",
                cursor: "pointer",
                background: filter === s ? "var(--crimson)" : "transparent",
                color: filter === s ? "#fff" : "var(--text-muted)",
                transition: "all 0.15s",
                whiteSpace: "nowrap",
              }}
            >
              {s}
              {s !== "All" && (
                <span style={{ marginLeft: "4px", opacity: 0.7 }}>
                  ({leads.filter((l) => l.status === s).length})
                </span>
              )}
            </button>
          ))}
        </div>
        <div style={{ position: "relative", minWidth: "200px" }}>
          <Search size={14} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)", pointerEvents: "none" }} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search leads…"
            className="emb-input"
            style={{ paddingLeft: "32px", paddingRight: search ? "32px" : "12px" }}
          />
          {search && (
            <button onClick={() => setSearch("")} style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}>
              <X size={13} />
            </button>
          )}
        </div>
      </div>

      {/* Lead Cards */}
      {filtered.length === 0 ? (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "80px 0", color: "var(--text-muted)" }}>
          <div style={{ width: 56, height: 56, borderRadius: "50%", border: "2px dashed var(--border)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "12px" }}>
            <Filter size={22} />
          </div>
          <p style={{ fontSize: "14px", fontWeight: 500 }}>No leads found</p>
          <p style={{ fontSize: "12px", marginTop: "4px" }}>Try adjusting your filter or search</p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "16px" }}>
          {filtered.map((lead) => {
            const cfg = stageConfig[lead.status];
            return (
              <div
                key={lead.id}
                onClick={() => router.push(`/leads/${lead.id}`)}
                style={{
                  background: "var(--bg-surface)",
                  border: "1px solid var(--border)",
                  borderRadius: "12px",
                  padding: "18px",
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--crimson)"; e.currentTarget.style.transform = "translateY(-1px)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = "none"; }}
              >
                {/* Top row */}
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "8px", marginBottom: "12px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <div style={{ width: 38, height: 38, borderRadius: "50%", background: "var(--crimson)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: 700, flexShrink: 0 }}>
                      {lead.assigneeInitials}
                    </div>
                    <div>
                      <p style={{ fontSize: "14px", fontWeight: 500, color: "var(--text-primary)", lineHeight: 1.3 }}>{lead.name}</p>
                      <p style={{ fontSize: "12px", color: "var(--text-muted)" }}>{lead.company}</p>
                    </div>
                  </div>
                  <ChevronRight size={16} style={{ color: "var(--text-muted)", marginTop: "4px", flexShrink: 0 }} />
                </div>

                {/* Badges */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "10px" }}>
                  <span style={{ fontSize: "10px", fontWeight: 500, padding: "2px 9px", borderRadius: "20px", background: cfg.bg, color: cfg.text, display: "inline-flex", alignItems: "center", gap: "4px" }}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: cfg.dot, flexShrink: 0 }} />
                    {lead.status}
                  </span>
                  <span style={{ fontSize: "10px", fontWeight: 500, padding: "2px 9px", borderRadius: "20px", background: priorityColor[lead.priority] + "22", color: priorityColor[lead.priority] }}>
                    {lead.priority}
                  </span>
                </div>

                {/* Event */}
                <p style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "10px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{lead.event}</p>

                {/* Meta */}
                <div style={{ display: "flex", alignItems: "center", gap: "16px", fontSize: "11px", color: "var(--text-muted)", marginBottom: "12px" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "4px" }}><Users size={11} /> {lead.guests} pax</span>
                  <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                    <Calendar size={11} />
                    {new Date(lead.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  </span>
                </div>

                {/* Footer */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "12px", borderTop: "1px solid var(--border)" }}>
                  <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "16px", color: "var(--crimson)" }}>{fmt(lead.value)}</span>
                  <div style={{ display: "flex", gap: "8px", color: "var(--text-muted)" }}>
                    <Phone size={12} />
                    <Mail size={12} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
