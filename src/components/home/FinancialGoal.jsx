import React, { useEffect, useRef, useState } from "react";
import {
  BadgeDollarSign,
  CircleDollarSign,
  ShieldCheck,
  Target,
  TrendingUp,
} from "lucide-react";

const items = [
  {
    Icon: TrendingUp,
    color: "#e8891b",
    title: "Revenue Growth Targets",
    desc: "We tie your financial goals directly to measurable revenue growth strategies.",
  },
  {
    Icon: BadgeDollarSign,
    color: "#2c8d6e",
    title: "Profit Margin Improvement",
    desc: "Identify inefficiencies and grow margins with smarter budget allocation.",
  },
  {
    Icon: Target,
    color: "#e8891b",
    title: "Cost Optimization Initiatives",
    desc: "Cut waste and invest more in high-return channels.",
  },
  {
    Icon: CircleDollarSign,
    color: "#2c8d6e",
    title: "Investment Return Objectives",
    desc: "Ensure maximum ROI from every marketing investment.",
  },
  {
    Icon: ShieldCheck,
    color: "#e8891b",
    title: "Risk Mitigation Strategies",
    desc: "Diversify channels to protect your marketing budget.",
  },
];

// Arc curve like original slide
const arcOffset = [0, 28, 52, 28, 0];

function useInView() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function DiamondIcon({ Icon, color }) {
  return (
    <div style={{
      width: 44, height: 44, flexShrink: 0,
      background: `linear-gradient(145deg, ${color}, ${color}bb)`,
      borderRadius: 10,
      transform: "rotate(45deg)",
      display: "flex", alignItems: "center", justifyContent: "center",
      boxShadow: `0 5px 16px ${color}44`,
    }}>
      <div style={{ transform: "rotate(-45deg)", display: "flex" }}>
        <Icon color="#fff" size={17} strokeWidth={2.4} />
      </div>
    </div>
  );
}

export default function FinancialGoal() {
  const [sectionRef, visible] = useInView();
  const [hovered, setHovered] = useState(null);

  return (
    <section
      ref={sectionRef}
      style={{
        background: "linear-gradient(155deg, #f4f5f9 0%, #edf0f7 50%, #eef4f1 100%)",
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "60px 28px",
        boxSizing: "border-box",
        fontFamily: "'Nunito', 'Segoe UI', sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Dot grid */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: "radial-gradient(circle, rgba(44,141,110,0.065) 1px, transparent 1px)",
        backgroundSize: "26px 26px",
      }} />

      {/* Soft blobs */}
      <div style={{
        position: "absolute", top: -80, right: -80, width: 340, height: 340, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(232,137,27,0.08), transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: -60, left: -60, width: 300, height: 300, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(44,141,110,0.07), transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 960, width: "100%", position: "relative", zIndex: 1 }}>

        {/* HEADER */}
        <div style={{
          textAlign: "center", marginBottom: 42,
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(18px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
        }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 7,
            background: "rgba(44,141,110,0.09)", border: "1px solid rgba(44,141,110,0.2)",
            borderRadius: 40, padding: "4px 14px", marginBottom: 14,
          }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#2c8d6e" }} />
            <span style={{ fontSize: 10.5, color: "#2c8d6e", fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase" }}>
              Strategic Financial Goals
            </span>
          </div>

          <h1 style={{
            fontSize: "clamp(22px, 3vw, 32px)",
            fontWeight: 800, color: "#0d1022",
            lineHeight: 1.3, margin: "0 0 10px",
            letterSpacing: "-0.015em",
          }}>
            We Tie Your{" "}
            <span style={{
              background: "#0d1022", color: "#fff",
              padding: "2px 11px 4px", borderRadius: 7, display: "inline-block",
            }}>Financial Goals</span>
            <br />
            To The Best Marketing Opportunities
          </h1>

          <p style={{ color: "#7c8599", fontSize: 13, maxWidth: 390, margin: "0 auto", lineHeight: 1.7 }}>
            Is your current budget allocation the best? We'll show you in{" "}
            <span style={{ color: "#e07070", fontWeight: 700 }}>your free marketing plan.</span>
          </p>
        </div>

        {/* MAIN LAYOUT */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 20,
        }}>

          {/* LEFT — circle */}
          
<div style={{
  flexShrink: 0,
  opacity: visible ? 1 : 0,
  transform: visible ? "scale(1)" : "scale(0.88)",
  transition: "opacity 0.7s ease 0.15s, transform 0.7s ease 0.15s",
}}>
  <div style={{ position: "relative", width: 236, height: 236 }}>
    <img
      src="/FinancialGoals.jpg"
      alt="growth"
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        borderRadius: "50%", // agar round chahiye to rakho, warna hata do
      }}
    />
  </div>
</div>
          {/* RIGHT — item cards */}
        <div 
  style={{ 
    flex: 1, 
    display: "flex", 
    flexDirection: "column", 
    gap: 8,
    marginLeft: "80px", // 👈 yaha increase karo (40 → 60 → 80 as needed)
    width: "200px"
  }}
>
            {items.map(({ Icon, color, title, desc }, i) => (
              <div
                key={i}
                style={{
                  marginLeft: arcOffset[i],
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateX(0)" : "translateX(22px)",
                  transition: `opacity 0.5s ease ${0.07 * i + 0.25}s, transform 0.5s ease ${0.07 * i + 0.25}s`,
                }}
              >
                <div
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  style={{
                    display: "flex", alignItems: "center", gap: 12,
                    background: hovered === i ? "#ffffff" : "rgba(255,255,255,0.68)",
                    border: `1.5px solid ${hovered === i ? color + "40" : "rgba(0,0,0,0.065)"}`,
                    borderRadius: 13,
                    padding: "10px 15px",
                    backdropFilter: "blur(6px)",
                    boxShadow: hovered === i
                      ? `0 6px 22px ${color}1a, 0 2px 6px rgba(0,0,0,0.05)`
                      : "0 2px 6px rgba(0,0,0,0.05)",
                    transform: hovered === i ? "translateX(5px)" : "translateX(0)",
                    transition: "all 0.22s ease",
                    cursor: "default",
                  }}
                >
                  <DiamondIcon Icon={Icon} color={color} />
                  <div>
                    <h3 style={{
                      margin: 0, fontSize: 12.5, fontWeight: 800,
                      color: "#1d2030", letterSpacing: "-0.01em",
                    }}>{title}</h3>
                    <p style={{
                      margin: "2px 0 0", fontSize: 11, color: "#7c8599", lineHeight: 1.55,
                    }}>{desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div style={{
          display: "flex", justifyContent: "center", marginTop: 42,
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(14px)",
          transition: "opacity 0.6s ease 0.72s, transform 0.6s ease 0.72s",
        }}>
          <button
            style={{
              background: "#f3877f", color: "#fff", border: "none",
              padding: "13px 36px", borderRadius: 12,
              fontSize: 12, fontWeight: 800, letterSpacing: "0.1em",
              textTransform: "uppercase", cursor: "pointer",
              boxShadow: "6px 6px 0 #596184",
              transition: "transform 0.18s, box-shadow 0.18s",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translate(-2px,-2px)";
              e.currentTarget.style.boxShadow = "9px 9px 0 #596184";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "translate(0,0)";
              e.currentTarget.style.boxShadow = "6px 6px 0 #596184";
            }}
          >
            Get Your Free Marketing Plan
          </button>
        </div>
      </div>

      <style>{`
        @keyframes rotateCW {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}