import { useState } from "react";

const ctaItems = [
  {
    title: "Free Download",
    subtitle: "28 Free Call-to-Action Templates",
    description: "Download and customize resources that help attract subscribers, leads, and customers.",
    buttonText: "Get the CTAs",
  },
  {
    title: "Join the Team",
    subtitle: "Work With Us",
    description: "Be part of a team building growth systems, sharper campaigns, and better client outcomes.",
    buttonText: "Join the Team",
  },
  {
    title: "Book Your Appointment",
    subtitle: "Strategy Session",
    description: "Schedule a consultation with our experts and map the next stage of your marketing growth.",
    buttonText: "Book Your Appointment",
  },
];

export default function CTA() {
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Syne:wght@700;800&display=swap');

        .hero-bg {
          background: linear-gradient(175deg, #14c8e0 0%, #1db8e6 35%, #2aace0 65%, #40b8e8 100%);
          position: relative;
        }
        .hero-bg::before {
          content: "";
          position: absolute;
          inset: 0;
          background-image: radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px);
          background-size: 38px 38px;
          pointer-events: none;
          z-index: 0;
        }

        .cta-card {
          position: relative;
          cursor: pointer;
          border-radius: 16px;
          padding: 24px;
          background: rgba(255, 255, 255, 0.95);
          border: 3px solid #8b94a5;
          transition: all 0.5s ease;
          overflow: hidden;
        }
        .cta-card:hover {
          background: #5f5242;
          border-color: transparent;
          transform: translateY(-4px);
          box-shadow: 0 20px 48px rgba(0,0,0,0.18);
        }

        .cta-card .card-title {
          font-family: 'Syne', sans-serif;
          font-size: 1.25rem;
          font-weight: 700;
          color: #1a202c;
          margin-bottom: 8px;
          transition: color 0.5s ease;
        }
        .cta-card:hover .card-title { color: #ffffff; }

        .cta-card .card-subtitle {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.85rem;
          font-weight: 600;
          letter-spacing: 0.05em;
          color: #5f6b7a;
          margin-bottom: 12px;
          transition: color 0.5s ease;
        }
        .cta-card:hover .card-subtitle { color: rgba(255,255,255,0.75); }

        .cta-card .card-desc {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.875rem;
          line-height: 1.75;
          color: #4a5568;
          margin-bottom: 24px;
          transition: color 0.5s ease;
        }
        .cta-card:hover .card-desc { color: rgba(255,255,255,0.82); }

        /* Card button — same coral #f3877f as main button */
        .cta-card .card-btn {
          width: 100%;
          border-radius: 10px;
          padding: 12px 16px;
          font-size: 0.82rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.07em;
          font-family: 'Syne', sans-serif;
          cursor: pointer;
          background: #f3877f;
          color: #ffffff;
          border: none;
          box-shadow: 4px 4px 0 #596184;
          transition: background 0.3s ease, transform 0.12s ease, box-shadow 0.12s ease, border 0.3s ease;
        }
        .cta-card .card-btn:hover {
          transform: translate(2px, 2px);
          box-shadow: 2px 2px 0 #596184;
        }
        .cta-card .card-btn:active {
          transform: translate(4px, 4px);
          box-shadow: 0 0 0 #596184;
        }
        /* Card hover state — button becomes outlined */
        .cta-card:hover .card-btn {
          background: transparent;
          border: 2px solid rgba(255,255,255,0.55);
          color: #ffffff;
          box-shadow: none;
          transform: none;
        }
        .cta-card:hover .card-btn:hover {
          background: rgba(255,255,255,0.14);
        }

        /* Main bottom CTA button */
        .main-cta-btn {
          border: none;
          cursor: pointer;
          color: #fff;
          background: #f3877f;
          border-radius: 10px;
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          letter-spacing: 0.04em;
          font-size: clamp(0.9rem, 1.4vw, 1.15rem);
          padding: 16px 40px;
          box-shadow: 8px 8px 0 #596184;
          transition: transform 0.12s cubic-bezier(.22,1,.36,1), box-shadow 0.12s;
          white-space: nowrap;
        }
        .main-cta-btn:hover {
          transform: translate(3px, 3px);
          box-shadow: 5px 5px 0 #596184;
        }
        .main-cta-btn:active {
          transform: translate(8px, 8px);
          box-shadow: 0 0 0 #596184;
        }
      `}</style>

      <section className="hero-bg relative overflow-hidden py-24 px-6">

        <div
          className="pointer-events-none absolute left-[-5%] top-16 h-80 w-80 rounded-full blur-3xl"
          style={{ background: "rgba(255,255,255,0.13)", zIndex: 0 }}
        />
        <div
          className="pointer-events-none absolute right-[-4%] bottom-16 h-96 w-96 rounded-full blur-3xl"
          style={{ background: "rgba(14,160,210,0.3)", zIndex: 0 }}
        />

        <div className="relative z-10 mx-auto max-w-7xl">

          {/* Heading */}
          <div className="mb-16 text-center">
            <span
              className="mb-4 inline-block rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider"
              style={{
                background: "rgba(255,255,255,0.18)",
                border: "1px solid rgba(255,255,255,0.32)",
                color: "rgba(255,255,255,0.95)",
                fontFamily: "'DM Sans', sans-serif",
                backdropFilter: "blur(8px)",
              }}
            >
              Ready to Scale?
            </span>

            <h2
              className="mb-4 text-4xl font-bold md:text-5xl text-white"
              style={{
                fontFamily: "'Syne', sans-serif",
                textShadow: "0 4px 24px rgba(0,0,0,0.12)",
              }}
            >
              Start Your Journey Today
            </h2>

            <p
              className="mx-auto max-w-2xl text-lg"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                color: "rgba(255,255,255,0.82)",
              }}
            >
              Choose from our premium templates, join our team, or book a consultation.
            </p>
          </div>

          {/* Cards */}
          <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ctaItems.map((item, index) => (
              <div
                key={item.title}
                className="cta-card"
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <h3 className="card-title">{item.title}</h3>
                <p className="card-subtitle">{item.subtitle}</p>
                <p className="card-desc">{item.description}</p>
                <button className="card-btn">{item.buttonText}</button>
              </div>
            ))}
          </div>

          {/* Main CTA Button */}
      

        </div>
      </section>
    </>
  );
}