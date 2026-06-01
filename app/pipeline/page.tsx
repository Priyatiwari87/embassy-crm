"use client";

import { useState, useRef } from "react";
import { Plus, MoreHorizontal, Calendar, Users, X, Save } from "lucide-react";
import { leads as initialLeads, Lead, LeadStatus, LeadPriority } from "@/lib/data";

const STAGES: LeadStatus[] = ["Enquiry", "Tasting", "Proposal", "Confirmed"];

const stageConfig: Record<LeadStatus, { bg: string; text: string; dot: string; header: string }> = {
  Enquiry:   { bg: "rgba(26,90,139,0.15)",  text: "#5B9BD5", dot: "#2D7DD2", header: "rgba(26,90,139,0.12)" },
  Tasting:   { bg: "rgba(201,168,76,0.15)", text: "#C9A84C", dot: "#C9A84C", header: "rgba(201,168,76,0.12)" },
  Proposal:  { bg: "rgba(91,45,168,0.15)",  text: "#9B72CF", dot: "#7B52AF", header: "rgba(91,45,168,0.12)" },
  Confirmed: { bg: "rgba(42,122,69,0.15)",  text: "#4CAF82", dot: "#4CAF82", header: "rgba(42,122,69,0.12)" },
};

const priorityColor: Record<string, string> = {
  High:   "#8B1A1A",
  Medium: "#C9A84C",
  Low:    "#6B6B6B",
};

const fmt = (n: number) =>
  n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${(n / 1000).toFixed(0)}K`;

const EMPTY_FORM = {
  name: "", company: "", event: "", guests: "", value: "",
  status: "Enquiry" as LeadStatus, priority: "Medium" as LeadPriority,
  phone: "", email: "", notes: "",
};

const fieldStyle = {
  marginBottom: "16px",
};
const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "11px",
  fontWeight: 500,
  color: "var(--text-muted)",
  marginBottom: "6px",
  textTransform: "uppercase" as const,
  letterSpacing: "0.08em",
};

function AddLeadModal({
  onClose,
  onAdd,
  defaultStage,
}: {
  onClose: () => void;
  onAdd: (lead: Lead) => void;
  defaultStage?: LeadStatus;
}) {
  const [form, setForm] = useState({ ...EMPTY_FORM, status: defaultStage ?? "Enquiry" });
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
          <h2 className="emb-modal-title">New Lead{defaultStage ? ` — ${defaultStage}` : ""}</h2>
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
          <div style={fieldStyle}>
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
                {STAGES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Priority</label>
              <select value={form.priority} onChange={(e) => set("priority", e.target.value)} className="emb-input">
                {(["High", "Medium", "Low"] as LeadPriority[]).map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "20px" }}>
            <div>
              <label style={labelStyle}>Phone</label>
              <input value={form.phone} onChange={(e) => set("phone", e.target.value)} className="emb-input" placeholder="+91 98765 00000" />
            </div>
            <div>
              <label style={labelStyle}>Email</label>
              <input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} className="emb-input" placeholder="client@example.com" />
            </div>
          </div>
          <div style={{ display: "flex", gap: "12px" }}>
            <button type="button" onClick={onClose} className="btn-ghost" style={{ flex: 1, justifyContent: "center" }}>Cancel</button>
            <button type="submit" className="btn-primary" style={{ flex: 1, justifyContent: "center" }}>
              <Save size={14} /> Add Lead
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function LeadCard({ lead, onDragStart }: { lead: Lead; onDragStart: (e: React.DragEvent, id: string) => void }) {
  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, lead.id)}
      style={{
        background: "var(--bg-surface)",
        border: "1px solid var(--border)",
        borderRadius: "10px",
        padding: "12px",
        marginBottom: "8px",
        cursor: "grab",
        transition: "all 0.15s",
        userSelect: "none",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--crimson)")}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, marginBottom: 8 }}>
        <div>
          <p style={{ fontSize: "13px", fontWeight: 500, color: "var(--text-primary)", lineHeight: 1.3 }}>{lead.name}</p>
          <p style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: 2 }}>{lead.company}</p>
        </div>
        <button style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", padding: 2, flexShrink: 0 }}>
          <MoreHorizontal size={14} />
        </button>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "8px" }}>
        <span style={{ fontSize: "10px", fontWeight: 500, padding: "2px 8px", borderRadius: "20px", background: stageConfig[lead.status].bg, color: stageConfig[lead.status].text }}>
          {lead.event}
        </span>
        {lead.tags.slice(0, 1).map((tag) => (
          <span key={tag} style={{ fontSize: "10px", padding: "2px 8px", borderRadius: "20px", background: "var(--bg-raised)", color: "var(--text-muted)" }}>
            {tag}
          </span>
        ))}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "11px", color: "var(--text-muted)", marginBottom: "8px" }}>
        <span style={{ display: "flex", alignItems: "center", gap: "4px" }}><Users size={11} /> {lead.guests}</span>
        <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
          <Calendar size={11} /> {new Date(lead.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
        </span>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "8px", borderTop: "1px solid var(--border)" }}>
        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "15px", color: "var(--crimson)" }}>{fmt(lead.value)}</span>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ fontSize: "10px", fontWeight: 500, padding: "2px 6px", borderRadius: "4px", background: priorityColor[lead.priority] + "22", color: priorityColor[lead.priority] }}>
            {lead.priority}
          </span>
          <div style={{ width: 22, height: 22, borderRadius: "50%", background: "var(--crimson)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "9px", fontWeight: 700 }}>
            {lead.assigneeInitials}
          </div>
        </div>
      </div>
    </div>
  );
}

function StageColumn({
  stage,
  leads,
  onDragStart,
  onDragOver,
  onDrop,
  onAddCard,
}: {
  stage: LeadStatus;
  leads: Lead[];
  onDragStart: (e: React.DragEvent, id: string) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, stage: LeadStatus) => void;
  onAddCard: (stage: LeadStatus) => void;
}) {
  const cfg = stageConfig[stage];
  const total = leads.reduce((s, l) => s + l.value, 0);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        borderRadius: "12px",
        minHeight: "500px",
        width: "280px",
        flexShrink: 0,
        border: "1px solid var(--border)",
        overflow: "hidden",
      }}
      onDragOver={onDragOver}
      onDrop={(e) => onDrop(e, stage)}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 14px", background: cfg.header, borderBottom: "1px solid var(--border)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: cfg.dot, flexShrink: 0 }} />
          <span style={{ fontSize: "13px", fontWeight: 600, color: cfg.text }}>{stage}</span>
          <span style={{ fontSize: "10px", fontWeight: 700, padding: "1px 7px", borderRadius: "20px", background: cfg.dot, color: "#fff" }}>
            {leads.length}
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ fontSize: "12px", fontWeight: 500, color: cfg.text }}>{fmt(total)}</span>
          <button
            onClick={() => onAddCard(stage)}
            style={{ width: 22, height: 22, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: "none", border: "none", cursor: "pointer", color: cfg.text }}
          >
            <Plus size={13} />
          </button>
        </div>
      </div>

      <div style={{ flex: 1, padding: "10px", overflowY: "auto", background: "var(--bg-raised)" }}>
        {leads.map((lead) => (
          <LeadCard key={lead.id} lead={lead} onDragStart={onDragStart} />
        ))}
        {leads.length === 0 && (
          <div
            onClick={() => onAddCard(stage)}
            style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "120px", color: "var(--text-muted)", fontSize: "12px", cursor: "pointer", borderRadius: "8px", border: "2px dashed var(--border)", gap: "8px" }}
          >
            <Plus size={16} />
            Drop here or click to add
          </div>
        )}
      </div>
    </div>
  );
}

export default function PipelinePage() {
  const [allLeads, setAllLeads] = useState<Lead[]>(initialLeads);
  const [filter, setFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [modalStage, setModalStage] = useState<LeadStatus | undefined>();
  const dragId = useRef<string | null>(null);

  const handleDragStart = (e: React.DragEvent, id: string) => {
    dragId.current = id;
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (e: React.DragEvent, stage: LeadStatus) => {
    e.preventDefault();
    if (!dragId.current) return;
    setAllLeads((prev) =>
      prev.map((l) => (l.id === dragId.current ? { ...l, status: stage, stage } : l))
    );
    dragId.current = null;
  };

  const handleAddCard = (stage: LeadStatus) => {
    setModalStage(stage);
    setShowModal(true);
  };

  const handleAddLead = (lead: Lead) => {
    setAllLeads((prev) => [lead, ...prev]);
  };

  const filtered = filter === "All" ? allLeads : allLeads.filter((l) => l.priority === filter);
  const leadsBy = (stage: LeadStatus) => filtered.filter((l) => l.status === stage);
  const totalValue = allLeads.reduce((s, l) => s + l.value, 0);
  const confirmedValue = allLeads.filter((l) => l.status === "Confirmed").reduce((s, l) => s + l.value, 0);

  return (
    <div style={{ padding: "24px", minHeight: "100vh" }}>
      {showModal && (
        <AddLeadModal
          onClose={() => { setShowModal(false); setModalStage(undefined); }}
          onAdd={handleAddLead}
          defaultStage={modalStage}
        />
      )}

      {/* Header */}
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px", marginBottom: "24px" }}>
        <div>
          <p style={{ color: "var(--text-muted)", fontSize: "13px", marginTop: "4px" }}>
            {allLeads.length} leads · Pipeline value {fmt(totalValue)} · Confirmed {fmt(confirmedValue)}
          </p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{ display: "flex", gap: "4px", background: "var(--bg-raised)", border: "1px solid var(--border)", borderRadius: "8px", padding: "4px" }}>
            {["All", "High", "Medium", "Low"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  padding: "5px 12px",
                  fontSize: "12px",
                  fontWeight: 500,
                  borderRadius: "6px",
                  border: "none",
                  cursor: "pointer",
                  background: filter === f ? "var(--crimson)" : "transparent",
                  color: filter === f ? "#fff" : "var(--text-muted)",
                  transition: "all 0.15s",
                }}
              >
                {f}
              </button>
            ))}
          </div>
          <button
            onClick={() => { setModalStage(undefined); setShowModal(true); }}
            className="btn-primary"
          >
            <Plus size={15} /> Add Lead
          </button>
        </div>
      </div>

      {/* Stage summary bar */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px", marginBottom: "20px" }}>
        {STAGES.map((stage) => {
          const cfg = stageConfig[stage];
          const count = leadsBy(stage).length;
          const value = leadsBy(stage).reduce((s, l) => s + l.value, 0);
          return (
            <div key={stage} style={{ background: "var(--bg-surface)", border: "1px solid var(--border)", borderRadius: "10px", padding: "12px 14px", display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: cfg.dot, flexShrink: 0 }} />
              <div>
                <p style={{ fontSize: "11px", color: "var(--text-muted)" }}>{stage}</p>
                <p style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-primary)", marginTop: "2px" }}>{count} · {fmt(value)}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Kanban board */}
      <div style={{ display: "flex", gap: "16px", overflowX: "auto", paddingBottom: "16px" }}>
        {STAGES.map((stage) => (
          <StageColumn
            key={stage}
            stage={stage}
            leads={leadsBy(stage)}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onAddCard={handleAddCard}
          />
        ))}
      </div>

      <p style={{ fontSize: "11px", color: "var(--text-muted)", textAlign: "center", marginTop: "16px" }}>
        Drag and drop lead cards between stages · Click + to add a lead to a specific stage
      </p>
    </div>
  );
}
