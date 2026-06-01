"use client";

import { useState } from "react";
import {
  User, Bell, Palette, Users, Shield, ChevronRight,
  Moon, Sun, Save, Check,
} from "lucide-react";

const sections = [
  { id: "profile",       label: "Profile",        icon: User },
  { id: "notifications", label: "Notifications",  icon: Bell },
  { id: "appearance",    label: "Appearance",      icon: Palette },
  { id: "team",          label: "Team",            icon: Users },
  { id: "security",      label: "Security",        icon: Shield },
];

const teamMembers = [
  { name: "Aditi Sharma",  role: "Sales Executive", avatar: "AD", status: "Active" },
  { name: "Rohan Mehta",   role: "Event Manager",   avatar: "RH", status: "Active" },
  { name: "Sara Kapoor",   role: "Sales Executive", avatar: "SR", status: "Active" },
  { name: "Nikhil Verma",  role: "Operations",      avatar: "NK", status: "Away" },
];

const labelStyle: React.CSSProperties = {
  display: "block", fontSize: "11px", fontWeight: 500, color: "var(--text-muted)", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.08em",
};

function SaveToast({ visible }: { visible: boolean }) {
  if (!visible) return null;
  return (
    <div style={{ position: "fixed", bottom: "24px", right: "24px", zIndex: 1000, display: "flex", alignItems: "center", gap: "8px", background: "#2D7A4F", color: "#fff", padding: "10px 18px", borderRadius: "10px", boxShadow: "0 8px 24px rgba(0,0,0,0.4)", fontSize: "13px", fontWeight: 500 }}>
      <Check size={15} /> Settings saved
    </div>
  );
}

const sectionTitleStyle: React.CSSProperties = {
  fontFamily: "'Cormorant Garamond', serif",
  fontSize: "20px",
  fontWeight: 600,
  color: "var(--text-primary)",
  marginBottom: "20px",
};

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState("profile");
  const [saved, setSaved] = useState(false);
  const [profile, setProfile] = useState({
    name: "Embassy CRM Admin",
    email: "admin@embassycrm.com",
    phone: "+91 98765 00000",
    company: "Embassy Catering & Events",
    timezone: "Asia/Kolkata",
  });
  const [notifications, setNotifications] = useState({
    newLead: true,
    leadUpdate: true,
    eventReminder: true,
    weeklyReport: false,
    emailDigest: true,
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const setP = (k: string, v: string) => setProfile((p) => ({ ...p, [k]: v }));
  const toggleN = (k: keyof typeof notifications) =>
    setNotifications((p) => ({ ...p, [k]: !p[k] }));

  return (
    <div style={{ padding: "24px", minHeight: "100vh" }}>
      <SaveToast visible={saved} />

      <div style={{ maxWidth: "900px" }}>
        {/* Header */}
        <div style={{ marginBottom: "24px" }}>
          <p style={{ color: "var(--text-muted)", fontSize: "13px", marginTop: "4px" }}>Manage your CRM preferences and account</p>
        </div>

        <div style={{ display: "flex", gap: "20px" }}>
          {/* Sidebar nav */}
          <div style={{ width: "200px", flexShrink: 0 }}>
            <div style={{ background: "var(--bg-surface)", border: "1px solid var(--border)", borderRadius: "10px", overflow: "hidden" }}>
              {sections.map((sec) => {
                const Icon = sec.icon;
                const active = activeSection === sec.id;
                return (
                  <button
                    key={sec.id}
                    onClick={() => setActiveSection(sec.id)}
                    style={{
                      width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 14px", fontSize: "13px", border: "none", cursor: "pointer", borderBottom: "1px solid var(--border)", transition: "all 0.15s",
                      background: active ? "var(--crimson)" : "transparent",
                      color: active ? "#fff" : "var(--text-secondary)",
                    }}
                  >
                    <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <Icon size={14} />
                      {sec.label}
                    </span>
                    <ChevronRight size={12} style={{ opacity: 0.6 }} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content */}
          <div style={{ flex: 1 }}>
            {activeSection === "profile" && (
              <div className="card">
                <h2 style={sectionTitleStyle}>Profile Settings</h2>
                <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px", padding: "14px", background: "var(--bg-raised)", borderRadius: "10px", border: "1px solid var(--border)" }}>
                  <div style={{ width: 56, height: 56, borderRadius: "50%", background: "var(--crimson)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Cormorant Garamond', serif", fontSize: "20px", fontWeight: 700 }}>
                    EA
                  </div>
                  <div>
                    <p style={{ fontSize: "14px", fontWeight: 500, color: "var(--text-primary)" }}>{profile.name}</p>
                    <p style={{ fontSize: "12px", color: "var(--text-muted)" }}>{profile.email}</p>
                    <button style={{ fontSize: "11px", color: "var(--crimson)", background: "none", border: "none", cursor: "pointer", marginTop: "3px", padding: 0 }}>Change avatar</button>
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  {[
                    { label: "Full Name", key: "name", type: "text" },
                    { label: "Email Address", key: "email", type: "email" },
                    { label: "Phone Number", key: "phone", type: "tel" },
                    { label: "Company", key: "company", type: "text" },
                  ].map(({ label, key, type }) => (
                    <div key={key}>
                      <label style={labelStyle}>{label}</label>
                      <input
                        type={type}
                        value={profile[key as keyof typeof profile]}
                        onChange={(e) => setP(key, e.target.value)}
                        className="emb-input"
                      />
                    </div>
                  ))}
                  <div>
                    <label style={labelStyle}>Timezone</label>
                    <select value={profile.timezone} onChange={(e) => setP("timezone", e.target.value)} className="emb-input">
                      <option value="Asia/Kolkata">Asia/Kolkata (IST +5:30)</option>
                      <option value="Asia/Dubai">Asia/Dubai (GST +4:00)</option>
                      <option value="Europe/London">Europe/London (GMT)</option>
                      <option value="America/New_York">America/New_York (EST)</option>
                    </select>
                  </div>
                </div>
                <div style={{ marginTop: "20px", display: "flex", justifyContent: "flex-end" }}>
                  <button onClick={handleSave} className="btn-primary">
                    <Save size={14} /> Save Changes
                  </button>
                </div>
              </div>
            )}

            {activeSection === "notifications" && (
              <div className="card">
                <h2 style={sectionTitleStyle}>Notification Preferences</h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {[
                    { key: "newLead",       label: "New Lead Added",       desc: "Get notified when a new lead is created" },
                    { key: "leadUpdate",    label: "Lead Status Update",    desc: "Notify when a lead moves to a new stage" },
                    { key: "eventReminder", label: "Event Reminders",       desc: "Receive reminders 24 hrs before events" },
                    { key: "weeklyReport",  label: "Weekly Summary",        desc: "Receive a weekly performance report" },
                    { key: "emailDigest",   label: "Email Digest",          desc: "Daily email with key CRM activity" },
                  ].map(({ key, label, desc }) => (
                    <div key={key} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--bg-raised)" }}>
                      <div>
                        <p style={{ fontSize: "13px", fontWeight: 500, color: "var(--text-primary)" }}>{label}</p>
                        <p style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "2px" }}>{desc}</p>
                      </div>
                      <button
                        onClick={() => toggleN(key as keyof typeof notifications)}
                        style={{ width: 42, height: 24, borderRadius: "12px", border: "none", cursor: "pointer", position: "relative", transition: "background 0.15s", background: notifications[key as keyof typeof notifications] ? "var(--crimson)" : "var(--border)", flexShrink: 0 }}
                      >
                        <span style={{ position: "absolute", top: "2px", width: 20, height: 20, background: "#fff", borderRadius: "50%", boxShadow: "0 1px 3px rgba(0,0,0,0.3)", transition: "transform 0.15s", transform: `translateX(${notifications[key as keyof typeof notifications] ? "20px" : "2px"})` }} />
                      </button>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: "20px", display: "flex", justifyContent: "flex-end" }}>
                  <button onClick={handleSave} className="btn-primary">
                    <Save size={14} /> Save Preferences
                  </button>
                </div>
              </div>
            )}

            {activeSection === "appearance" && (
              <div className="card">
                <h2 style={sectionTitleStyle}>Appearance</h2>
                <div>
                  <p style={{ fontSize: "13px", fontWeight: 500, color: "var(--text-primary)", marginBottom: "12px" }}>Theme</p>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px" }}>
                    {[
                      { id: "dark", label: "Dark (Default)", icon: Moon },
                      { id: "light", label: "Light", icon: Sun },
                      { id: "system", label: "System", icon: Palette },
                    ].map(({ id, label, icon: Icon }) => (
                      <div
                        key={id}
                        style={{
                          display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", padding: "16px", borderRadius: "10px",
                          border: `2px solid ${id === "dark" ? "var(--crimson)" : "var(--border)"}`,
                          background: id === "dark" ? "var(--crimson-light)" : "var(--bg-raised)",
                          cursor: "pointer",
                        }}
                      >
                        <Icon size={20} style={{ color: id === "dark" ? "var(--crimson)" : "var(--text-muted)" }} />
                        <span style={{ fontSize: "12px", fontWeight: 500, color: id === "dark" ? "var(--crimson)" : "var(--text-muted)" }}>{label}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ marginTop: "20px", padding: "14px", borderRadius: "8px", background: "var(--bg-raised)", border: "1px solid var(--border)" }}>
                  <p style={{ fontSize: "12px", color: "var(--text-muted)" }}>More appearance options coming soon — custom accent colors, font size, and compact mode.</p>
                </div>
              </div>
            )}

            {activeSection === "team" && (
              <div className="card">
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
                  <h2 style={{ ...sectionTitleStyle, marginBottom: 0 }}>Team Members</h2>
                  <button className="btn-ghost" style={{ fontSize: "12px", padding: "6px 12px" }}>
                    <User size={13} /> Invite Member
                  </button>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {teamMembers.map((member) => (
                    <div key={member.name} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--bg-raised)" }}>
                      <div style={{ width: 36, height: 36, borderRadius: "50%", background: "var(--crimson)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: 700, flexShrink: 0 }}>
                        {member.avatar}
                      </div>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: "13px", fontWeight: 500, color: "var(--text-primary)" }}>{member.name}</p>
                        <p style={{ fontSize: "11px", color: "var(--text-muted)" }}>{member.role}</p>
                      </div>
                      <span style={{
                        fontSize: "11px", fontWeight: 500, padding: "3px 10px", borderRadius: "20px",
                        background: member.status === "Active" ? "rgba(42,122,69,0.15)" : "rgba(201,168,76,0.15)",
                        color: member.status === "Active" ? "#4CAF82" : "#C9A84C",
                      }}>
                        {member.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSection === "security" && (
              <div className="card">
                <h2 style={sectionTitleStyle}>Security</h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {[
                    { label: "Password", desc: "Last changed 3 months ago", action: "Change", actionStyle: { color: "var(--crimson)" } },
                    { label: "Two-Factor Authentication", desc: "Adds an extra layer of security", action: "Enable", actionStyle: { color: "var(--crimson)", border: "1px solid var(--crimson)", padding: "5px 12px", borderRadius: "6px" } },
                    { label: "Active Sessions", desc: "1 active session on this device", action: "Sign out all", actionStyle: { color: "#E05555" } },
                  ].map(({ label, desc, action, actionStyle }) => (
                    <div key={label} style={{ padding: "14px", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--bg-raised)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <div>
                        <p style={{ fontSize: "13px", fontWeight: 500, color: "var(--text-primary)" }}>{label}</p>
                        <p style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "2px" }}>{desc}</p>
                      </div>
                      <button style={{ fontSize: "13px", background: "none", border: "none", cursor: "pointer", fontWeight: 500, ...actionStyle }}>{action}</button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
