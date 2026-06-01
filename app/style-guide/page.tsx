"use client";

const colors = [
  { name: "Heritage Crimson", hex: "#8B1A1A", usage: "Primary CTAs, active states, nav highlights", dark: true },
  { name: "Estate Gold", hex: "#C9A84C", usage: "Accents, highlights, revenue metrics", dark: true },
  { name: "Ink Black", hex: "#1A1A1A", usage: "Primary text, headings, dark elements", dark: true },
  { name: "Ivory Parchment", hex: "#FAF7F2", usage: "Main background, secondary surfaces", dark: false },
  { name: "Cool Grey", hex: "#E5E5E5", usage: "Borders, dividers, disabled states", dark: false },
  { name: "Pure White", hex: "#FFFFFF", usage: "Card backgrounds, modals, overlays", dark: false },
  { name: "Success Green", hex: "#2D7A4F", usage: "Confirmed status, positive metrics", dark: true },
  { name: "Info Blue", hex: "#2471A3", usage: "Informational states, links", dark: true },
];

const typeSamples = [
  { label: "Display Heading", font: "'Playfair Display', serif", size: "text-4xl", weight: "font-bold", sample: "The Embassy Catering" },
  { label: "Section Heading", font: "'Playfair Display', serif", size: "text-2xl", weight: "font-semibold", sample: "Sales Pipeline Overview" },
  { label: "Card Title", font: "'DM Sans', sans-serif", size: "text-base", weight: "font-semibold", sample: "Vandana Krishnamurthy" },
  { label: "Body Text", font: "'DM Sans', sans-serif", size: "text-sm", weight: "font-normal", sample: "Client wants a royal Mughal theme with live cooking stations." },
  { label: "Caption / Label", font: "'DM Sans', sans-serif", size: "text-xs", weight: "font-medium text-[#9B9B9B]", sample: "Last contacted 3 days ago" },
];

const statusBadges = [
  { label: "Enquiry", bg: "#EFF6FF", text: "#1D4ED8" },
  { label: "Tasting", bg: "#FFFBEB", text: "#92400E" },
  { label: "Proposal", bg: "#F0F9FF", text: "#075985" },
  { label: "Confirmed", bg: "#F0FDF4", text: "#166534" },
  { label: "High Priority", bg: "#FDF2F2", text: "#8B1A1A" },
  { label: "Medium Priority", bg: "#FEF9E7", text: "#92400E" },
  { label: "Low Priority", bg: "#F9F9F9", text: "#6B6B6B" },
];

const buttons = [
  { label: "Primary CTA", bg: "#8B1A1A", text: "white", desc: "Main actions" },
  { label: "Secondary", bg: "white", text: "#1A1A1A", border: "#E5E5E5", desc: "Supporting actions" },
  { label: "Gold Accent", bg: "#C9A84C", text: "white", desc: "Highlight actions" },
  { label: "Danger", bg: "#C0392B", text: "white", desc: "Destructive actions" },
  { label: "Ghost", bg: "transparent", text: "#8B1A1A", border: "#8B1A1A", desc: "Tertiary actions" },
];

const spacing = [2, 4, 6, 8, 12, 16, 24];

export default function StyleGuidePage() {
  return (
    <div className="min-h-screen bg-stone-50 p-8 font-sans space-y-12">
      {/* Header */}
      <div className="border-b border-neutral-200 pb-8">
        <div className="inline-flex items-center gap-2 bg-[#8B1A1A] text-white text-xs font-medium px-3 py-1 rounded-full mb-4">
          Design System v1.0
        </div>
        <h1 className="text-5xl font-serif font-bold text-neutral-900">Embassy CRM</h1>
        <p className="text-[#6B6B6B] mt-2 text-lg">Style Guide &amp; Design System</p>
        <p className="text-sm text-[#9B9B9B] mt-1">A premium design language for The Embassy Catering — Est. 1948</p>
      </div>

      {/* Color Palette */}
      <section>
        <h2 className="text-2xl font-serif font-semibold text-neutral-900 mb-2">Color Palette</h2>
        <p className="text-sm text-[#6B6B6B] mb-6">The Embassy brand palette reflects 75 years of heritage, luxury, and trust.</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {colors.map((color) => (
            <div key={color.hex} className="bg-white rounded-xl shadow-sm border border-neutral-200 overflow-hidden">
              <div
                className="h-20 flex items-end p-3"
                style={{ background: color.hex }}
              >
                <span className={`text-xs font-mono font-medium ${color.dark ? "text-white/80" : "text-neutral-900/60"}`}>
                  {color.hex}
                </span>
              </div>
              <div className="p-3">
                <p className="text-sm font-semibold text-neutral-900">{color.name}</p>
                <p className="text-xs text-[#9B9B9B] mt-0.5 leading-snug">{color.usage}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Typography */}
      <section>
        <h2 className="text-2xl font-serif font-semibold text-neutral-900 mb-2">Typography</h2>
        <p className="text-sm text-[#6B6B6B] mb-6">
          <strong>Playfair Display</strong> for headings (heritage, elegance) ·
          <strong> DM Sans</strong> for UI and body text (clean, readable)
        </p>
        <div className="bg-white rounded-xl shadow-sm border border-neutral-200 divide-y divide-[#F0EDE8]">
          {typeSamples.map((item) => (
            <div key={item.label} className="flex flex-col sm:flex-row sm:items-center gap-2 p-5">
              <div className="w-36 flex-shrink-0">
                <p className="text-xs text-[#9B9B9B] font-medium">{item.label}</p>
                <p className="text-[10px] text-[#C0B8B0] mt-0.5">{item.size} · {item.font.split(",")[0]}</p>
              </div>
              <p
                className={`${item.size} ${item.weight} text-neutral-900`}
                style={{ fontFamily: item.font }}
              >
                {item.sample}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Buttons */}
      <section>
        <h2 className="text-2xl font-serif font-semibold text-neutral-900 mb-2">Buttons</h2>
        <p className="text-sm text-[#6B6B6B] mb-6">Button hierarchy guides users through clear action paths.</p>
        <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
          <div className="flex flex-wrap gap-4">
            {buttons.map((btn) => (
              <div key={btn.label} className="flex flex-col items-center gap-2">
                <button
                  className="px-5 py-2.5 rounded-lg text-sm font-medium transition-all hover:opacity-90 active:scale-95"
                  style={{
                    background: btn.bg,
                    color: btn.text,
                    border: btn.border ? `1.5px solid ${btn.border}` : "none",
                  }}
                >
                  {btn.label}
                </button>
                <p className="text-[11px] text-[#9B9B9B]">{btn.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Status Badges */}
      <section>
        <h2 className="text-2xl font-serif font-semibold text-neutral-900 mb-2">Status Badges</h2>
        <p className="text-sm text-[#6B6B6B] mb-6">Semantic color coding for lead stages and priority levels.</p>
        <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
          <div className="flex flex-wrap gap-3">
            {statusBadges.map((badge) => (
              <span
                key={badge.label}
                className="text-xs font-semibold px-3 py-1.5 rounded-full"
                style={{ background: badge.bg, color: badge.text }}
              >
                {badge.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Spacing */}
      <section>
        <h2 className="text-2xl font-serif font-semibold text-neutral-900 mb-2">Spacing Scale</h2>
        <p className="text-sm text-[#6B6B6B] mb-6">4px base unit. All spacing is a multiple of 4.</p>
        <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
          <div className="flex flex-wrap items-end gap-6">
            {spacing.map((s) => (
              <div key={s} className="flex flex-col items-center gap-2">
                <div className="bg-[#8B1A1A] rounded" style={{ width: s * 4, height: s * 4 }} />
                <span className="text-[11px] text-[#9B9B9B]">{s * 4}px</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cards */}
      <section>
        <h2 className="text-2xl font-serif font-semibold text-neutral-900 mb-2">Card Components</h2>
        <p className="text-sm text-[#6B6B6B] mb-6">Card variants used across the dashboard.</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Metric card */}
          <div className="bg-white rounded-xl border border-neutral-200 p-5 shadow-sm">
            <p className="text-xs text-[#9B9B9B] uppercase tracking-wide font-medium">Metric Card</p>
            <p className="text-3xl font-serif font-bold text-neutral-900 mt-2">₹12.4L</p>
            <p className="text-xs text-[#2D7A4F] mt-1">↑ +18% vs last month</p>
          </div>
          {/* Lead card */}
          <div className="bg-white rounded-xl border border-neutral-200 p-4 shadow-sm">
            <p className="text-xs text-[#9B9B9B] font-medium mb-2">Lead Card</p>
            <p className="text-sm font-semibold text-neutral-900">Vandana Krishnamurthy</p>
            <p className="text-xs text-[#9B9B9B]">Wedding Reception · 450 guests</p>
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#F0EDE8]">
              <span className="text-sm font-bold">₹8.5L</span>
              <span className="text-[10px] px-2 py-0.5 bg-red-50 text-[#8B1A1A] rounded-full font-medium">Enquiry</span>
            </div>
          </div>
          {/* Info card */}
          <div className="bg-white rounded-xl border border-neutral-200 p-4 shadow-sm">
            <p className="text-xs text-[#9B9B9B] font-medium mb-3">Event Card</p>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#8B1A1A]" />
              <p className="text-sm font-semibold text-neutral-900">Wedding Reception</p>
            </div>
            <p className="text-xs text-[#9B9B9B]">Heritage Hall · Nov 22, 2025</p>
            <p className="text-xs text-[#9B9B9B]">500 guests · ₹9.4L</p>
          </div>
        </div>
      </section>

      <div className="border-t border-neutral-200 pt-8 text-center">
        <p className="text-xs text-[#C0B8B0]">Embassy CRM Design System · Digital Byte Solutions · 2025</p>
      </div>
    </div>
  );
}





