"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft, Phone, Mail, Users, Calendar, Star,
  Clock, FileText, Plus, Edit2, CheckCircle,
  MessageSquare, Tag, DollarSign, ChevronRight, X, Save,
} from "lucide-react";
import { leads as allLeads, activities, LeadStatus, LeadPriority } from "@/lib/data";
import type { Lead } from "@/lib/data";

const fmt = (n: number) =>
  n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${(n / 1000).toFixed(0)}K`;

const statusColors: Record<string, { bg: string; text: string; border: string }> = {
  Enquiry:   { bg: "rgba(29,78,216,0.15)",  text: "#5B9BD5", border: "rgba(29,78,216,0.35)" },
  Tasting:   { bg: "rgba(201,168,76,0.15)", text: "#C9A84C", border: "rgba(201,168,76,0.35)" },
  Proposal:  { bg: "rgba(7,89,133,0.15)",   text: "#5BC8D5", border: "rgba(7,89,133,0.35)" },
  Confirmed: { bg: "rgba(22,101,52,0.15)",  text: "#4CAF82", border: "rgba(22,101,52,0.35)" },
};

const priorityColor: Record<string, string> = {
  High: "#E05555", Medium: "#C9A84C", Low: "#5A5550",
};

const activityIcons: Record<string, { icon: React.ElementType; color: string; label: string }> = {
  call:    { icon: Phone,         color: "#5B9BD5", label: "Call" },
  email:   { icon: Mail,          color: "#8B1A1A", label: "Email" },
  meeting: { icon: Users,         color: "#4CAF82", label: "Meeting" },
  payment: { icon: DollarSign,    color: "#C9A84C", label: "Payment" },
  note:    { icon: MessageSquare, color: "#9A9590", label: "Note" },
};

const nextActions = [
  { id: 1, text: "Send revised menu proposal",      due: "May 30", done: false },
  { id: 2, text: "Confirm venue walk-through date", due: "Jun 2",  done: false },
  { id: 3, text: "Collect advance payment details", due: "Jun 5",  done: true  },
];

const documents = [
  { name: "Initial Enquiry Form.pdf", size: "245 KB", date: "May 15" },
  { name: "Proposed Menu v1.pdf",     size: "1.2 MB", date: "May 18" },
  { name: "Venue Layout.jpg",         size: "890 KB", date: "May 20" },
];

const stages = ["Enquiry", "Tasting", "Proposal", "Confirmed"];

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

function EditLeadModal({ lead, onClose, onSave }: {
  lead: Lead; onClose: () => void; onSave: (updated: Lead) => void;
}) {
  const [form, setForm] = useState({
    name: lead.name, company: lead.company, event: lead.event,
    guests: String(lead.guests), value: String(lead.value),
    status: lead.status, priority: lead.priority,
    phone: lead.phone, email: lead.email, notes: lead.notes,
  });
  const set = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...lead, name: form.name, client: form.name, company: form.company,
      event: form.event, guests: Number(form.guests) || lead.guests,
      value: Number(form.value) || lead.value,
      budget: fmt(Number(form.value) || lead.value),
      status: form.status as LeadStatus, stage: form.status as LeadStatus,
      priority: form.priority as LeadPriority,
      phone: form.phone, email: form.email, notes: form.notes,
    });
    onClose();
  };

  return (
    <div className="emb-modal-overlay" onClick={onClose}>
      <div className="emb-modal" onClick={(e) => e.stopPropagation()}>
        <div className="emb-modal-header">
          <h2 className="emb-modal-title">Edit Lead</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", padding: 4 }}><X size={18} /></button>
        </div>
        <form onSubmit={handleSave} style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: "14px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            <div><label style={lbl}>Client Name</label><input value={form.name} onChange={(e) => set("name", e.target.value)} className="emb-input" /></div>
            <div><label style={lbl}>Company</label><input value={form.company} onChange={(e) => set("company", e.target.value)} className="emb-input" /></div>
          </div>
          <div><label style={lbl}>Event Type</label><input value={form.event} onChange={(e) => set("event", e.target.value)} className="emb-input" /></div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            <div><label style={lbl}>Guests</label><input type="number" value={form.guests} onChange={(e) => set("guests", e.target.value)} className="emb-input" /></div>
            <div><label style={lbl}>Value (₹)</label><input type="number" value={form.value} onChange={(e) => set("value", e.target.value)} className="emb-input" /></div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            <div><label style={lbl}>Stage</label><select value={form.status} onChange={(e) => set("status", e.target.value)} className="emb-input">{stages.map((s) => <option key={s} value={s}>{s}</option>)}</select></div>
            <div><label style={lbl}>Priority</label><select value={form.priority} onChange={(e) => set("priority", e.target.value)} className="emb-input">{["High","Medium","Low"].map((p) => <option key={p} value={p}>{p}</option>)}</select></div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            <div><label style={lbl}>Phone</label><input value={form.phone} onChange={(e) => set("phone", e.target.value)} className="emb-input" /></div>
            <div><label style={lbl}>Email</label><input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} className="emb-input" /></div>
          </div>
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

export default function LeadDetailPage() {
  const params = useParams();
  const router = useRouter();
  const leadId = params?.id as string;

  const [lead, setLead] = useState<Lead>(allLeads.find((l) => l.id === leadId) ?? allLeads[0]);
  const [activeTab, setActiveTab] = useState<"activity" | "actions" | "docs">("activity");
  const [actions, setActions] = useState(nextActions);
  const [showEdit, setShowEdit] = useState(false);

  const stageIdx = stages.indexOf(lead.status);
  const cfg = statusColors[lead.status] ?? statusColors.Enquiry;

  const toggleAction = (id: number) =>
    setActions((prev) => prev.map((a) => (a.id === id ? { ...a, done: !a.done } : a)));

  return (
    <div style={{ minHeight: "100vh", padding: "24px" }}>
      {showEdit && <EditLeadModal lead={lead} onClose={() => setShowEdit(false)} onSave={(u) => setLead(u)} />}

      {/* Breadcrumb */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px", paddingBottom: "16px", borderBottom: "1px solid var(--border)" }}>
        <button onClick={() => router.push("/leads")} style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", color: "var(--text-muted)", background: "none", border: "none", cursor: "pointer", padding: 0 }}>
          <ArrowLeft size={15} /> Leads
        </button>
        <ChevronRight size={13} style={{ color: "var(--text-muted)" }} />
        <span style={{ fontSize: "13px", color: "var(--text-primary)", fontWeight: 500 }}>{lead.name}</span>
        <div style={{ marginLeft: "auto", display: "flex", gap: "8px" }}>
          <button onClick={() => setShowEdit(true)} className="btn-ghost" style={{ fontSize: "12px", padding: "5px 12px" }}><Edit2 size={13} /> Edit</button>
          <button className="btn-primary" style={{ fontSize: "12px", padding: "5px 12px" }}><Phone size={13} /> Log Call</button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: "20px", alignItems: "start" }}>

        {/* LEFT */}
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>

          {/* Profile */}
          <div style={card}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: "14px", marginBottom: "16px" }}>
              <div style={{ width: 50, height: 50, borderRadius: "50%", background: "var(--crimson)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Cormorant Garamond',serif", fontSize: "18px", fontWeight: 700, flexShrink: 0 }}>
                {lead.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
              </div>
              <div style={{ flex: 1 }}>
                <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "20px", fontWeight: 700, color: "var(--text-primary)", lineHeight: 1.2 }}>{lead.name}</h2>
                <p style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "2px" }}>{lead.company}</p>
                <div style={{ display: "flex", gap: "6px", marginTop: "8px", flexWrap: "wrap" }}>
                  <span style={{ fontSize: "11px", fontWeight: 500, padding: "2px 9px", borderRadius: "20px", background: cfg.bg, color: cfg.text, border: `1px solid ${cfg.border}` }}>{lead.status}</span>
                  <span style={{ fontSize: "11px", fontWeight: 500, padding: "2px 9px", borderRadius: "20px", background: priorityColor[lead.priority] + "22", color: priorityColor[lead.priority] }}>{lead.priority}</span>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", paddingTop: "12px", borderTop: "1px solid var(--border)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", color: "var(--text-primary)" }}><Phone size={13} style={{ color: "var(--crimson)", flexShrink: 0 }} />{lead.phone}</div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", color: "var(--text-primary)", overflow: "hidden" }}><Mail size={13} style={{ color: "var(--crimson)", flexShrink: 0 }} /><span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{lead.email}</span></div>
            </div>
            {lead.tags.length > 0 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "12px" }}>
                {lead.tags.map((tag) => (
                  <span key={tag} style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "11px", padding: "3px 9px", borderRadius: "20px", background: "var(--bg-raised)", color: "var(--text-muted)", border: "1px solid var(--border)" }}><Tag size={9} /> {tag}</span>
                ))}
              </div>
            )}
          </div>

          {/* Event Details */}
          <div style={card}>
            <p style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-primary)", marginBottom: "14px" }}>Event Details</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {[
                { icon: Star,       label: "Event",        value: lead.event },
                { icon: Calendar,   label: "Date",         value: new Date(lead.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) },
                { icon: Users,      label: "Guests",       value: `${lead.guests} pax` },
                { icon: DollarSign, label: "Value",        value: fmt(lead.value) },
                { icon: Clock,      label: "Last Contact", value: new Date(lead.lastContact).toLocaleDateString("en-IN", { day: "numeric", month: "short" }) },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <Icon size={13} style={{ color: "var(--gold)", flexShrink: 0 }} />
                  <span style={{ fontSize: "11px", color: "var(--text-muted)", width: "76px", flexShrink: 0 }}>{label}</span>
                  <span style={{ fontSize: "13px", color: "var(--text-primary)", fontWeight: 500 }}>{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Assigned */}
          <div style={card}>
            <p style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-primary)", marginBottom: "12px" }}>Assigned To</p>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: "var(--crimson)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: 700 }}>{lead.assigneeInitials}</div>
              <div>
                <p style={{ fontSize: "13px", fontWeight: 500, color: "var(--text-primary)" }}>{lead.assignee}</p>
                <p style={{ fontSize: "11px", color: "var(--text-muted)" }}>Sales Executive</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>

          {/* Stage Progress */}
          <div style={card}>
            <p style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-primary)", marginBottom: "16px" }}>Pipeline Stage</p>
            <div style={{ display: "flex", alignItems: "center" }}>
              {stages.map((stage, idx) => {
                const isActive = idx === stageIdx;
                const isDone   = idx < stageIdx;
                return (
                  <div key={stage} style={{ display: "flex", alignItems: "center", flex: 1 }}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
                      <div style={{ width: 30, height: 30, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: 700, background: isDone ? "#2D7A4F" : isActive ? "var(--crimson)" : "var(--bg-raised)", color: isDone || isActive ? "#fff" : "var(--text-muted)", border: `1px solid ${isDone || isActive ? "transparent" : "var(--border)"}` }}>
                        {isDone ? <CheckCircle size={13} /> : idx + 1}
                      </div>
                      <p style={{ fontSize: "10px", marginTop: "4px", fontWeight: 500, color: isActive ? "var(--crimson)" : isDone ? "#4CAF82" : "var(--text-muted)" }}>{stage}</p>
                    </div>
                    {idx < stages.length - 1 && <div style={{ height: "2px", flex: 1, marginBottom: "14px", background: idx < stageIdx ? "#2D7A4F" : "var(--border)" }} />}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Notes */}
          <div style={card}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
              <p style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-primary)" }}>Notes</p>
              <button onClick={() => setShowEdit(true)} style={{ fontSize: "12px", color: "var(--crimson)", background: "none", border: "none", cursor: "pointer" }}>Edit</button>
            </div>
            <p style={{ fontSize: "13px", color: "var(--text-secondary)", lineHeight: 1.7 }}>{lead.notes || "No notes yet."}</p>
          </div>

          {/* Tabs */}
          <div style={{ ...card, padding: 0, overflow: "hidden" }}>
            <div style={{ display: "flex", borderBottom: "1px solid var(--border)" }}>
              {(["activity", "actions", "docs"] as const).map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab)} style={{ flex: 1, padding: "12px 8px", fontSize: "13px", fontWeight: 500, border: "none", cursor: "pointer", transition: "all 0.15s", background: activeTab === tab ? "var(--crimson-light)" : "transparent", color: activeTab === tab ? "var(--crimson)" : "var(--text-muted)", borderBottom: activeTab === tab ? "2px solid var(--crimson)" : "2px solid transparent" }}>
                  {tab === "activity" ? "Activity" : tab === "actions" ? "Next Actions" : "Documents"}
                </button>
              ))}
            </div>
            <div style={{ padding: "20px" }}>
              {activeTab === "activity" && (
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  {activities.map((act, i) => {
                    const { icon: Icon, color, label } = activityIcons[act.type] ?? activityIcons.note;
                    return (
                      <div key={act.id} style={{ display: "flex", gap: "12px" }}>
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                          <div style={{ width: 30, height: 30, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, background: color + "22" }}><Icon size={13} style={{ color }} /></div>
                          {i < activities.length - 1 && <div style={{ width: 1, flex: 1, background: "var(--border)", margin: "4px 0" }} />}
                        </div>
                        <div style={{ paddingBottom: "12px" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                            <span style={{ fontSize: "11px", fontWeight: 600, color }}>{label}</span>
                            <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>· {act.time}</span>
                          </div>
                          <p style={{ fontSize: "13px", color: "var(--text-primary)", marginTop: "2px" }}>{act.text}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
              {activeTab === "actions" && (
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {actions.map((action) => (
                    <div key={action.id} onClick={() => toggleAction(action.id)} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 12px", borderRadius: "8px", border: `1px solid ${action.done ? "rgba(42,122,69,0.3)" : "var(--border)"}`, background: action.done ? "rgba(42,122,69,0.1)" : "var(--bg-raised)", cursor: "pointer" }}>
                      <div style={{ width: 18, height: 18, borderRadius: "50%", border: `2px solid ${action.done ? "#2D7A4F" : "var(--text-muted)"}`, background: action.done ? "#2D7A4F" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        {action.done && <CheckCircle size={11} style={{ color: "#fff" }} />}
                      </div>
                      <p style={{ fontSize: "13px", flex: 1, color: action.done ? "var(--text-muted)" : "var(--text-primary)", textDecoration: action.done ? "line-through" : "none" }}>{action.text}</p>
                      <span style={{ fontSize: "11px", color: action.done ? "#4CAF82" : "var(--text-muted)" }}>Due {action.due}</span>
                    </div>
                  ))}
                  <button style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", color: "var(--crimson)", background: "none", border: "none", cursor: "pointer", marginTop: "6px", padding: 0 }}><Plus size={13} /> Add action</button>
                </div>
              )}
              {activeTab === "docs" && (
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {documents.map((doc) => (
                    <div key={doc.name} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px 12px", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--bg-raised)", cursor: "pointer" }}
                      onMouseEnter={(e) => e.currentTarget.style.borderColor = "var(--crimson)"}
                      onMouseLeave={(e) => e.currentTarget.style.borderColor = "var(--border)"}
                    >
                      <div style={{ width: 34, height: 34, borderRadius: "8px", background: "var(--crimson-light)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><FileText size={15} style={{ color: "var(--crimson)" }} /></div>
                      <div style={{ flex: 1, overflow: "hidden" }}>
                        <p style={{ fontSize: "13px", fontWeight: 500, color: "var(--text-primary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{doc.name}</p>
                        <p style={{ fontSize: "11px", color: "var(--text-muted)" }}>{doc.size} · {doc.date}</p>
                      </div>
                    </div>
                  ))}
                  <button style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", color: "var(--crimson)", background: "none", border: "none", cursor: "pointer", marginTop: "6px", padding: 0 }}><Plus size={13} /> Upload document</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
