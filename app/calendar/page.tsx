"use client";
import { useState } from "react";
import { addMonths, subMonths, format } from "date-fns";
import Calendar, { CalEvent } from "./calendar";
import { Plus, X, Save, Trash2 } from "lucide-react";

const INITIAL_EVENTS: CalEvent[] = [
  { id: "e1",  date: new Date(2026, 5, 2),  title: "Mehra Wedding",       category: "Wedding"   },
  { id: "e2",  date: new Date(2026, 5, 5),  title: "Ananya Engagement",   category: "Wedding"   },
  { id: "e3",  date: new Date(2026, 5, 8),  title: "TechNova Dinner",     category: "Corporate" },
  { id: "e4",  date: new Date(2026, 5, 12), title: "Singh Gala",          category: "Private"   },
  { id: "e5",  date: new Date(2026, 5, 15), title: "Kapoor Birthday",     category: "Private"   },
  { id: "e6",  date: new Date(2026, 5, 20), title: "City Hospital",       category: "Corporate" },
  { id: "e7",  date: new Date(2026, 5, 22), title: "Verma Reception",     category: "Wedding"   },
  { id: "e8",  date: new Date(2026, 5, 25), title: "Khanna Conference",   category: "Corporate" },
  { id: "e9",  date: new Date(2026, 6, 4),  title: "Innotech Gala",       category: "Corporate" },
  { id: "e10", date: new Date(2026, 6, 12), title: "Navratri Dinner",     category: "Private"   },
  { id: "e11", date: new Date(2026, 6, 18), title: "Patel Anniversary",   category: "Wedding"   },
  { id: "e12", date: new Date(2026, 7, 5),  title: "Sharma Wedding",      category: "Wedding"   },
  { id: "e13", date: new Date(2026, 7, 21), title: "Kapoor Reception",    category: "Wedding"   },
  { id: "e14", date: new Date(2026, 8, 18), title: "Annual Charity",      category: "Private"   },
  { id: "e15", date: new Date(2026, 9, 10), title: "Product Launch",      category: "Corporate" },
];

const CATEGORIES: CalEvent["category"][] = ["Wedding", "Corporate", "Private"];

type ModalState =
  | { mode: "add"; date: Date }
  | { mode: "edit"; event: CalEvent };

function EventModal({
  state,
  onClose,
  onSave,
  onDelete,
}: {
  state: ModalState;
  onClose: () => void;
  onSave: (data: { title: string; category: CalEvent["category"]; date: Date }) => void;
  onDelete?: (id: string) => void;
}) {
  const defaultDate = state.mode === "add" ? state.date : state.event.date;
  const [title, setTitle] = useState(state.mode === "edit" ? state.event.title : "");
  const [category, setCategory] = useState<CalEvent["category"]>(
    state.mode === "edit" ? state.event.category : "Wedding"
  );
  const [dateStr, setDateStr] = useState(format(defaultDate, "yyyy-MM-dd"));
  const [error, setError] = useState("");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) { setError("Title is required"); return; }
    const parsed = new Date(dateStr + "T00:00:00");
    if (isNaN(parsed.getTime())) { setError("Invalid date"); return; }
    onSave({ title: title.trim(), category, date: parsed });
    onClose();
  };

  return (
    <div className="emb-modal-overlay" onClick={onClose}>
      <div
        style={{ background: "var(--bg-surface)", border: "1px solid var(--border)", borderRadius: "16px", width: "100%", maxWidth: "400px", boxShadow: "0 24px 48px rgba(0,0,0,0.6)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="emb-modal-header">
          <h2 className="emb-modal-title">
            {state.mode === "add" ? "Add Event" : "Edit Event"}
          </h2>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", padding: 4 }}>
            <X size={17} />
          </button>
        </div>
        <form onSubmit={handleSave} style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: "14px" }}>
          <div>
            <label style={{ display: "block", fontSize: "11px", fontWeight: 500, color: "var(--text-muted)", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.08em" }}>Event Title *</label>
            <input
              value={title}
              onChange={(e) => { setTitle(e.target.value); setError(""); }}
              className="emb-input"
              style={error ? { borderColor: "#E05555" } : {}}
              placeholder="Sharma Wedding Reception"
            />
            {error && <p style={{ fontSize: "11px", color: "#E05555", marginTop: "4px" }}>{error}</p>}
          </div>
          <div>
            <label style={{ display: "block", fontSize: "11px", fontWeight: 500, color: "var(--text-muted)", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.08em" }}>Date</label>
            <input
              type="date"
              value={dateStr}
              onChange={(e) => setDateStr(e.target.value)}
              className="emb-input"
            />
          </div>
          <div>
            <label style={{ display: "block", fontSize: "11px", fontWeight: 500, color: "var(--text-muted)", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.08em" }}>Category</label>
            <div style={{ display: "flex", gap: "8px" }}>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  style={{
                    flex: 1, padding: "8px", fontSize: "12px", fontWeight: 500, borderRadius: "6px", border: "1px solid", cursor: "pointer", transition: "all 0.15s",
                    background: category === cat ? "var(--crimson)" : "transparent",
                    color: category === cat ? "#fff" : "var(--text-muted)",
                    borderColor: category === cat ? "var(--crimson)" : "var(--border)",
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", gap: "8px", paddingTop: "4px" }}>
            {state.mode === "edit" && onDelete && (
              <button
                type="button"
                onClick={() => { onDelete(state.event.id); onClose(); }}
                style={{ padding: "8px 10px", border: "1px solid #E05555", borderRadius: "6px", background: "transparent", cursor: "pointer", color: "#E05555" }}
              >
                <Trash2 size={14} />
              </button>
            )}
            <button type="button" onClick={onClose} className="btn-ghost" style={{ flex: 1, justifyContent: "center" }}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" style={{ flex: 1, justifyContent: "center" }}>
              <Save size={13} /> {state.mode === "add" ? "Add Event" : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function CalendarPage() {
  const [reference, setReference] = useState(new Date(2026, 5, 1));
  const [events, setEvents] = useState<CalEvent[]>(INITIAL_EVENTS);
  const [modal, setModal] = useState<ModalState | null>(null);

  const handleDateClick = (date: Date) => {
    setModal({ mode: "add", date });
  };

  const handleEventClick = (event: CalEvent) => {
    setModal({ mode: "edit", event });
  };

  const handleSave = (data: { title: string; category: CalEvent["category"]; date: Date }) => {
    if (modal?.mode === "add") {
      setEvents((prev) => [
        ...prev,
        { id: `e-${Date.now()}`, ...data },
      ]);
    } else if (modal?.mode === "edit") {
      setEvents((prev) =>
        prev.map((e) => e.id === modal.event.id ? { ...e, ...data } : e)
      );
    }
  };

  const handleDelete = (id: string) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
  };

  const totalThisMonth = events.filter(
    (e) => e.date.getMonth() === reference.getMonth() && e.date.getFullYear() === reference.getFullYear()
  ).length;

  return (
    <div style={{ padding: "24px", minHeight: "100vh" }}>
      {modal && (
        <EventModal
          state={modal}
          onClose={() => setModal(null)}
          onSave={handleSave}
          onDelete={handleDelete}
        />
      )}

      {/* Page header */}
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px", marginBottom: "24px" }}>
        <div>
          <p style={{ color: "var(--text-muted)", fontSize: "13px", marginTop: "4px" }}>
            {format(reference, "MMMM yyyy")} · {totalThisMonth} event{totalThisMonth !== 1 ? "s" : ""} this month
          </p>
        </div>
        <button
          onClick={() => setModal({ mode: "add", date: new Date() })}
          className="btn-primary"
        >
          <Plus size={15} /> Add Event
        </button>
      </div>

      <div className="card">
        <Calendar
          reference={reference}
          events={events}
          onPrev={() => setReference((d) => subMonths(d, 1))}
          onNext={() => setReference((d) => addMonths(d, 1))}
          onDateClick={handleDateClick}
          onEventClick={handleEventClick}
        />
      </div>
      <p style={{ fontSize: "11px", color: "var(--text-muted)", textAlign: "center", marginTop: "12px" }}>
        Click any date or the + button to add an event · Click an event to edit or delete it
      </p>
    </div>
  );
}





