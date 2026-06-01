"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Kanban,
  Users,
  CalendarDays,
  BarChart2,
  UserCircle,
  Settings,
} from "lucide-react";

const navMain = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/pipeline", label: "Sales Pipeline", icon: Kanban, badge: "28" },
  { href: "/leads", label: "Leads", icon: Users },
];

const navOps = [
  { href: "/calendar", label: "Event Calendar", icon: CalendarDays },
  { href: "/analytics", label: "Analytics", icon: BarChart2 },
  { href: "/client", label: "Client Profiles", icon: UserCircle },
];

const navSystem = [
  { href: "/settings", label: "Settings", icon: Settings },
];

type NavItemProps = {
  href: string;
  label: string;
  icon: React.ElementType;
  badge?: string;
  active: boolean;
};

function NavItem({ href, label, icon: Icon, badge, active }: NavItemProps) {
  return (
    <Link
      href={href}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        padding: "10px 20px",
        color: active ? "var(--text-primary)" : "var(--text-secondary)",
        fontSize: "13px",
        borderLeft: active ? "2px solid var(--crimson)" : "2px solid transparent",
        background: active ? "var(--crimson-light)" : "transparent",
        transition: "all 0.15s ease",
        textDecoration: "none",
        userSelect: "none",
      }}
    >
      <Icon size={17} style={{ width: 20, flexShrink: 0 }} />
      <span style={{ flex: 1 }}>{label}</span>
      {badge && (
        <span
          style={{
            background: "var(--crimson)",
            color: "#fff",
            fontSize: "10px",
            fontWeight: 500,
            padding: "2px 7px",
            borderRadius: "20px",
          }}
        >
          {badge}
        </span>
      )}
    </Link>
  );
}

function GroupLabel({ label }: { label: string }) {
  return (
    <div
      style={{
        padding: "8px 20px 4px",
        fontSize: "9px",
        letterSpacing: "0.2em",
        textTransform: "uppercase",
        color: "var(--text-muted)",
        marginTop: "6px",
      }}
    >
      {label}
    </div>
  );
}

export default function Sidebar() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <nav
      style={{
        width: "var(--sidebar-width)",
        background: "var(--bg-surface)",
        borderRight: "1px solid var(--border)",
        position: "fixed",
        top: 0,
        left: 0,
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        zIndex: 200,
        overflow: "hidden",
      }}
    >
      {/* Brand */}
      <div
        style={{
          padding: "22px 20px 18px",
          borderBottom: "1px solid var(--border)",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            background: "var(--crimson)",
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "10px",
            fontSize: "18px",
          }}
        >
          🏛️
        </div>
        <div
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "18px",
            fontWeight: 600,
            color: "var(--text-primary)",
            letterSpacing: "0.03em",
            lineHeight: 1.2,
          }}
        >
          The Embassy
        </div>
        <div
          style={{
            fontSize: "10px",
            color: "var(--text-muted)",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            marginTop: "2px",
          }}
        >
          Catering CRM · Est. 1948
        </div>
      </div>

      {/* Nav */}
      <div style={{ flex: 1, paddingTop: "12px", overflowY: "auto" }}>
        <GroupLabel label="Main" />
        {navMain.map((it) => (
          <NavItem key={it.href} {...it} active={isActive(it.href)} />
        ))}

        <GroupLabel label="Operations" />
        {navOps.map((it) => (
          <NavItem key={it.href} {...it} active={isActive(it.href)} />
        ))}

        <GroupLabel label="System" />
        {navSystem.map((it) => (
          <NavItem key={it.href} {...it} active={isActive(it.href)} />
        ))}
      </div>

      {/* Footer user */}
      <div
        style={{
          padding: "16px 20px",
          borderTop: "1px solid var(--border)",
          flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: "var(--crimson)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "12px",
              fontWeight: 500,
              color: "#fff",
              flexShrink: 0,
            }}
          >
            PT
          </div>
          <div>
            <div
              style={{
                fontSize: "13px",
                fontWeight: 500,
                color: "var(--text-primary)",
              }}
            >
              Priya Tiwari
            </div>
            <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>
              Sales Manager
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}






