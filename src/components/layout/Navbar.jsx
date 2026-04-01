import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

// ─── Logo ───────────────────────────────────────────────────────────────────
const Logo = ({ small }) => (
  <svg
    width={small ? 48 : 58}
    height={small ? 48 : 58}
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="transition-all duration-300"
  >
    <rect width="120" height="120" rx="12" fill="#6B0AC9" />
    <text x="10" y="72" fontFamily="'Syne',sans-serif" fontSize="52" fontWeight="900" fill="white">10</text>
    <line x1="62" y1="18" x2="110" y2="80" stroke="#E8002A" strokeWidth="14" strokeLinecap="round"/>
    <line x1="110" y1="18" x2="62" y2="80" stroke="#E8002A" strokeWidth="14" strokeLinecap="round"/>
    <text x="14" y="108" fontFamily="'Syne',sans-serif" fontSize="22" fontWeight="900" fill="#FFD700" letterSpacing="3">BIZZ</text>
  </svg>
);

// ─── Nav Items ──────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { label: "Home", path: "/" },
  {
    label: "Services",
    path: "/services",
    dropdown: [
      { label: "CRM Automation", path: "/services/crm-automation" },
      { label: "Lead Generation", path: "/services/lead-generation" },
      { label: "Facebook Ads", path: "/services/facebook-ads" },
      { label: "Sales Funnel", path: "/services/sales-funnel" },
      { label: "WhatsApp Automation", path: "/services/whatsapp-automation" },
      { label: "Marketing Consultation", path: "/services/marketing-consultation" },
    ],
  },
  { label: "Case Studies", path: "/case-studies" },
  { label: "About", path: "/about" },
  { label: "Blog", path: "/blog" },
  { label: "Videos", path: "/videos" },
];

// ─── Chevron (desktop) ───────────────────────────────────────────────────────
const ChevronDown = ({ open }) => (
  <svg
    width="14" height="14" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
    style={{
      display: "inline-block", marginLeft: 4,
      transition: "transform 0.2s",
      transform: open ? "rotate(180deg)" : "rotate(0deg)",
    }}
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

// ─── Desktop Dropdown ───────────────────────────────────────────────────────
const DropdownMenu = ({ items, visible }) => (
  <div
    className={`absolute top-full left-0 mt-3 w-52 bg-[#1a0a2e] border border-[#6B0AC9]/60 rounded-xl overflow-hidden shadow-2xl shadow-purple-900/50 z-50 transition-all duration-200 ${
      visible ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
    }`}
    style={{ backdropFilter: "blur(16px)" }}
  >
    {items.map((item, i) => (
      <Link
        key={i}
        to={item.path}
        className="group flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-300 hover:text-[#FFD700] hover:bg-[#6B0AC9]/30 transition-all duration-150 border-b border-white/5 last:border-0"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#E8002A] group-hover:bg-[#FFD700] transition-colors flex-shrink-0" />
        {item.label}
      </Link>
    ))}
  </div>
);

// ─── Mobile Drawer ───────────────────────────────────────────────────────────
const MobileDrawer = ({ open, onClose, openMenu, setOpenMenu }) => (
  <>
    {/* Backdrop */}
    <div
      onClick={onClose}
      className="lg:hidden"
      style={{
        position: "fixed", inset: 0, zIndex: 40,
        background: "rgba(0,0,0,0.75)",
        backdropFilter: "blur(4px)",
        opacity: open ? 1 : 0,
        pointerEvents: open ? "auto" : "none",
        transition: "opacity 0.3s ease",
      }}
    />

    {/* Panel — slides in from RIGHT */}
    <div
      className="lg:hidden"
      style={{
        position: "fixed", top: 0, right: 0,
        height: "100%", width: "82%", maxWidth: "300px",
        zIndex: 50,
        display: "flex", flexDirection: "column",
        background: "linear-gradient(160deg,#1a0845 0%,#120435 55%,#0a021e 100%)",
        borderLeft: "1px solid rgba(107,10,201,0.5)",
        transform: open ? "translateX(0)" : "translateX(100%)",
        transition: "transform 0.38s cubic-bezier(0.4,0,0.2,1)",
        willChange: "transform",
      }}
    >
      {/* Header: only X button */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "flex-end",
        padding: "14px 14px 10px",
        borderBottom: "1px solid rgba(107,10,201,0.25)",
      }}>
        <button
          onClick={onClose}
          aria-label="Close menu"
          style={{
            background: "rgba(107,10,201,0.25)",
            border: "1px solid rgba(107,10,201,0.4)",
            borderRadius: 8, width: 36, height: 36,
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer", transition: "background 0.2s",
          }}
          onMouseEnter={e => e.currentTarget.style.background = "rgba(107,10,201,0.5)"}
          onMouseLeave={e => e.currentTarget.style.background = "rgba(107,10,201,0.25)"}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFD700" strokeWidth="2.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {/* Nav links */}
      <div style={{ flex: 1, overflowY: "auto", padding: "10px 10px 6px", display: "flex", flexDirection: "column", gap: 3 }}>
        {NAV_ITEMS.map((item) => (
          <div key={item.label}>

            {/* Row */}
            <div
              onClick={() => {
                if (item.dropdown) setOpenMenu(openMenu === item.label ? null : item.label);
                else onClose();
              }}
              style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "11px 14px", borderRadius: 10, cursor: "pointer",
                background: openMenu === item.label
                  ? "linear-gradient(90deg,rgba(107,10,201,0.28),rgba(107,10,201,0.1))"
                  : "transparent",
                border: openMenu === item.label
                  ? "1px solid rgba(107,10,201,0.35)"
                  : "1px solid transparent",
                transition: "all 0.18s ease",
              }}
            >
              <Link
                to={item.path || "#"}
                onClick={(e) => { if (item.dropdown) e.preventDefault(); else onClose(); }}
                style={{
                  fontFamily: "'Syne', sans-serif", fontWeight: 700,
                  fontSize: "0.88rem", letterSpacing: "0.07em",
                  textTransform: "uppercase",
                  color: openMenu === item.label ? "#FFD700" : "#d4d4d4",
                  textDecoration: "none", flex: 1,
                }}
              >
                {item.label}
              </Link>

              {/* Bold visible arrow for dropdown items */}
              {item.dropdown && (
                <div style={{
                  width: 28, height: 28, borderRadius: 6,
                  background: openMenu === item.label
                    ? "rgba(255,215,0,0.15)"
                    : "rgba(107,10,201,0.2)",
                  border: openMenu === item.label
                    ? "1px solid rgba(255,215,0,0.4)"
                    : "1px solid rgba(107,10,201,0.35)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transition: "all 0.2s",
                  flexShrink: 0,
                }}>
                  <svg
                    width="14" height="14" viewBox="0 0 24 24" fill="none"
                    stroke={openMenu === item.label ? "#FFD700" : "#9b8ec4"}
                    strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"
                    style={{
                      transition: "transform 0.22s ease",
                      transform: openMenu === item.label ? "rotate(180deg)" : "rotate(0deg)",
                    }}
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </div>
              )}
            </div>

            {/* Accordion sub-items */}
            <div style={{
              maxHeight: openMenu === item.label ? `${(item.dropdown?.length || 0) * 48}px` : "0px",
              overflow: "hidden",
              transition: "max-height 0.35s cubic-bezier(0.4,0,0.2,1)",
            }}>
              <div style={{
                marginLeft: 12, marginTop: 4, marginBottom: 4,
                borderLeft: "2px solid rgba(107,10,201,0.5)",
                paddingLeft: 14,
                display: "flex", flexDirection: "column", gap: 1,
              }}>
                {item.dropdown?.map((sub, i) => (
                  <Link
                    key={i}
                    to={sub.path}
                    onClick={onClose}
                    style={{ textDecoration: "none" }}
                  >
                    <div
                      style={{
                        display: "flex", alignItems: "center", gap: 10,
                        padding: "9px 10px 9px 0",
                        fontSize: "0.82rem",
                        color: "#9b8ec4",
                        borderRadius: 7,
                        transition: "color 0.15s, background 0.15s",
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.color = "#FFD700";
                        e.currentTarget.style.background = "rgba(255,215,0,0.06)";
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.color = "#9b8ec4";
                        e.currentTarget.style.background = "transparent";
                      }}
                    >
                      {/* Arrow icon instead of dot */}
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" style={{ flexShrink: 0, opacity: 0.7 }}>
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                      {sub.label}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── CTA at bottom — shows BELOW nav links ── */}
      <div style={{ padding: "16px 12px 20px", borderTop: "1px solid rgba(107,10,201,0.25)" }}>
        <Link
          to="/contact"
          onClick={onClose}
          style={{
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            textDecoration: "none",
            background: "#FFD700", color: "#000",
            borderRadius: 10,
            fontFamily: "'Syne', sans-serif", fontWeight: 800,
            letterSpacing: "0.05em", fontSize: "0.88rem",
            padding: "15px 16px",
            boxShadow: "4px 4px 0 #6B0AC9",
            width: "100%",
            transition: "transform 0.15s, box-shadow 0.15s",
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = "translate(3px,3px)";
            e.currentTarget.style.boxShadow = "1px 1px 0 #6B0AC9";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = "translate(0,0)";
            e.currentTarget.style.boxShadow = "4px 4px 0 #6B0AC9";
          }}
        >
          Book Free Strategy Call
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </Link>
      </div>
    </div>
  </>
);

// ─── MAIN NAVBAR ────────────────────────────────────────────────────────────
export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false);
  const [openMenu, setOpenMenu]     = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer                  = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const handleMouseEnter = (label) => { clearTimeout(closeTimer.current); setOpenMenu(label); };
  const handleMouseLeave = () => { closeTimer.current = setTimeout(() => setOpenMenu(null), 120); };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@400;500;600&display=swap');
        * { font-family: 'DM Sans', sans-serif; }
        .nav-link {
          position: relative;
          font-family: 'Syne', sans-serif; font-weight: 700;
          font-size: 0.82rem; letter-spacing: 0.06em; text-transform: uppercase;
          color: #e0e0e0; transition: color 0.2s; padding-bottom: 2px;
        }
        .nav-link::after {
          content: ''; position: absolute; bottom: -2px; left: 0;
          width: 0; height: 2px; background: #FFD700;
          transition: width 0.25s ease; border-radius: 2px;
        }
        .nav-link:hover { color: #FFD700; }
        .nav-link:hover::after { width: 100%; }
        .nav-link.active-link { color: #FFD700; }
        .nav-link.active-link::after { width: 100%; }
      `}</style>

      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        scrolled
          ? "py-2 bg-gradient-to-r from-[#1a0845] via-[#0f0330] to-[#1a0845] border-b border-[#6B0AC9]/40 shadow-2xl shadow-purple-900/30"
          : "py-4 bg-gradient-to-r from-[#1e0a4a] via-[#12043a] to-[#1e0a4a]"
      }`}>
        <div className="max-w-7xl mx-auto px-5 lg:px-8 flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 flex-shrink-0">
            <Logo small={scrolled} />
          </Link>

          {/* Desktop nav links */}
        <ul className="hidden lg:flex items-center gap-4 xl:gap-6">
            {NAV_ITEMS.map((item) => (
              <li key={item.label} className="relative"
                onMouseEnter={() => item.dropdown && handleMouseEnter(item.label)}
                onMouseLeave={handleMouseLeave}
              >
                <Link
                  to={item.path || "#"}
                  className={`nav-link flex items-center px-3 py-2 rounded-lg hover:bg-white/5 transition-all duration-150 ${openMenu === item.label ? "active-link bg-white/5" : ""}`}
                >
                  {item.label}
                  {item.dropdown && <ChevronDown open={openMenu === item.label} />}
                </Link>
                {item.dropdown && <DropdownMenu items={item.dropdown} visible={openMenu === item.label} />}
              </li>
            ))}
          </ul>

          {/* Right side */}
          <div className="flex items-center gap-2 lg:gap-3">

            {/* ── Desktop CTA only — completely hidden on mobile ── */}
            <Link
              to="/contact"
              className="hidden lg:inline-flex items-center gap-2"
              style={{
                textDecoration: "none",
                color: "#000", background: "#FFD700",
                borderRadius: 10,
                fontFamily: "'Syne', sans-serif", fontWeight: 700,
                letterSpacing: "0.04em",
                fontSize: scrolled ? "0.8rem" : "0.95rem",
                padding: scrolled ? "10px 20px" : "14px 28px",
                boxShadow: "5px 5px 0 #6B0AC9",
                transition: "transform 0.15s, box-shadow 0.15s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translate(4px,4px)";
                e.currentTarget.style.boxShadow = "1px 1px 0 #6B0AC9";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translate(0,0)";
                e.currentTarget.style.boxShadow = "5px 5px 0 #6B0AC9";
              }}
            >
              Book Strategy Call
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>

            {/* ── Hamburger — mobile only ── */}
            <button
              className="lg:hidden flex flex-col justify-center items-center gap-[5px]"
              style={{
                width: 42, height: 42,
                background: "rgba(107,10,201,0.25)",
                border: "1.5px solid rgba(107,10,201,0.5)",
                borderRadius: 9,
                cursor: "pointer",
                flexShrink: 0,
              }}
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <span style={{ display: "block", width: 20, height: 2, background: "#e0e0e0", borderRadius: 2 }} />
              <span style={{ display: "block", width: 20, height: 2, background: "#e0e0e0", borderRadius: 2 }} />
              <span style={{ display: "block", width: 13, height: 2, background: "#e0e0e0", borderRadius: 2, alignSelf: "flex-end", marginRight: 3 }} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <MobileDrawer
        open={mobileOpen}
        onClose={() => { setMobileOpen(false); setOpenMenu(null); }}
        openMenu={openMenu}
        setOpenMenu={setOpenMenu}
      />
    </>
  );
}