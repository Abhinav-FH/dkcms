"use client";

import { useState } from "react";
import Link from "next/link";

/* ══════════════════════════════════════════════════════════════════
   CONTACT / LEAD FORM
══════════════════════════════════════════════════════════════════ */
export function ContactSection() {
  const [form, setForm] = useState({ name: "", contact: "", idea: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [detailedForm, setDetailedForm] = useState({
    name: "", email: "", projectType: "", budget: "", timeline: "", description: "",
  });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((p) => ({ ...p, [k]: e.target.value }));

  const setD = (k: keyof typeof detailedForm) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setDetailedForm((p) => ({ ...p, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setSubmitted(true);
    setLoading(false);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "rgba(255,255,255,0.04)",
    border: "0.5px solid rgba(255,255,255,0.1)",
    borderRadius: "10px",
    padding: "0.75rem 1rem",
    color: "#e8edf5",
    fontSize: "0.9rem",
    outline: "none",
    fontFamily: "inherit",
    transition: "border-color 0.2s",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "0.78rem",
    fontWeight: 500,
    color: "rgba(255,255,255,0.45)",
    letterSpacing: "0.04em",
    marginBottom: "0.4rem",
    textTransform: "uppercase",
  };

  return (
    <div id="contact" style={{ backgroundColor: "#07090c", borderTop: "0.5px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "6rem 2.5rem" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "5rem",
          alignItems: "start",
        }}
          className="contact-grid"
        >
          {/* Left */}
          <div>
            <span style={{
              fontSize: "0.72rem", fontWeight: 500,
              letterSpacing: "0.12em", textTransform: "uppercase" as const,
              color: "#4a9eff", display: "block", marginBottom: "0.75rem",
            }}>
              Start Here
            </span>
            <h2 style={{
              fontFamily: "Georgia, serif",
              fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
              lineHeight: 1.1, letterSpacing: "-0.02em",
              color: "#e8edf5", marginBottom: "1rem",
            }}>
              Let&apos;s build something{" "}
              <em style={{
                fontStyle: "italic",
                background: "linear-gradient(135deg,#4a9eff,#a8d4ff)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              }}>
                remarkable
              </em>
            </h2>
            <p style={{
              color: "rgba(255,255,255,0.45)", fontSize: "0.95rem",
              lineHeight: 1.7, fontWeight: 300, marginBottom: "2rem",
            }}>
              Drop your details — no sales pressure, just a real conversation about your idea. We respond within 24 hours.
            </p>
            {[
              "Free discovery call",
              "Transparent, fixed pricing",
              "Delivery in 4–12 weeks",
              "6-month post-launch support",
            ].map((item) => (
              <div key={item} style={{
                display: "flex", alignItems: "center", gap: "0.75rem",
                marginBottom: "0.9rem",
              }}>
                <span style={{ color: "#4a9eff", fontSize: "0.8rem" }}>✦</span>
                <span style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.875rem" }}>{item}</span>
              </div>
            ))}

            <button
              onClick={() => setModalOpen(true)}
              style={{
                marginTop: "1.5rem", display: "inline-flex",
                alignItems: "center", gap: "0.5rem",
                background: "none", border: "none",
                color: "#4a9eff", fontSize: "0.875rem",
                cursor: "pointer", padding: 0, fontFamily: "inherit",
                transition: "gap 0.2s",
              }}
            >
              Have a detailed project? → Full brief form
            </button>
          </div>

          {/* Right — Form */}
          <div style={{
            background: "rgba(255,255,255,0.03)",
            border: "0.5px solid rgba(255,255,255,0.08)",
            borderRadius: "20px", padding: "2.5rem",
          }}>
            {submitted ? (
              <div style={{ textAlign: "center", padding: "2rem 0" }}>
                <div style={{
                  width: "56px", height: "56px", borderRadius: "50%",
                  background: "rgba(74,158,255,0.15)",
                  border: "0.5px solid rgba(74,158,255,0.3)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  margin: "0 auto 1rem", fontSize: "1.5rem",
                }}>
                  ✓
                </div>
                <p style={{ color: "#e8edf5", fontWeight: 500, marginBottom: "0.5rem" }}>
                  Request sent!
                </p>
                <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.875rem" }}>
                  We&apos;ll reach out within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                <div>
                  <label style={labelStyle}>Your Name</label>
                  <input
                    style={inputStyle}
                    type="text"
                    placeholder="Priya Sharma"
                    value={form.name}
                    onChange={set("name")}
                    required
                    onFocus={(e) => (e.target.style.borderColor = "rgba(74,158,255,0.5)")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Email or Phone</label>
                  <input
                    style={inputStyle}
                    type="text"
                    placeholder="priya@company.com"
                    value={form.contact}
                    onChange={set("contact")}
                    required
                    onFocus={(e) => (e.target.style.borderColor = "rgba(74,158,255,0.5)")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Brief idea <span style={{ textTransform: "none", opacity: 0.5 }}>(optional)</span></label>
                  <textarea
                    style={{ ...inputStyle, height: "90px", resize: "none", lineHeight: 1.6 }}
                    placeholder="I need a mobile app for..."
                    value={form.idea}
                    onChange={set("idea")}
                    onFocus={(e) => (e.target.style.borderColor = "rgba(74,158,255,0.5)")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    background: "linear-gradient(135deg,#3a8ef0,#5badff)",
                    color: "#fff", padding: "0.9rem",
                    borderRadius: "100px", fontSize: "0.9rem", fontWeight: 500,
                    border: "none", cursor: loading ? "not-allowed" : "pointer",
                    opacity: loading ? 0.7 : 1,
                    boxShadow: "0 4px 20px rgba(74,158,255,0.25)",
                    transition: "all 0.2s",
                    marginTop: "0.5rem",
                  }}
                >
                  {loading ? "Sending..." : "Request Free Consultation →"}
                </button>
                <p style={{
                  textAlign: "center", fontSize: "0.75rem",
                  color: "rgba(255,255,255,0.25)", margin: 0,
                }}>
                  We&apos;ll contact you within 24 hours ✦ No spam, ever
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Detailed Modal */}
      {modalOpen && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 200,
          background: "rgba(0,0,0,0.8)", backdropFilter: "blur(8px)",
          display: "flex", alignItems: "center", justifyContent: "center",
          padding: "1rem",
        }}
          onClick={(e) => e.target === e.currentTarget && setModalOpen(false)}
        >
          <div style={{
            background: "#0d1119",
            border: "0.5px solid rgba(255,255,255,0.12)",
            borderRadius: "20px", padding: "2.5rem",
            width: "min(560px, 100%)",
            maxHeight: "85vh", overflowY: "auto",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "1.5rem" }}>
              <div>
                <h3 style={{ fontFamily: "Georgia, serif", fontSize: "1.5rem", color: "#e8edf5" }}>Detailed Project Brief</h3>
                <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.85rem", marginTop: "0.25rem" }}>Tell us everything about your project</p>
              </div>
              <button onClick={() => setModalOpen(false)} style={{
                background: "none", border: "none", color: "rgba(255,255,255,0.4)",
                fontSize: "1.5rem", cursor: "pointer", lineHeight: 1,
              }}>×</button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              {[
                { label: "Your Name", key: "name" as const, type: "text", placeholder: "Full name" },
                { label: "Email", key: "email" as const, type: "email", placeholder: "email@company.com" },
              ].map((f) => (
                <div key={f.key}>
                  <label style={labelStyle}>{f.label}</label>
                  <input style={inputStyle} type={f.type} placeholder={f.placeholder}
                    value={detailedForm[f.key]} onChange={setD(f.key)}
                    onFocus={(e) => (e.target.style.borderColor = "rgba(74,158,255,0.5)")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                  />
                </div>
              ))}
              {[
                { label: "Project Type", key: "projectType" as const, options: ["Website / Web App", "Mobile App (iOS/Android)", "Custom Software", "SEO & Growth", "Redesign / Revamp"] },
                { label: "Budget Range", key: "budget" as const, options: ["₹2L – ₹5L", "₹5L – ₹15L", "₹15L – ₹40L", "₹40L+"] },
                { label: "Timeline", key: "timeline" as const, options: ["ASAP (1–4 weeks)", "1–3 months", "3–6 months", "Flexible"] },
              ].map((f) => (
                <div key={f.key}>
                  <label style={labelStyle}>{f.label}</label>
                  <select style={{ ...inputStyle, appearance: "none", cursor: "pointer" }}
                    value={detailedForm[f.key]} onChange={setD(f.key)}
                    onFocus={(e) => (e.target.style.borderColor = "rgba(74,158,255,0.5)")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                  >
                    <option value="">Select...</option>
                    {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
              ))}
              <div>
                <label style={labelStyle}>Project Description</label>
                <textarea
                  style={{ ...inputStyle, height: "110px", resize: "none", lineHeight: 1.6 }}
                  placeholder="Tell us about your project, target audience, and key features..."
                  value={detailedForm.description}
                  onChange={setD("description")}
                  onFocus={(e) => (e.target.style.borderColor = "rgba(74,158,255,0.5)")}
                  onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                />
              </div>
              <button
                style={{
                  background: "linear-gradient(135deg,#3a8ef0,#5badff)",
                  color: "#fff", padding: "0.9rem",
                  borderRadius: "100px", fontSize: "0.9rem", fontWeight: 500,
                  border: "none", cursor: "pointer",
                  boxShadow: "0 4px 20px rgba(74,158,255,0.25)",
                }}
                onClick={() => { setModalOpen(false); setSubmitted(true); }}
              >
                Submit Project Brief →
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   CTA STRIP
══════════════════════════════════════════════════════════════════ */
export function CTASection() {
  return (
    <div style={{
      backgroundColor: "#0a0c11",
      borderTop: "0.5px solid rgba(74,158,255,0.12)",
      borderBottom: "0.5px solid rgba(74,158,255,0.08)",
      padding: "5rem 2.5rem",
      textAlign: "center",
    }}>
      <h2 style={{
        fontFamily: "Georgia, serif",
        fontSize: "clamp(2rem, 4vw, 3rem)",
        lineHeight: 1.1, letterSpacing: "-0.02em",
        color: "#e8edf5", marginBottom: "2rem",
      }}>
        Let&apos;s build something{" "}
        <em style={{
          fontStyle: "italic",
          background: "linear-gradient(135deg,#4a9eff,#a8d4ff)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>
          amazing together
        </em>
      </h2>
      <button
        onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
        style={{
          background: "linear-gradient(135deg,#3a8ef0,#5badff)",
          color: "#fff", padding: "0.9rem 2.5rem",
          borderRadius: "100px", fontSize: "1rem", fontWeight: 500,
          border: "none", cursor: "pointer",
          boxShadow: "0 8px 24px rgba(74,158,255,0.3)",
          transition: "all 0.2s",
        }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(74,158,255,0.4)"; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 8px 24px rgba(74,158,255,0.3)"; }}
      >
        Book a Call →
      </button>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   FOOTER
══════════════════════════════════════════════════════════════════ */
export function LandingFooter() {
  return (
    <footer style={{
      backgroundColor: "#07090c",
      borderTop: "0.5px solid rgba(255,255,255,0.06)",
      padding: "2.5rem",
    }}>
      <div style={{
        maxWidth: "1200px", margin: "0 auto",
        display: "flex", justifyContent: "space-between",
        alignItems: "center", flexWrap: "wrap", gap: "1.5rem",
      }}>
        <div>
          <div style={{
            fontFamily: "Georgia, serif", fontSize: "1.2rem",
            color: "#e8edf5", display: "flex", alignItems: "center", gap: "0.5rem",
            marginBottom: "0.4rem",
          }}>
            <span style={{
              width: "7px", height: "7px", borderRadius: "50%",
              background: "#4a9eff", display: "inline-block",
              boxShadow: "0 0 8px rgba(74,158,255,0.8)",
            }} />
            DoorKnob
          </div>
          <p style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.25)" }}>
            © {new Date().getFullYear()} DoorKnob Agency. All rights reserved.
          </p>
        </div>
        <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap", alignItems: "center" }}>
          {["services", "portfolio", "contact"].map((link) => (
            <button
              key={link}
              onClick={() => document.getElementById(link)?.scrollIntoView({ behavior: "smooth" })}
              style={{
                background: "none", border: "none",
                color: "rgba(255,255,255,0.35)", fontSize: "0.85rem",
                cursor: "pointer", textTransform: "capitalize", fontFamily: "inherit",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.7)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.35)")}
            >
              {link.charAt(0).toUpperCase() + link.slice(1)}
            </button>
          ))}
          <Link href="/login" style={{
            color: "#4a9eff", fontSize: "0.85rem", textDecoration: "none",
            border: "0.5px solid rgba(74,158,255,0.3)",
            padding: "0.35rem 0.9rem", borderRadius: "100px",
            transition: "all 0.2s",
          }}>
            Sign In
          </Link>
        </div>
      </div>
    </footer>
  );
}
