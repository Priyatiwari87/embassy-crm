"use client";

import Link from "next/link";
import { Bell, Search, Plus } from "lucide-react";
import { usePathname } from "next/navigation";

const pageTitles: Record<string, string> = {
  "/dashboard": "Overview Dashboard",
  "/pipeline": "Sales Pipeline",
  "/leads": "Leads",
  "/calendar": "Event Calendar",
  "/analytics": "Analytics Dashboard",
  "/client": "Client Profiles",
  "/settings": "Settings",
};

export default function Topbar() {
  const pathname = usePathname();

  const titleKey = Object.keys(pageTitles)
    .sort((a, b) => b.length - a.length)
    .find((k) => pathname === k || pathname.startsWith(k + "/"));
  const title = titleKey ? pageTitles[titleKey] : "Embassy CRM";

  return (
    <header
      style={{
        height: "var(--topbar-height)",
        background: "var(--bg-surface)",
        borderBottom: "1px solid var(--border)",
        display: "flex",
        alignItems: "center",
        padding: "0 24px",
        gap: "12px",
        position: "sticky",
        top: 0,
        zIndex: 100,
        flexShrink: 0,
      }}
    >
      <span
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "20px",
          fontWeight: 600,
          color: "var(--text-primary)",
          flex: 1,
        }}
      >
        {title}
      </span>
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <span
          style={{
            fontSize: "11px",
            color: "var(--text-muted)",
            background: "var(--bg-raised)",
            border: "1px solid var(--border)",
            padding: "5px 10px",
            borderRadius: "20px",
            whiteSpace: "nowrap",
          }}
        >
          {new Date().toLocaleDateString("en-IN", {
            weekday: "short",
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </span>
        <div style={{ position: "relative" }}>
          <Search
            size={15}
            style={{
              position: "absolute",
              left: 10,
              top: "50%",
              transform: "translateY(-50%)",
              color: "var(--text-muted)",
              pointerEvents: "none",
            }}
          />
          <input
            style={{
              background: "var(--bg-raised)",
              border: "1px solid var(--border)",
              color: "var(--text-primary)",
              padding: "8px 12px 8px 34px",
              borderRadius: "6px",
              fontSize: "13px",
              outline: "none",
              width: "200px",
              fontFamily: "inherit",
            }}
            placeholder="Search leads, events…"
          />
        </div>
        <button
          style={{
            width: 36,
            height: 36,
            borderRadius: "6px",
            border: "1px solid var(--border)",
            background: "transparent",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--text-secondary)",
            position: "relative",
          }}
          aria-label="Notifications"
        >
          <Bell size={16} />
          <span
            style={{
              position: "absolute",
              top: 7,
              right: 7,
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "var(--crimson)",
              border: "1.5px solid var(--bg-surface)",
            }}
          />
        </button>
        <Link
          href="/leads"
          style={{
            background: "var(--crimson)",
            color: "#fff",
            padding: "9px 18px",
            borderRadius: "6px",
            fontSize: "13px",
            fontWeight: 500,
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            textDecoration: "none",
            whiteSpace: "nowrap",
          }}
        >
          <Plus size={14} /> New Lead
        </Link>
      </div>
    </header>
  );
}






