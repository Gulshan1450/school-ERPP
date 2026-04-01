import { useNavigate } from "react-router-dom";

function Cloud({ style }) {
  return (
    <div className="absolute pointer-events-none" style={style}>
      <svg width="68" height="40" viewBox="0 0 72 42" fill="none">
        <ellipse cx="36" cy="32" rx="28" ry="11" fill="white" />
        <ellipse cx="22" cy="26" rx="14" ry="12" fill="white" />
        <ellipse cx="48" cy="26" rx="14" ry="12" fill="white" />
        <ellipse cx="36" cy="20" rx="16" ry="14" fill="white" />
      </svg>
    </div>
  );
}

export default function ThankYou() {
  const navigate = useNavigate();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@700;800;900&family=Poppins:wght@400;500;600&display=swap');

        @keyframes floatUp {
          0%   { opacity: 0; transform: translateY(30px) scale(0.95); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes pulse-ring {
          0%   { transform: scale(0.9); opacity: 0.6; }
          70%  { transform: scale(1.15); opacity: 0; }
          100% { transform: scale(1.15); opacity: 0; }
        }
        .ty-card { animation: floatUp 0.5s ease forwards; }
        .ty-ring {
          position: absolute; inset: -10px; border-radius: 50%;
          border: 3px solid rgba(255,255,255,0.5);
          animation: pulse-ring 2s ease-out infinite;
        }
        .ty-btn {
          display: inline-block;
          padding: 14px 36px;
          border-radius: 12px;
          font-family: 'Nunito', sans-serif;
          font-weight: 900;
          font-size: 0.85rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #fff;
          background: linear-gradient(135deg, #14c8e0 0%, #1db8e6 60%, #2aace0 100%);
          box-shadow: 0 8px 24px -6px rgba(20,200,224,0.55);
          border: none;
          cursor: pointer;
          transition: filter 0.15s, transform 0.15s;
        }
        .ty-btn:hover { filter: brightness(1.1); transform: translateY(-2px); }

        .dot-bg {
          background-image: radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px);
          background-size: 38px 38px;
        }
      `}</style>

      <div
        className="dot-bg relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
        style={{
          background: "linear-gradient(175deg,#14c8e0 0%,#1db8e6 35%,#2aace0 65%,#40b8e8 100%)",
          fontFamily: "'Poppins', sans-serif",
        }}
      >
        {/* Clouds — same as Hero */}
        <Cloud style={{ top: "8%",  left: "6%"  }} />
        <Cloud style={{ top: "12%", right: "8%"  }} />
        <Cloud style={{ top: "55%", left: "3%"  }} />
        <Cloud style={{ top: "65%", right: "5%"  }} />

        {/* Card */}
        <div
          className="ty-card relative z-10 text-center px-8 py-12 mx-4"
          style={{
            background: "rgba(255,255,255,0.18)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            borderRadius: 24,
            border: "2px solid rgba(255,255,255,0.35)",
            boxShadow: "0 24px 64px -12px rgba(13,19,38,0.28)",
            maxWidth: 520,
            width: "100%",
          }}
        >
          {/* Emoji with pulse ring */}
          <div className="relative inline-flex items-center justify-center mb-6" style={{ width: 80, height: 80 }}>
            <div className="ty-ring" />
            <div
              style={{
                width: 80, height: 80, borderRadius: "50%",
                background: "rgba(255,255,255,0.25)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 38,
              }}
            >
              🎉
            </div>
          </div>

          <h1
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontWeight: 900,
              fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
              color: "#fff",
              margin: "0 0 12px",
              textShadow: "0 2px 12px rgba(0,0,0,0.12)",
              letterSpacing: "-0.02em",
            }}
          >
            Thank You!
          </h1>

          <p
            style={{
              color: "rgba(255,255,255,0.92)",
              fontSize: "1rem",
              lineHeight: 1.65,
              margin: "0 0 8px",
            }}
          >
            Your marketing plan request has been{" "}
            <strong style={{ color: "#fff" }}>submitted successfully.</strong>
          </p>

          <p
            style={{
              color: "rgba(255,255,255,0.78)",
              fontSize: "0.9rem",
              lineHeight: 1.6,
              margin: "0 0 32px",
            }}
          >
            Our team will review your details and send your custom marketing plan & pricing options to your inbox shortly. 📬
          </p>

          {/* Divider */}
          <div style={{ height: 1, background: "rgba(255,255,255,0.25)", margin: "0 0 28px" }} />

          <button className="ty-btn" onClick={() => navigate("/")}>
            ← Back to Home
          </button>
        </div>

        {/* Bottom wave — matches hero zigzag style */}
        <div
          className="absolute bottom-0 left-0 w-full pointer-events-none"
          style={{ lineHeight: 0, zIndex: 5 }}
        >
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="block w-full" style={{ height: 60 }} />
        </div>
      </div>
    </>
  );
}