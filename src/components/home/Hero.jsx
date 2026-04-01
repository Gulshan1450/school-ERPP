import { useEffect, useState } from "react";
import MoneyFlyButton from "../ui/Moneyflybutton";
import FreeMarketingPlan from "../freemarektingPlane/FreeMarketingPlan";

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

const ROTATING_TEXTS = [
  "Generates High Quality Leads",
  "Automates Your Sales Process",
  "Increases Your Conversions",
  "Scales Your Business Faster",
];

export default function Hero() {


  const [textIdx, setTextIdx] = useState(0);
  const [fade, setFade] = useState(true);

  // ✅ MODAL STATE (ADDED)
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setTextIdx((i) => (i + 1) % ROTATING_TEXTS.length);
        setFade(true);
      }, 350);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@700;800;900&family=Poppins:wght@400;500;600&display=swap');

        .hl-rotate {
          display: inline-block;
          background: #1b2c50;
          color: white;
          padding: 3px 16px 6px;
          border-radius: 8px;
          transition: opacity 0.35s ease;
        }
        .hl-rotate.fade-in { opacity: 1; }
        .hl-rotate.fade-out { opacity: 0; }

        @keyframes folderBob {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-16px); }
        }
        .folder-bob {  folderBob 3.4s ease-in-out infinite; }

        .lbl {
          background: white;
          border: 2.5px solid #515979;
          border-radius: 999px;
          padding: 7px 18px;
          font-family: 'Nunito', sans-serif;
          font-weight: 900;
          font-size: 0.82rem;
          color: #1e2a42;
          white-space: nowrap;
          box-shadow: 0 4px 14px rgba(0,0,0,0.12);
          position: absolute;
          z-index: 25;
        }

        .zigzag {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          z-index: 30;
          line-height: 0;
        }

        @media (max-width: 768px) {
          .folder-stage { height: 300px !important; }
          .lbl { font-size: 0.7rem !important; padding: 5px 12px !important; }
          .lbl-l1 { left: 1% !important; top: 5% !important; }
          .lbl-l2 { left: 0% !important; top: 38% !important; }
          .lbl-l3 { left: 1% !important; top: 68% !important; }
          .lbl-r1 { right: 1% !important; top: 14% !important; }
          .lbl-r2 { right: 0% !important; top: 52% !important; }
        }
        @media (max-width: 480px) {
          .folder-stage { height: 220px !important; }
          .lbl { font-size: 0.62rem !important; padding: 4px 9px !important; border-width: 2px !important; }
          .hero-title { font-size: 1.4rem !important; }
        }
      `}</style>

      <div
        className="relative w-full overflow-hidden"
        style={{
          background: "linear-gradient(175deg,#14c8e0 0%,#1db8e6 35%,#2aace0 65%,#40b8e8 100%)",
          fontFamily: "'Poppins',sans-serif",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle,rgba(255,255,255,0.08) 1px,transparent 1px)",
            backgroundSize: "38px 38px",
            zIndex: 0,
          }}
        />

        <Cloud style={{ top: "12%", left: "8%" }} />
        <Cloud style={{ top: "18%", right: "10%" }} />

        <div className="relative flex flex-col items-center my-2 pb-4" style={{ zIndex: 10 }}>
          <div
            className="relative flex flex-col items-center pt-14 my-14 pb-4 px-4 text-center"
            style={{ zIndex: 10 }}
          >
            <h1
              className="hero-title text-white"
              style={{
                fontFamily: "'Nunito', sans-serif",
                fontWeight: 900,
                fontSize: "clamp(1.6rem,3.3vw,3rem)",
                lineHeight: 1.2,
                textShadow: "0 2px 14px rgba(0,0,0,0.13)",
                maxWidth: 1100,
                margin: "0 auto",
              }}
            >
              Grow Your Business with CRM Automation{" "}
              <span>
                That{" "}
                <span className={`hl-rotate ${fade ? "fade-in" : "fade-out"}`}>
                  {ROTATING_TEXTS[textIdx]}
                </span>
              </span>
            </h1>

            <p
              className="mt-4 text-white opacity-90"
              style={{
                fontSize: "1rem",
                lineHeight: 1.6,
                maxWidth: 650,
              }}
            >
              We help businesses generate{" "}
              <span className="font-semibold text-[#F3877F]">high-quality leads</span>{" "}
              and automate{" "}
              <span className="font-semibold text-[#F3877F]">sales processes</span>{" "}
              using <span className="font-semibold">CRM, ads and funnels</span>.
            </p>

           <div
  className="relative inline-flex items-center justify-center mt-6 cursor-pointer"
  style={{ zIndex: 30 }}
  onClick={() => setOpenModal(true)}
>
  <MoneyFlyButton />
</div>
          </div>
        </div>

        <div className="folder-stage relative w-full mx-auto" style={{ maxWidth: 1400, height: 440, zIndex: 10 }}>
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ zIndex: 20 }}
            viewBox="0 0 1400 440"
            preserveAspectRatio="none"
          >
            <defs>
              <marker id="ah" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 Z" fill="#515979" />
              </marker>
            </defs>
            <path d="M 210 70 C 300 40 430 60 520 150" stroke="#515979" strokeWidth="2.5" strokeDasharray="5,8" fill="none" markerEnd="url(#ah)" />
            <path d="M 160 220 C 280 160 380 180 450 250" stroke="#515979" strokeWidth="2.5" strokeDasharray="5,8" fill="none" markerEnd="url(#ah)" />
            <path d="M 170 370 C 300 320 380 320 440 360" stroke="#515979" strokeWidth="2.5" strokeDasharray="5,8" fill="none" markerEnd="url(#ah)" />
            <path d="M 1140 100 C 1000 40 870 80 780 160" stroke="#515979" strokeWidth="2.5" strokeDasharray="5,8" fill="none" markerEnd="url(#ah)" />
            <path d="M 1220 300 C 1100 250 1030 240 950 280" stroke="#515979" strokeWidth="2.5" strokeDasharray="5,8" fill="none" markerEnd="url(#ah)" />
          </svg>

          <div className="lbl lbl-l1" style={{ left: "2%", top: "10%" }}>Lead Generation Data</div>
          <div className="lbl lbl-l2" style={{ left: "7%", top: "46%" }}>CRM Automation Data</div>
          <div className="lbl lbl-l3" style={{ left: "8%", top: "82%" }}>Sales Funnel Data</div>
          <div className="lbl lbl-r1" style={{ right: "6%", top: "14%" }}>Competitor Analysis</div>
          <div className="lbl lbl-r2" style={{ right: "2%", top: "62%" }}>Market Growth Data</div>

          <div
            className="folder-bob absolute w-full flex justify-center"
            style={{ bottom: 0, left: 0, zIndex: 5, paddingLeft: "20%", paddingRight: "20%" }}
          >
            <img
              src="/homepagehero.png"
              alt="marketing folder"
              className="w-[90%] max-w-[600px] h-auto object-contain"
            />
          </div>
        </div>

        <div className="zigzag">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="block w-full" style={{ height: 60 }} />
        </div>
      </div>

          {/* ✅ MODAL RENDER (VERY IMPORTANT) */}
      {openModal && (
        <FreeMarketingPlan onClose={() => setOpenModal(false)} />
      )}
    </>
  );
}
