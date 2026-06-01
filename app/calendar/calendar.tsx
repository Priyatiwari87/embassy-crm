"use client";
import { addDays, startOfMonth, endOfMonth, startOfWeek, endOfWeek, isSameMonth, isSameDay, format, isToday } from "date-fns";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";

export type CalEvent = {
  id: string;
  date: Date;
  title: string;
  category: "Wedding" | "Corporate" | "Private";
};

const catColors: Record<CalEvent["category"], { bg: string; color: string; border: string }> = {
  Wedding:   { bg: "rgba(139,26,26,0.18)",  color: "#E05555", border: "#8B1A1A" },
  Corporate: { bg: "rgba(26,90,139,0.18)",  color: "#5B9BD5", border: "#2D7DD2" },
  Private:   { bg: "rgba(201,168,76,0.18)", color: "#C9A84C", border: "#C9A84C" },
};

type Props = {
  reference?: Date;
  events?: CalEvent[];
  onPrev?: () => void;
  onNext?: () => void;
  onDateClick?: (date: Date) => void;
  onEventClick?: (event: CalEvent) => void;
};

export default function Calendar({
  reference = new Date(),
  events = [],
  onPrev,
  onNext,
  onDateClick,
  onEventClick,
}: Props) {
  const monthStart = startOfMonth(reference);
  const monthEnd   = endOfMonth(reference);
  const gridStart  = startOfWeek(monthStart, { weekStartsOn: 1 });
  const gridEnd    = endOfWeek(monthEnd,     { weekStartsOn: 1 });

  const rows: Date[][] = [];
  let day = gridStart;
  while (day <= gridEnd) {
    const week: Date[] = [];
    for (let i = 0; i < 7; i++) { week.push(day); day = addDays(day, 1); }
    rows.push(week);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <button
            onClick={onPrev}
            style={{ padding: "6px 8px", borderRadius: "6px", border: "1px solid var(--border)", background: "transparent", cursor: "pointer", color: "var(--text-secondary)", display: "flex" }}
          >
            <ChevronLeft size={16} />
          </button>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "20px", fontWeight: 600, color: "var(--text-primary)", width: "180px", textAlign: "center" }}>
            {format(reference, "MMMM yyyy")}
          </div>
          <button
            onClick={onNext}
            style={{ padding: "6px 8px", borderRadius: "6px", border: "1px solid var(--border)", background: "transparent", cursor: "pointer", color: "var(--text-secondary)", display: "flex" }}
          >
            <ChevronRight size={16} />
          </button>
        </div>
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          {(["Wedding","Corporate","Private"] as const).map((k) => (
            <div key={k} style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "11px" }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: catColors[k].border, flexShrink: 0 }} />
              <span style={{ color: "var(--text-muted)" }}>{k}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Day headers */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-muted)" }}>
        {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d) => (
          <div key={d} style={{ padding: "8px", textAlign: "center" }}>{d}</div>
        ))}
      </div>

      {/* Calendar grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "1px", background: "var(--border)", borderRadius: "8px", overflow: "hidden" }}>
        {rows.flat().map((d, idx) => {
          const evts = events.filter((e) => isSameDay(e.date, d));
          const dim  = !isSameMonth(d, reference);
          const today = isToday(d);
          return (
            <div
              key={idx}
              onClick={() => onDateClick?.(d)}
              style={{
                minHeight: "96px",
                background: "var(--bg-surface)",
                padding: "8px",
                cursor: onDateClick ? "pointer" : "default",
                position: "relative",
              }}
              onMouseEnter={(e) => { if (onDateClick) e.currentTarget.style.background = "var(--bg-raised)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "var(--bg-surface)"; }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div
                  style={{
                    width: 24, height: 24, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "12px", fontWeight: 500,
                    background: today ? "var(--crimson)" : "transparent",
                    color: today ? "#fff" : dim ? "var(--text-muted)" : "var(--text-secondary)",
                    opacity: dim ? 0.4 : 1,
                  }}
                >
                  {format(d, "d")}
                </div>
                {onDateClick && !dim && (
                  <button
                    onClick={(e) => { e.stopPropagation(); onDateClick(d); }}
                    style={{ width: 18, height: 18, borderRadius: "50%", background: "var(--crimson)", color: "#fff", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", opacity: 0, transition: "opacity 0.15s" }}
                    className="cal-add-btn"
                  >
                    <Plus size={10} />
                  </button>
                )}
              </div>
              <div style={{ marginTop: "4px", display: "flex", flexDirection: "column", gap: "2px" }}>
                {evts.map((e) => {
                  const c = catColors[e.category];
                  return (
                    <button
                      key={e.id}
                      onClick={(ev) => { ev.stopPropagation(); onEventClick?.(e); }}
                      style={{
                        width: "100%", textAlign: "left", fontSize: "10px", padding: "2px 6px", borderRadius: "4px",
                        background: c.bg, color: c.color, borderLeft: `2px solid ${c.border}`,
                        border: "none", cursor: "pointer", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                        display: "block",
                      }}
                    >
                      {e.title}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
