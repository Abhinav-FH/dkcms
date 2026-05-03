"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export function LandingNav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: scrolled ? "0.9rem 2.5rem" : "1.3rem 2.5rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: scrolled
          ? "rgba(7,9,12,0.88)"
          : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "0.5px solid rgba(255,255,255,0.07)" : "none",
        transition: "all 0.3s ease",
      }}
    >
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
        <Image
          src="/doorknob-logo.png"
          alt="DoorKnob"
          width={28}
          height={28}
          style={{ filter: "drop-shadow(0 0 8px rgba(74,158,255,0.7))" }}
        />
        <span
          style={{
            fontFamily: "Georgia, serif",
            fontSize: "1.25rem",
            fontWeight: "600",
            color: "#e8edf5",
            letterSpacing: "-0.01em",
          }}
        >
          DoorKnob
        </span>
      </div>

      {/* Desktop Links */}
      <div
        style={{
          display: "flex",
          gap: "2rem",
          alignItems: "center",
        }}
        className="hidden-mobile"
      >
        {["services", "how", "portfolio", "contact"].map((s) => (
          <button
            key={s}
            onClick={() => scrollTo(s)}
            style={{
              background: "none",
              border: "none",
              color: "rgba(255,255,255,0.55)",
              fontSize: "0.875rem",
              cursor: "pointer",
              textTransform: "capitalize",
              padding: 0,
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = "rgba(255,255,255,0.9)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "rgba(255,255,255,0.55)")
            }
          >
            {s === "how" ? "Process" : s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
        <Link
          href="/login"
          style={{
            background: "linear-gradient(135deg,#3a8ef0,#5badff)",
            color: "#fff",
            padding: "0.5rem 1.4rem",
            borderRadius: "100px",
            fontSize: "0.85rem",
            fontWeight: "500",
            textDecoration: "none",
            boxShadow: "0 4px 16px rgba(74,158,255,0.3)",
            transition: "all 0.2s",
          }}
        >
          Sign In
        </Link>
      </div>

      {/* Mobile hamburger */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        style={{
          display: "none",
          background: "none",
          border: "none",
          color: "#e8edf5",
          cursor: "pointer",
          fontSize: "1.4rem",
        }}
        className="show-mobile"
      >
        {mobileOpen ? "✕" : "☰"}
      </button>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            background: "#0d0f14",
            borderBottom: "0.5px solid rgba(255,255,255,0.1)",
            padding: "1rem 2rem",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
          }}
        >
          {["services", "how", "portfolio", "contact"].map((s) => (
            <button
              key={s}
              onClick={() => scrollTo(s)}
              style={{
                background: "none",
                border: "none",
                color: "rgba(255,255,255,0.7)",
                fontSize: "1rem",
                cursor: "pointer",
                textAlign: "left",
                padding: "0.25rem 0",
                textTransform: "capitalize",
              }}
            >
              {s === "how" ? "Process" : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
          <Link
            href="/login"
            style={{
              background: "linear-gradient(135deg,#3a8ef0,#5badff)",
              color: "#fff",
              padding: "0.75rem 1.5rem",
              borderRadius: "100px",
              fontSize: "0.9rem",
              fontWeight: "500",
              textDecoration: "none",
              textAlign: "center",
            }}
          >
            Sign In
          </Link>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
