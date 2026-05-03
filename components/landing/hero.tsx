"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const doorSceneRef = useRef<HTMLDivElement>(null);
  const doorPanelRef = useRef<HTMLDivElement>(null);
  const doorKnobRef = useRef<HTMLImageElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const logoOnDoorRef = useRef<HTMLDivElement>(null);
  const lightSpillRef = useRef<HTMLDivElement>(null);
  const glowBehindRef = useRef<HTMLDivElement>(null);
  const revealContentRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function remap(v: number, inMin: number, inMax: number, outMin: number, outMax: number) {
      return outMin + ((v - inMin) / (inMax - inMin)) * (outMax - outMin);
    }
    function clamp(v: number, a: number, b: number) {
      return Math.max(a, Math.min(b, v));
    }
    function easeInOut(t: number) {
      t = clamp(t, 0, 1);
      return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    }

    function tick() {
      const track = trackRef.current;
      if (!track) return;
      const trackH = track.offsetHeight - window.innerHeight;
      const raw = window.scrollY;
      const p = clamp(raw / trackH, 0, 1);

      const doorScene = doorSceneRef.current;
      const doorPanel = doorPanelRef.current;
      const heroContent = heroContentRef.current;
      const logoOnDoor = logoOnDoorRef.current;
      const lightSpill = lightSpillRef.current;
      const glowBehind = glowBehindRef.current;
      const revealContent = revealContentRef.current;
      const scrollCue = scrollCueRef.current;
      const doorKnob = doorKnobRef.current;

      if (!doorScene || !doorPanel || !heroContent || !logoOnDoor || !lightSpill || !glowBehind || !revealContent || !scrollCue || !doorKnob) return;

      // Phase 0: Logo fade in (0→0.12)
      const logoP = easeInOut(clamp(remap(p, 0, 0.12, 0, 1), 0, 1));
      logoOnDoor.style.opacity = String(logoP);
      logoOnDoor.style.transform = `translate(-50%,-50%) scale(${0.85 + logoP * 0.15})`;

      // Scroll cue fades
      scrollCue.style.opacity = String(clamp(1 - p * 8, 0, 1));

      // Phase 1: Hero text fades (0→0.20)
      const textFade = clamp(1 - p * 5.5, 0, 1);
      heroContent.style.opacity = String(textFade);
      heroContent.style.pointerEvents = textFade > 0.1 ? "all" : "none";

      // Phase 2: Zoom in (0.10→0.55)
      const zoomP = easeInOut(clamp(remap(p, 0.10, 0.55, 0, 1), 0, 1));
      const scale = 1 + zoomP * 3.5;
      doorScene.style.transform = `translate(-50%,-50%) scale(${scale})`;

      // Phase 3: Knob rotation + glow (0.40→0.65)
      const knobP = easeInOut(clamp(remap(p, 0.40, 0.65, 0, 1), 0, 1));
      const knobRot = -55 * knobP;
      doorKnob.style.transform = `rotate(${knobRot}deg)`;
      const glowStr = 0.5 + knobP * 1.5;
      doorKnob.style.filter = `drop-shadow(0 0 ${20 + knobP * 40}px rgba(74,158,255,${glowStr})) drop-shadow(0 0 ${6 + knobP * 20}px rgba(74,158,255,1))`;

      // Phase 4: Door opens (0.55→0.85)
      const doorP = easeInOut(clamp(remap(p, 0.55, 0.85, 0, 1), 0, 1));
      doorPanel.style.transform = `perspective(1200px) rotateY(-${doorP * 82}deg)`;
      lightSpill.style.opacity = String(doorP * 0.9);
      glowBehind.style.opacity = String(doorP * 0.8);

      // Logo fades as door opens
      logoOnDoor.style.opacity = String(logoP * (1 - doorP * 1.5));

      // Phase 5: Reveal content (0.84→1.0)
      const revP = easeInOut(clamp(remap(p, 0.84, 1.0, 0, 1), 0, 1));
      revealContent.style.opacity = String(revP);
      revealContent.style.transform = `translate(-50%,${40 - revP * 50}%)`;
      revealContent.style.pointerEvents = revP > 0.1 ? "all" : "none";

      // Fade door assembly as content reveals
      doorScene.style.opacity = p > 0.88 ? String(1 - clamp(remap(p, 0.88, 0.98, 0, 1), 0, 1)) : "1";
    }

    window.addEventListener("scroll", tick, { passive: true });
    tick();
    return () => window.removeEventListener("scroll", tick);
  }, []);

  const clickKnob = () => {
    const track = trackRef.current;
    if (!track) return;
    window.scrollTo({ top: track.offsetHeight * 0.45, behavior: "smooth" });
  };

  return (
    <div ref={trackRef} style={{ height: "500vh", position: "relative" }}>
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#07090c",
        }}
      >
        {/* Radial gradient bg */}
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse 100% 80% at 50% 50%, #0a0f1a 0%, #07090c 55%, #040508 100%)",
        }} />

        {/* Stars */}
        <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
          {Array.from({ length: 40 }).map((_, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                borderRadius: "50%",
                width: `${Math.random() * 2 + 0.5}px`,
                height: `${Math.random() * 2 + 0.5}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                background: `rgba(${Math.random() > 0.5 ? "74,158,255" : "150,200,255"},${Math.random() * 0.4 + 0.05})`,
                animation: `twinkle ${Math.random() * 3 + 2}s ease-in-out ${Math.random() * 3}s infinite alternate`,
              }}
            />
          ))}
        </div>

        {/* DOOR ASSEMBLY */}
        <div
          ref={doorSceneRef}
          style={{
            position: "absolute",
            top: "50%", left: "50%",
            transform: "translate(-50%,-50%)",
            width: "340px", height: "540px",
            transformOrigin: "center center",
            willChange: "transform, opacity",
          }}
        >
          {/* Glow behind */}
          <div
            ref={glowBehindRef}
            style={{
              position: "absolute", inset: "-40px",
              borderRadius: "50%",
              background: "radial-gradient(ellipse, rgba(74,158,255,0.6) 0%, rgba(74,158,255,0.2) 30%, transparent 70%)",
              opacity: 0,
              filter: "blur(20px)",
              pointerEvents: "none",
            }}
          />

          {/* Frame */}
          <div style={{
            position: "absolute", inset: "-18px -18px -4px -18px",
            borderRadius: "5px 5px 0 0",
            background: "linear-gradient(180deg, #1a1e28 0%, #0e1118 100%)",
            boxShadow: "inset 0 0 40px rgba(0,0,0,0.8), 0 0 80px rgba(0,0,0,0.9)",
          }} />
          <div style={{
            position: "absolute", inset: "-6px -6px 2px -6px",
            borderRadius: "3px 3px 0 0",
            border: "1.5px solid rgba(80,120,180,0.12)",
          }} />

          {/* Door Panel */}
          <div
            ref={doorPanelRef}
            style={{
              position: "absolute", inset: 0,
              borderRadius: "4px 4px 0 0",
              transformOrigin: "left center",
              willChange: "transform",
              background: "linear-gradient(160deg, #0d1119 0%, #0a0d15 50%, #080a10 100%)",
              boxShadow: "inset -8px 0 30px rgba(0,0,0,0.7), 4px 0 40px rgba(0,0,0,0.9)",
            }}
          >
            {/* Panel details */}
            <div style={{
              position: "absolute", inset: "22px",
              display: "grid", gridTemplateRows: "1fr 1fr", gap: "14px",
            }}>
              {[0, 1].map((i) => (
                <div key={i} style={{
                  border: "0.5px solid rgba(74,158,255,0.08)",
                  borderRadius: "3px", position: "relative",
                }}>
                  <div style={{
                    position: "absolute", inset: "5px",
                    border: "0.5px solid rgba(74,158,255,0.04)", borderRadius: "2px",
                  }} />
                </div>
              ))}
            </div>

            {/* Logo on door face */}
            <div
              ref={logoOnDoorRef}
              style={{
                position: "absolute", top: "36%", left: "50%",
                transform: "translate(-50%,-50%)",
                display: "flex", flexDirection: "column", alignItems: "center", gap: "0.75rem",
                opacity: 0, willChange: "opacity, transform",
              }}
            >
              <Image
                src="/doorknob-logo.png"
                alt="DoorKnob"
                width={90}
                height={90}
                style={{
                  objectFit: "contain",
                  filter: "drop-shadow(0 0 30px rgba(74,158,255,0.9)) drop-shadow(0 0 10px rgba(74,158,255,1))",
                }}
              />
              <span style={{
                fontFamily: "Georgia, serif",
                fontSize: "1.5rem",
                letterSpacing: "0.06em",
                color: "rgba(180,210,255,0.9)",
                textShadow: "0 0 30px rgba(74,158,255,0.8)",
              }}>
                DoorKnob
              </span>
            </div>

            {/* Light spill when opening */}
            <div
              ref={lightSpillRef}
              style={{
                position: "absolute", inset: 0,
                borderRadius: "4px 4px 0 0",
                background: "radial-gradient(ellipse at 35% 50%, rgba(74,158,255,0.45) 0%, rgba(100,180,255,0.15) 35%, transparent 65%)",
                opacity: 0, willChange: "opacity",
              }}
            />

            {/* Doorknob */}
            <div style={{
              position: "absolute", right: "26px", top: "52%",
              transform: "translateY(-50%)",
            }}>
              {/* Pulse rings */}
              {[90, 110].map((size, i) => (
                <div key={i} style={{
                  position: "absolute",
                  top: "50%", left: "50%",
                  transform: "translate(-50%,-50%)",
                  width: `${size}px`, height: `${size}px`,
                  borderRadius: "50%",
                  border: `1px solid rgba(74,158,255,${i === 0 ? 0.4 : 0.2})`,
                  animation: `ringPulse 2.5s ease-in-out ${i * 1.2}s infinite`,
                  pointerEvents: "none",
                }} />
              ))}
              <Image
                ref={doorKnobRef}
                src="/doorknob-logo.png"
                alt="Doorknob"
                width={64}
                height={64}
                onClick={clickKnob}
                style={{
                  objectFit: "contain",
                  cursor: "pointer",
                  filter: "drop-shadow(0 0 20px rgba(74,158,255,0.5)) drop-shadow(0 0 6px rgba(74,158,255,0.8))",
                  transformOrigin: "center",
                  transition: "filter 0.3s",
                  position: "relative", zIndex: 1,
                }}
              />
            </div>
          </div>
        </div>

        {/* HERO TEXT — initial view */}
        <div
          ref={heroContentRef}
          style={{
            position: "absolute", top: "50%", left: "50%",
            transform: "translate(-50%,-50%)",
            textAlign: "center",
            width: "min(700px, 88vw)",
            zIndex: 10,
            willChange: "opacity",
          }}
        >
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "0.5rem",
            background: "rgba(74,158,255,0.1)",
            border: "0.5px solid rgba(74,158,255,0.3)",
            color: "#7bbfff",
            fontSize: "0.72rem", fontWeight: 500,
            letterSpacing: "0.1em", textTransform: "uppercase",
            padding: "0.4rem 1rem", borderRadius: "100px",
            marginBottom: "2rem",
            animation: "fadeUpAnim 0.9s 0.4s ease forwards",
            opacity: 0,
          }}>
            ✦ Premium Digital Agency
          </div>
          <h1 style={{
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontSize: "clamp(2.8rem, 6.5vw, 5rem)",
            lineHeight: 1.05,
            letterSpacing: "-0.025em",
            color: "#e8edf5",
            marginBottom: "1.5rem",
            animation: "fadeUpAnim 0.9s 0.6s ease forwards",
            opacity: 0,
          }}>
            Open the Door to<br />
            <em style={{
              fontStyle: "italic",
              background: "linear-gradient(135deg, #4a9eff, #a8d4ff)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>
              Your Digital Future
            </em>
          </h1>
          <p style={{
            color: "rgba(255,255,255,0.5)",
            fontSize: "1.05rem",
            fontWeight: 300,
            lineHeight: 1.75,
            maxWidth: "460px",
            margin: "0 auto 2.5rem",
            animation: "fadeUpAnim 0.9s 0.8s ease forwards",
            opacity: 0,
          }}>
            We build websites, mobile apps & custom software that unlock your business&apos;s full potential.
          </p>
          <div style={{
            display: "flex", gap: "1rem", justifyContent: "center",
            animation: "fadeUpAnim 0.9s 1s ease forwards",
            opacity: 0,
          }}>
            <button
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              style={{
                background: "linear-gradient(135deg,#3a8ef0,#5badff)",
                color: "#fff", padding: "0.8rem 2.2rem",
                borderRadius: "100px", fontSize: "0.9rem", fontWeight: 500,
                border: "none", cursor: "pointer",
                boxShadow: "0 4px 20px rgba(74,158,255,0.3)",
                transition: "all 0.2s",
              }}
            >
              Book a Call
            </button>
            <button
              onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
              style={{
                background: "transparent", color: "#e8edf5",
                padding: "0.8rem 2.2rem", borderRadius: "100px",
                fontSize: "0.9rem", fontWeight: 400,
                border: "0.5px solid rgba(255,255,255,0.15)",
                cursor: "pointer", transition: "all 0.2s",
              }}
            >
              See Our Work →
            </button>
          </div>
        </div>

        {/* REVEAL FROM DOOR — appears after door opens */}
        <div
          ref={revealContentRef}
          style={{
            position: "absolute", top: "50%", left: "50%",
            transform: "translate(-50%, 40%)",
            width: "min(680px, 90vw)",
            opacity: 0, pointerEvents: "none",
            willChange: "opacity, transform",
            textAlign: "center", zIndex: 5,
          }}
        >
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "0.5rem",
            background: "rgba(74,158,255,0.1)",
            border: "0.5px solid rgba(74,158,255,0.3)",
            color: "#7bbfff",
            fontSize: "0.72rem", fontWeight: 500,
            letterSpacing: "0.1em", textTransform: "uppercase",
            padding: "0.4rem 1rem", borderRadius: "100px", marginBottom: "1.5rem",
          }}>
            ✦ What&apos;s inside
          </div>
          <h2 style={{
            fontFamily: "Georgia, serif",
            fontSize: "clamp(2rem, 4vw, 3.5rem)",
            lineHeight: 1.1, letterSpacing: "-0.02em",
            color: "#e8edf5", marginBottom: "1rem",
          }}>
            We craft digital<br />
            <em style={{
              background: "linear-gradient(135deg,#4a9eff,#a8d4ff)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>
              experiences that convert
            </em>
          </h2>
          <p style={{
            color: "rgba(255,255,255,0.5)",
            fontSize: "0.95rem", lineHeight: 1.75,
            maxWidth: "460px", margin: "0 auto 2rem",
          }}>
            From pixel-perfect interfaces to powerful backend systems — everything your business needs, delivered.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
            <button
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              style={{
                background: "linear-gradient(135deg,#3a8ef0,#5badff)",
                color: "#fff", padding: "0.8rem 2.2rem",
                borderRadius: "100px", fontSize: "0.9rem",
                fontWeight: 500, border: "none", cursor: "pointer",
                boxShadow: "0 4px 20px rgba(74,158,255,0.3)",
              }}
            >
              Start Your Project
            </button>
            <button
              onClick={() => document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" })}
              style={{
                background: "transparent", color: "#e8edf5",
                padding: "0.8rem 2.2rem", borderRadius: "100px",
                fontSize: "0.9rem", border: "0.5px solid rgba(255,255,255,0.15)", cursor: "pointer",
              }}
            >
              View Portfolio →
            </button>
          </div>
        </div>

        {/* Scroll cue */}
        <div
          ref={scrollCueRef}
          style={{
            position: "absolute", bottom: "2.5rem", left: "50%",
            transform: "translateX(-50%)",
            display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem",
            color: "rgba(255,255,255,0.25)",
            fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase",
            animation: "fadeUpAnim 0.9s 1.4s ease forwards", opacity: 0,
          }}
        >
          <span>Scroll to open</span>
          <div style={{
            width: "1px", height: "48px",
            background: "linear-gradient(to bottom, rgba(74,158,255,0.5), transparent)",
            animation: "scrollPulse 2s ease-in-out infinite",
          }} />
        </div>

        <style>{`
          @keyframes fadeUpAnim {
            from { opacity: 0; transform: translate(-50%,-50%) translateY(24px); }
            to { opacity: 1; transform: translate(-50%,-50%) translateY(0); }
          }
          @keyframes ringPulse {
            0%, 100% { transform: translate(-50%,-50%) scale(0.9); opacity: 0; }
            50% { transform: translate(-50%,-50%) scale(1.1); opacity: 1; }
          }
          @keyframes scrollPulse {
            0%, 100% { opacity: 0.3; transform: scaleY(0.6); }
            50% { opacity: 1; transform: scaleY(1); }
          }
          @keyframes twinkle {
            from { opacity: 0.05; }
            to { opacity: 0.4; }
          }
        `}</style>
      </div>
    </div>
  );
}
