import { useState, useRef, useEffect } from "react";

const team = [
  { id:1, name:"Sarah Chen",      role:"Lead Engineer",    tag:"AI Systems",    img:"https://images.unsplash.com/flagged/photo-1573740144655-bbb6e88fb18a?q=80&w=400&auto=format&fit=crop",
    desc:"Sarah leads our AI infrastructure, architecting the systems that power real-time decisions at scale. With 8+ years in distributed systems, she's the backbone behind every deployment." },
  { id:2, name:"Priya Nair",      role:"Head of Design",   tag:"UX Strategy",   img:"https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=400&auto=format&fit=crop",
    desc:"Priya crafts every interaction with precision and empathy. She believes design is strategy made visible — and her work speaks louder than any brief ever could." },
  { id:3, name:"James Whitfield", role:"CEO & Co-Founder", tag:"Growth",        img:"https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop",
    desc:"James founded the company with a single obsession: making growth accessible to every business. He's scaled three companies from zero to exit and shows no signs of slowing down." },
  { id:4, name:"Amara Osei",      role:"Product Director", tag:"Roadmap",       img:"https://images.unsplash.com/photo-1546961329-78bef0414d7c?q=80&w=400&auto=format&fit=crop",
    desc:"Amara turns complex user needs into elegant product decisions. She runs our roadmap with ruthless prioritization and a deep commitment to shipping things that matter." },
  { id:5, name:"Leon Mäkinen",    role:"ML Researcher",    tag:"Deep Learning", img:"https://images.unsplash.com/photo-1639149888905-fb39731f2e6c?q=80&w=400&auto=format&fit=crop",
    desc:"Leon pushes the frontier of what our models can do. From fine-tuning to novel architectures, his research is what keeps us ahead of the curve — and the competition." },
];

const DEFAULT_DESC = "Our diverse team of engineers, designers and innovators is dedicated to building AI agents that simplify work, accelerate growth and empower businesses worldwide.";

export default function MeetTeam() {
  const [activeIdx, setActiveIdx] = useState(null);
  const [offset, setOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState(0);
  const [animDesc, setAnimDesc] = useState(false);
  const trackRef = useRef(null);
  const CARD_W = 164;
  const MAX_OFFSET = (team.length - 1) * CARD_W;

  const activeTeam = activeIdx !== null ? team[activeIdx] : null;

  const triggerDescAnim = () => {
    setAnimDesc(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setAnimDesc(true));
    });
  };

  const handleCardClick = (i) => {
    if (activeIdx === i) {
      setActiveIdx(null);
      triggerDescAnim();
    } else {
      setActiveIdx(i);
      triggerDescAnim();
    }
  };

  const onMouseDown = (e) => { setIsDragging(true); setDragStart(e.clientX - offset); };
  const onMouseMove = (e) => {
    if (!isDragging) return;
    const newOffset = e.clientX - dragStart;
    setOffset(Math.max(-MAX_OFFSET, Math.min(0, newOffset)));
  };
  const onMouseUp = () => setIsDragging(false);

  const onTouchStart = (e) => { setDragStart(e.touches[0].clientX - offset); };
  const onTouchMove = (e) => {
    const newOffset = e.touches[0].clientX - dragStart;
    setOffset(Math.max(-MAX_OFFSET, Math.min(0, newOffset)));
  };

  const slideLeft = () => setOffset(o => Math.min(0, o + CARD_W));
  const slideRight = () => setOffset(o => Math.max(-MAX_OFFSET, o - CARD_W));

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes descSlideIn {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes blink {
          0%,100% { opacity:1; transform:scale(1); }
          50% { opacity:.4; transform:scale(1.5); }
        }
        .animate-fade-up { animation: fadeUp 0.5s cubic-bezier(0.4,0,0.2,1) both; }
        .desc-anim { animation: descSlideIn 0.4s cubic-bezier(0.4,0,0.2,1) both; }
        .no-scrollbar::-webkit-scrollbar { display:none; }
        .no-scrollbar { -ms-overflow-style:none; scrollbar-width:none; }
        .card-track { transition: transform 0.45s cubic-bezier(0.4,0,0.2,1); }
        .team-card-img { transition: transform 0.5s ease, filter 0.4s ease; }
        .team-card-img:hover { transform: scale(1.07); filter: brightness(1.04); }

        /* ── LIGHT THEME ARROW BTN ── */
        .arrow-btn {
          width:40px; height:40px; border-radius:50%;
          border:1px solid rgba(26,78,166,0.25);
          background:rgba(26,78,166,0.07);
          color:#1a4ea6; cursor:pointer;
          display:flex; align-items:center; justify-content:center;
          transition: all 0.25s ease; backdrop-filter:blur(8px);
        }
        .arrow-btn:hover {
          background:rgba(26,78,166,0.15);
          border-color:rgba(26,78,166,0.5);
          transform:scale(1.08);
        }
        .arrow-btn:disabled { opacity:0.3; cursor:default; transform:none; }
      `}</style>

      {/* ── SECTION: bg #f6f7fb ── */}
      <section
        className="relative py-[60px] md:py-[100px] px-4 md:px-8 lg:px-16 overflow-hidden"
      
      >
        {/* subtle decorative blob */}
        <div style={{
          position:"absolute", top:"-80px", right:"-120px", width:"520px", height:"520px",
          borderRadius:"50%",
          background:"radial-gradient(circle, rgba(26,78,166,0.07) 0%, transparent 70%)",
          pointerEvents:"none"
        }}/>
        <div style={{
          position:"absolute", bottom:"-60px", left:"-80px", width:"360px", height:"360px",
          borderRadius:"50%",
          background:"radial-gradient(circle, rgba(235,138,128,0.09) 0%, transparent 70%)",
          pointerEvents:"none"
        }}/>

        <div className="relative z-10 max-w-7xl mx-auto">

          {/* Heading */}
          <div className="text-center md:text-left mb-10 animate-fade-up">
            <h2
              className="font-extrabold text-4xl md:text-5xl lg:text-6xl tracking-tighter"
              style={{ fontFamily:"'Syne', sans-serif", color:"#0d1326" }}
            >
              Meet the team shaping the{" "}
              <span style={{
                background:"linear-gradient(90deg, #1a4ea6, #eb8a80)",
                WebkitBackgroundClip:"text",
                WebkitTextFillColor:"transparent",
                backgroundClip:"text",
              }}>
                future.
              </span>
            </h2>
          </div>

          {/* Two-column layout */}
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">

            {/* LEFT — Description panel */}
            <div className="lg:w-[340px] flex-shrink-0">
              <div key={activeIdx ?? "default"} className="desc-anim">
                {activeTeam ? (
                  <>
                    <div className="flex items-center gap-2 mb-3">
                      <span
                        className="inline-block px-2.5 py-1 rounded-full text-[10px] font-medium tracking-widest uppercase"
                        style={{
                          fontFamily:"'DM Sans', sans-serif",
                          background:"rgba(26,78,166,0.1)",
                          border:"1px solid rgba(26,78,166,0.25)",
                          color:"#1a4ea6"
                        }}
                      >
                        {activeTeam.tag}
                      </span>
                    </div>
                    <p
                      className="font-bold text-xl mb-1 tracking-tight"
                      style={{ fontFamily:"'Syne', sans-serif", color:"#0d1326" }}
                    >
                      {activeTeam.name}
                    </p>
                    <p
                      className="text-sm mb-5 font-medium"
                      style={{ fontFamily:"'DM Sans', sans-serif", color:"#1a4ea6" }}
                    >
                      {activeTeam.role}
                    </p>
                    <p
                      className="text-base font-light leading-relaxed"
                      style={{ fontFamily:"'DM Sans', sans-serif", color:"#4e556d" }}
                    >
                      {activeTeam.desc}
                    </p>
                    <button
                      onClick={() => { setActiveIdx(null); triggerDescAnim(); }}
                      className="mt-6 inline-flex items-center gap-1.5 text-xs transition-colors cursor-pointer bg-transparent border-none"
                      style={{ fontFamily:"'DM Sans', sans-serif", color:"#7a8199" }}
                      onMouseEnter={e => e.currentTarget.style.color="#1a4ea6"}
                      onMouseLeave={e => e.currentTarget.style.color="#7a8199"}
                    >
                      <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5M12 5l-7 7 7 7"/>
                      </svg>
                      Back to all
                    </button>
                  </>
                ) : (
                  <>
                    <p
                      className="text-base md:text-lg font-light leading-relaxed"
                      style={{ fontFamily:"'DM Sans', sans-serif", color:"#4e556d" }}
                    >
                      {DEFAULT_DESC}
                    </p>
                    <p
                      className="mt-5 text-sm font-light italic"
                      style={{ fontFamily:"'DM Sans', sans-serif", color:"#7a8199" }}
                    >
                      Hover or click a card to learn more →
                    </p>
                  </>
                )}
              </div>

              {/* CTA */}
              <div className="mt-10 pt-8" style={{ borderTop:"1px solid #e2e6ef" }}>
                <button
                  className="group relative inline-flex items-center gap-2.5 font-bold text-xs uppercase tracking-wider px-8 py-3.5 rounded-xl border-none cursor-pointer text-white shadow-lg transition-all duration-300 hover:-translate-y-1 active:translate-y-0.5 overflow-hidden"
                  style={{
                    fontFamily:"'Syne', sans-serif",
                    background:"linear-gradient(135deg, #eb8a80, #d9534f)",
                    boxShadow:"0 8px 24px rgba(235,138,128,0.35)"
                  }}
                  onMouseEnter={e => e.currentTarget.style.boxShadow="0 12px 32px rgba(235,138,128,0.5)"}
                  onMouseLeave={e => e.currentTarget.style.boxShadow="0 8px 24px rgba(235,138,128,0.35)"}
                >
                  <span className="relative z-10">Join Our Team</span>
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"
                    className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6"/>
                  </svg>
                </button>
              </div>
            </div>

            {/* RIGHT — Slider */}
            <div className="flex-1 min-w-0">
              {/* Arrow controls */}
              <div className="flex items-center gap-2 mb-5">
                <button className="arrow-btn" onClick={slideLeft} disabled={offset >= 0} aria-label="Previous">
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/>
                  </svg>
                </button>
                <button className="arrow-btn" onClick={slideRight} disabled={offset <= -MAX_OFFSET} aria-label="Next">
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/>
                  </svg>
                </button>
                <span
                  className="ml-2 text-[11px] tracking-widest uppercase"
                  style={{ fontFamily:"'DM Sans', sans-serif", color:"#7a8199" }}
                >
                  Drag to explore
                </span>
              </div>

              {/* Slider track */}
              <div
                className="overflow-hidden cursor-grab active:cursor-grabbing select-none"
                onMouseDown={onMouseDown}
                onMouseMove={onMouseMove}
                onMouseUp={onMouseUp}
                onMouseLeave={onMouseUp}
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onMouseUp}
              >
                <div
                  ref={trackRef}
                  className="card-track flex gap-4"
                  style={{ transform: `translateX(${offset}px)` }}
                >
                  {team.map((m, i) => (
                    <div
                      key={m.id}
                      onClick={() => handleCardClick(i)}
                      onMouseEnter={() => { setActiveIdx(i); triggerDescAnim(); }}
                      onMouseLeave={() => { setActiveIdx(null); triggerDescAnim(); }}
                      className="relative flex-shrink-0 w-[148px] rounded-2xl overflow-hidden cursor-pointer animate-fade-up"
                      style={{
                        animationDelay: `${i * 0.08}s`,
                        background: activeIdx === i
                          ? "rgba(26,78,166,0.06)"
                          : "#ffffff",
                        border: activeIdx === i
                          ? "1px solid rgba(26,78,166,0.35)"
                          : "1px solid #e2e6ef",
                        boxShadow: activeIdx === i
                          ? "0 20px 48px rgba(26,78,166,0.12)"
                          : "0 4px 16px rgba(13,19,38,0.06)",
                        transform: activeIdx === i
                          ? "translateY(-12px) scale(1.03)"
                          : "translateY(0) scale(1)",
                        transition: "all 0.5s cubic-bezier(0.4,0,0.2,1)"
                      }}
                    >
                      <div className="relative h-44 overflow-hidden">
                        <img
                          src={m.img}
                          alt={m.name}
                          className="team-card-img w-full h-full object-cover block"
                          draggable={false}
                        />
                        <div
                          className="absolute inset-0 transition-all duration-400"
                          style={{
                            background: activeIdx === i
                              ? "linear-gradient(to top, rgba(26,78,166,0.35) 0%, transparent 55%)"
                              : "linear-gradient(to top, rgba(13,19,38,0.45) 0%, transparent 60%)"
                          }}
                        />
                        <span
                          className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full text-[9px] font-medium tracking-wide uppercase"
                          style={{
                            fontFamily:"'DM Sans', sans-serif",
                            background:"rgba(26,78,166,0.85)",
                            color:"#ffffff",
                            opacity: activeIdx === i ? 1 : 0,
                            transform: activeIdx === i ? "translateY(0)" : "translateY(-6px)",
                            transition:"all 0.35s ease"
                          }}
                        >
                          {m.tag}
                        </span>
                      </div>
                      <div className="px-3.5 pb-4 pt-3.5">
                        <p
                          className="font-bold text-[13px] mb-1 tracking-tight"
                          style={{ fontFamily:"'Syne', sans-serif", color:"#0d1326" }}
                        >
                          {m.name}
                        </p>
                        <p
                          className="text-[11px] transition-colors duration-300"
                          style={{
                            fontFamily:"'DM Sans', sans-serif",
                            color: activeIdx === i ? "#1a4ea6" : "#7a8199"
                          }}
                        >
                          {m.role}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Scroll dots */}
              <div className="flex gap-1.5 mt-5">
                {team.map((_, i) => {
                  const dotActive = activeIdx === i;
                  return (
                    <button
                      key={i}
                      onClick={() => { handleCardClick(i); setOffset(Math.max(-MAX_OFFSET, Math.min(0, -(i * CARD_W)))); }}
                      className="rounded-full transition-all duration-300 border-none cursor-pointer"
                      style={{
                        width: dotActive ? "24px" : "6px",
                        height: "6px",
                        background: dotActive ? "#1a4ea6" : "#e2e6ef"
                      }}
                      aria-label={`Go to ${team[i].name}`}
                    />
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}