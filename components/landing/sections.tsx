"use client";

import { useState } from "react";

/* ── Shared styles ── */
const sectionBase: React.CSSProperties = {
  maxWidth: "1200px",
  margin: "0 auto",
  padding: "6rem 2.5rem",
};
const sectionLabel: React.CSSProperties = {
  fontSize: "0.72rem", fontWeight: 500,
  letterSpacing: "0.12em", textTransform: "uppercase" as const,
  color: "#4a9eff", display: "block", marginBottom: "0.75rem",
};
const sectionTitle = (light = false): React.CSSProperties => ({
  fontFamily: "Georgia, serif",
  fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
  lineHeight: 1.1, letterSpacing: "-0.02em",
  color: light ? "#111827" : "#e8edf5",
  marginBottom: "1rem",
});
const goldItalic: React.CSSProperties = {
  fontStyle: "italic",
  background: "linear-gradient(135deg, #4a9eff, #a8d4ff)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
};

/* ══════════════════════════════════════════════════════════════════
   SERVICES
══════════════════════════════════════════════════════════════════ */
const SERVICES = [
  {
    icon: "🌐",
    title: "Web Development",
    desc: "Blazing-fast, conversion-optimised websites and web apps built with modern frameworks like Next.js and React.",
  },
  {
    icon: "📱",
    title: "Mobile Apps",
    desc: "Native iOS & Android or cross-platform apps with React Native that feel truly premium and perform flawlessly.",
  },
  {
    icon: "⚙️",
    title: "Custom Software",
    desc: "Bespoke dashboards, automation tools, and enterprise systems engineered exactly around your workflow.",
  },
  {
    icon: "📈",
    title: "SEO & Growth",
    desc: "Data-driven SEO strategies, content optimization, and growth campaigns to rank higher and convert more.",
  },
];

function ServiceCard({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "#0d1119" : "#07090c",
        border: `0.5px solid ${hovered ? "rgba(74,158,255,0.2)" : "rgba(255,255,255,0.06)"}`,
        borderRadius: "16px",
        padding: "2rem",
        cursor: "default",
        transition: "all 0.3s ease",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow: hovered ? "0 20px 60px rgba(0,0,0,0.4)" : "none",
        position: "relative", overflow: "hidden",
      }}
    >
      {hovered && (
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse at 30% 30%, rgba(74,158,255,0.06) 0%, transparent 60%)",
          pointerEvents: "none",
        }} />
      )}
      <div style={{
        width: "44px", height: "44px", borderRadius: "10px",
        background: "rgba(74,158,255,0.08)",
        border: "0.5px solid rgba(74,158,255,0.15)",
        display: "flex", alignItems: "center", justifyContent: "center",
        marginBottom: "1.25rem", fontSize: "1.2rem",
      }}>
        {icon}
      </div>
      <div style={{
        fontFamily: "Georgia, serif", fontSize: "1.3rem",
        color: "#e8edf5", marginBottom: "0.6rem", letterSpacing: "-0.01em",
      }}>
        {title}
      </div>
      <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.88rem", lineHeight: 1.7, fontWeight: 300 }}>
        {desc}
      </p>
    </div>
  );
}

export function ServicesSection() {
  return (
    <div id="services" style={{ backgroundColor: "#07090c", borderTop: "0.5px solid rgba(255,255,255,0.05)" }}>
      <div style={sectionBase}>
        <span style={sectionLabel}>What We Build</span>
        <h2 style={sectionTitle()}>
          Crafted for every{" "}
          <em style={goldItalic}>digital need</em>
        </h2>
        <p style={{
          color: "rgba(255,255,255,0.45)", fontSize: "1rem", fontWeight: 300,
          maxWidth: "520px", lineHeight: 1.7, marginBottom: "3rem",
        }}>
          From pixel-perfect websites to powerful mobile apps and bespoke software — we build what your business demands.
        </p>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "1.5rem",
        }}>
          {SERVICES.map((s) => <ServiceCard key={s.title} {...s} />)}
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   HOW IT WORKS
══════════════════════════════════════════════════════════════════ */
const STEPS = [
  { num: "01", title: "Tell us your idea", desc: "Share your vision in a free discovery call. No jargon, just clarity about your goals." },
  { num: "02", title: "We plan & design", desc: "Our team maps architecture and creates stunning prototypes you can interact with." },
  { num: "03", title: "We build & deliver", desc: "Agile sprints, transparent progress updates, and on-time delivery — guaranteed." },
  { num: "04", title: "Support & scale", desc: "Ongoing maintenance, performance monitoring, and growth support as you expand." },
];

export function HowItWorksSection() {
  return (
    <div id="how" style={{ backgroundColor: "#0a0c11", borderTop: "0.5px solid rgba(255,255,255,0.05)" }}>
      <div style={sectionBase}>
        <span style={sectionLabel}>The Process</span>
        <h2 style={sectionTitle()}>
          Four steps to <em style={goldItalic}>something great</em>
        </h2>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "2rem", marginTop: "3rem",
        }}>
          {STEPS.map((step) => (
            <div key={step.num} style={{ textAlign: "center", padding: "1rem" }}>
              <div style={{
                width: "56px", height: "56px", borderRadius: "50%",
                background: "rgba(255,255,255,0.04)",
                border: "0.5px solid rgba(74,158,255,0.2)",
                display: "flex", alignItems: "center", justifyContent: "center",
                margin: "0 auto 1.5rem",
                fontFamily: "Georgia, serif", fontSize: "1rem", color: "#4a9eff",
              }}>
                {step.num}
              </div>
              <div style={{
                fontSize: "0.95rem", fontWeight: 500,
                color: "#e8edf5", marginBottom: "0.5rem",
              }}>
                {step.title}
              </div>
              <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.85rem", lineHeight: 1.65, fontWeight: 300 }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   PORTFOLIO
══════════════════════════════════════════════════════════════════ */
type FilterType = "all" | "web" | "app" | "software";
const PROJECTS = [
  { type: "web" as FilterType, icon: "◈", color: "#1a1012", title: "Lumina Commerce", desc: "High-conversion e-commerce with real-time inventory and AI recommendations." },
  { type: "app" as FilterType, icon: "◎", color: "#0f1a1a", title: "Pulse Fitness", desc: "iOS & Android health tracking with social coaching and AI workout planning." },
  { type: "software" as FilterType, icon: "⬡", color: "#1a1508", title: "FleetOps Dashboard", desc: "Enterprise fleet management with live GPS, driver analytics, and routing." },
  { type: "web" as FilterType, icon: "◇", color: "#100a1a", title: "Nova Agency", desc: "Award-winning portfolio with cinematic scroll animations and 3D elements." },
  { type: "app" as FilterType, icon: "○", color: "#081a10", title: "Zest Delivery", desc: "On-demand delivery app scaling across 12 cities with sub-30min fulfillment." },
  { type: "software" as FilterType, icon: "▣", color: "#1a0808", title: "CoreHR Suite", desc: "End-to-end HR platform with payroll, recruitment, and performance tools." },
];

function ProjectCard({ icon, color, title, desc }: { icon: string; color: string; title: string; desc: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: "16px", overflow: "hidden",
        background: "rgba(255,255,255,0.03)",
        border: `0.5px solid ${hovered ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.06)"}`,
        transition: "all 0.3s ease",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow: hovered ? "0 20px 60px rgba(0,0,0,0.5)" : "none",
        cursor: "pointer",
      }}
    >
      <div style={{
        height: "160px", background: color,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: "3rem", color: "rgba(255,255,255,0.08)",
        overflow: "hidden", transition: "transform 0.5s ease",
        transform: hovered ? "scale(1.04)" : "scale(1)",
      }}>
        {icon}
      </div>
      <div style={{ padding: "1.25rem" }}>
        <div style={{
          fontSize: "0.7rem", letterSpacing: "0.1em",
          textTransform: "uppercase", color: "#4a9eff",
          fontWeight: 500, marginBottom: "0.4rem",
        }}>
          Project
        </div>
        <div style={{
          fontFamily: "Georgia, serif", fontSize: "1.1rem",
          color: "#e8edf5", marginBottom: "0.4rem",
        }}>
          {title}
        </div>
        <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.82rem", lineHeight: 1.6 }}>
          {desc}
        </p>
      </div>
    </div>
  );
}

export function PortfolioSection() {
  const [filter, setFilter] = useState<FilterType>("all");
  const filters: FilterType[] = ["all", "web", "app", "software"];
  const filtered = PROJECTS.filter((p) => filter === "all" || p.type === filter);

  return (
    <div id="portfolio" style={{ backgroundColor: "#07090c", borderTop: "0.5px solid rgba(255,255,255,0.05)" }}>
      <div style={sectionBase}>
        <span style={sectionLabel}>Our Work</span>
        <h2 style={sectionTitle()}>
          Projects that <em style={goldItalic}>speak for themselves</em>
        </h2>
        <div style={{ display: "flex", gap: "0.5rem", marginTop: "2rem", marginBottom: "2.5rem", flexWrap: "wrap" }}>
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                padding: "0.5rem 1.25rem", borderRadius: "100px",
                fontSize: "0.8rem", fontWeight: 400,
                border: `0.5px solid ${filter === f ? "rgba(74,158,255,0.4)" : "rgba(255,255,255,0.1)"}`,
                background: filter === f ? "rgba(74,158,255,0.1)" : "transparent",
                color: filter === f ? "#4a9eff" : "rgba(255,255,255,0.45)",
                cursor: "pointer", transition: "all 0.2s", textTransform: "capitalize",
              }}
            >
              {f}
            </button>
          ))}
        </div>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "1.5rem",
        }}>
          {filtered.map((p) => <ProjectCard key={p.title} {...p} />)}
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   TESTIMONIALS
══════════════════════════════════════════════════════════════════ */
const TESTIMONIALS = [
  {
    initials: "AR",
    name: "Aditya Rao",
    role: "CEO, Meridian Group",
    text: "DoorKnob transformed our outdated platform into something truly world-class. The team's attention to detail and speed of delivery was extraordinary.",
  },
  {
    initials: "SK",
    name: "Sneha Kapoor",
    role: "Founder, Zest Delivery",
    text: "Our app went from idea to App Store in just 10 weeks. The process was seamless — design, development, and delivery all felt premium from start to finish.",
  },
  {
    initials: "MV",
    name: "Mohan Verma",
    role: "COO, FleetOps",
    text: "The custom software they built saves our ops team 20+ hours a week. ROI was visible in the very first month. Highly recommend DoorKnob.",
  },
];

export function TestimonialsSection() {
  return (
    <div id="trust" style={{ backgroundColor: "#0a0c11", borderTop: "0.5px solid rgba(255,255,255,0.05)" }}>
      <div style={sectionBase}>
        <span style={sectionLabel}>Trusted By</span>
        {/* Logos strip */}
        <div style={{
          display: "flex", gap: "3rem", alignItems: "center",
          justifyContent: "center", flexWrap: "wrap",
          marginBottom: "4rem", opacity: 0.35,
        }}>
          {["Meridian", "Vortex Labs", "Crestfield", "Orion Tech", "Novalex"].map((logo) => (
            <span key={logo} style={{
              fontFamily: "Georgia, serif", fontSize: "1.1rem",
              color: "#e8edf5", letterSpacing: "0.05em", fontStyle: "italic",
            }}>
              {logo}
            </span>
          ))}
        </div>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "1.5rem",
        }}>
          {TESTIMONIALS.map((t) => (
            <div key={t.name} style={{
              background: "rgba(255,255,255,0.03)",
              border: "0.5px solid rgba(255,255,255,0.07)",
              borderRadius: "16px", padding: "1.75rem",
            }}>
              <div style={{ display: "flex", gap: "3px", marginBottom: "1rem", color: "#4a9eff", fontSize: "0.9rem" }}>
                {"★★★★★"}
              </div>
              <p style={{
                color: "rgba(255,255,255,0.5)", fontSize: "0.88rem",
                lineHeight: 1.7, fontStyle: "italic", marginBottom: "1.5rem", fontWeight: 300,
              }}>
                &ldquo;{t.text}&rdquo;
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div style={{
                  width: "36px", height: "36px", borderRadius: "50%",
                  background: "rgba(74,158,255,0.1)",
                  border: "0.5px solid rgba(74,158,255,0.2)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "0.7rem", fontWeight: 600, color: "#4a9eff",
                }}>
                  {t.initials}
                </div>
                <div>
                  <div style={{ fontSize: "0.875rem", fontWeight: 500, color: "#e8edf5" }}>{t.name}</div>
                  <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.35)" }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
