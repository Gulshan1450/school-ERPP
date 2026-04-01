import { useEffect, useRef, useState } from "react";

const stats = [
  { number: "120", suffix: "+", label: "Leads Generated" },
  { number: "40",  prefix: "₹", label: "Cost Per Lead" },
  { number: "15",  suffix: "+", label: "Conversions" },
  { number: "30",              label: "Days Duration" },
];

function useCountUp(target, duration = 1500, started = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!started) return;
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setCount(Math.floor((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [started, target, duration]);
  return count;
}

function StatItem({ stat, index, started, isLast }) {
  const count = useCountUp(parseInt(stat.number, 10), 1400 + index * 100, started);
  return (
    <div
      className="stat-item opacity-0 translate-y-5 animate-[up_0.55s_cubic-bezier(0.22,1,0.36,1)_forwards]"
      style={{ animationDelay: `${index * 0.13}s` }}
    >
      <div className="stat-number font-['Syne',sans-serif] text-[clamp(2.8rem,5vw,3.5rem)] font-extrabold text-black leading-none mb-2">
        {stat.prefix && <span>{stat.prefix}</span>}
        {count}
        {stat.suffix && <span>{stat.suffix}</span>}
      </div>
      <p className="stat-label font-['Inter',sans-serif] text-[1.05rem] font-medium text-gray-700 leading-relaxed m-0">
        {stat.label}
      </p>
      {!isLast && (
        <div className="stat-sep absolute right-0 top-1/2 -translate-y-1/2 w-px h-[52px] bg-gray-300 max-md:hidden" />
      )}
    </div>
  );
}

export default function StatsSection() {
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setStarted(true); obs.disconnect(); } },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section 
      ref={ref} 
      className="stats-wrap bg-[#ececef] border-t border-gray-200 py-20 px-4"
    >
      <div className="stats-row max-w-[1200px] mx-auto flex flex-row items-center justify-center max-md:flex-col max-md:gap-0">
        {stats.map((s, i) => (
          <StatItem
            key={s.label}
            stat={s}
            index={i}
            started={started}
            isLast={i === stats.length - 1}
          />
        ))}
      </div>
      
      <style jsx>{`
        @keyframes up {
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }
        
        .stat-item {
          flex: 1 1 0;
          text-align: center;
          padding: 1.5rem 1rem;
          position: relative;
        }
        
        @media (max-width: 768px) {
          .stat-item {
            width: 100%;
            padding: 2rem 1rem;
            border-bottom: 1px solid #dde1ea;
          }
          .stat-item:last-child {
            border-bottom: none;
          }
        }
      `}</style>
    </section>
  );
}