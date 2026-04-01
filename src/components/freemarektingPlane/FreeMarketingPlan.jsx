import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MoneyFlyButton from "../ui/Moneyflybutton";

// ─── Steps config ─────────────────────────────────────────────
const STEPS = [
  {
    heading: "What do you need help with?",
    sub:     "Select all that apply",
    type:    "multi",
    options: [
      "CRM Automation",
      "Lead Generation",
      "Facebook Ads",
      "Sales Funnel ",
      "WhatsApp Automation",
      "Marketing Cosultaion",
      "Other",
    ],
    btn: "START MY FREE MARKETING PLAN",
  },
  {
    heading: "What are your goals?",
    sub:     "Select all that apply",
    type:    "multi",
    options: [
      "Increase revenue",
      "Increase profit",
      "Get more conversions",
      "Lower my acquisition cost",
      "Improve my ROI",
      "All of the above",
      "Other",
    ],
    btn: "CONTINUE",
  },
  {
    heading: "What's your current monthly digital marketing budget?",
    sub:     "Don't worry, we won't judge - an estimated guess is fine too",
    type:    "budget",
    options: [
      "$0 - $1,000",
      "$1,001 - $5,000",
      "$5,001 - $10,000",
      "$10,001 - $25,000",
      "$25,001 - $100,000",
      "$100,001+",
    ],
    btn: "CONTINUE",
  },
  {
    heading:     "What's your company's website?",
    sub:         "",
    type:        "website",
    placeholder: "yoursite.com",
    btn:         "LAST STEP",
  },
  {
    heading: "We're putting your marketing plan & pricing options together. Who can we send them to?",
    sub:     "",
    type:    "contact",
    btn:     "SEND MY FREE MARKETING PLAN",
  },
];

const TOTAL_STEPS = STEPS.length;

// ─── Shared styles ────────────────────────────────────────────
const optBase = {
  background:   "#ffffff",
  border:       "1.5px solid #d1d5db",
  borderRadius: 14,
  padding:      "12px 22px",
  fontSize:     14,
  fontWeight:   500,
  color:        "#1e293b",
  cursor:       "pointer",
  userSelect:   "none",
  boxShadow:    "0 2px 8px -2px rgba(0,0,0,0.10)",
  transition:   "all 0.13s ease",
  whiteSpace:   "nowrap",
};
const optSelected = {
  ...optBase,
  background: "#fff0ef",
  border:     "2px solid #E8736E",
  color:      "#E8736E",
  boxShadow:  "0 3px 12px -2px rgba(232,115,110,0.22)",
};
const budgetBase     = { ...optBase,     padding: "14px 10px", textAlign: "center", whiteSpace: "normal" };
const budgetSelected = { ...optSelected, padding: "14px 10px", textAlign: "center", whiteSpace: "normal" };

const inputStyle = (hasError) => ({
  width:        "100%",
  border:       `1.5px solid ${hasError ? "#f87171" : "#d1d5db"}`,
  borderRadius: 8,
  padding:      "11px 14px",
  fontSize:     14,
  color:        "#1e293b",
  background:   hasError ? "#fff5f5" : "#fff",
  outline:      "none",
  transition:   "border-color 0.2s, background 0.2s, box-shadow 0.2s",
});

// ─── Validators ───────────────────────────────────────────────
const isValidWebsite = (val) => {
  const v = val.trim().replace(/^https?:\/\//i, "");
  return /^[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}/.test(v);
};

const isValidEmail = (val) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim());
};

const isValidPhone = (val) => {
  return /^\d{7,15}$/.test(val.trim().replace(/[\s\-()]/g, ""));
};

const isValidName = (val) => {
  return val.trim().length >= 2;
};

// ─── Error message style ──────────────────────────────────────
const errStyle = {
  fontSize:   12,
  color:      "#ef4444",
  marginTop:  5,
  display:    "flex",
  alignItems: "center",
  gap:        4,
  fontWeight: 500,
};

function ErrMsg({ msg }) {
  if (!msg) return null;
  return (
    <p style={errStyle}>
      <span style={{ fontSize: 13 }}>⚠</span> {msg}
    </p>
  );
}

// ─── Component ────────────────────────────────────────────────
export default function FreeMarketingPlan({ onClose }) {
  const navigate = useNavigate();

  const [step,     setStep]     = useState(0);
  const [loading,  setLoading]  = useState(false);
  const [step1Sel, setStep1Sel] = useState([]);
  const [step2Sel, setStep2Sel] = useState([]);
  const [budget,   setBudget]   = useState(null);
  const [website,  setWebsite]  = useState("");
  const [name,     setName]     = useState("");
  const [email,    setEmail]    = useState("");
  const [phone,    setPhone]    = useState("");
  const [code,     setCode]     = useState("+91");

  // Per-field errors
  const [errors, setErrors] = useState({
    website: "",
    name:    "",
    email:   "",
    phone:   "",
  });

  // Touched (show error only after user interacts)
  const [touched, setTouched] = useState({
    website: false,
    name:    false,
    email:   false,
    phone:   false,
  });

  const cur = STEPS[step];

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  // ── Validate individual fields ──────────────────────────────
  const validateWebsite = (val) => {
    if (!val.trim()) return "Please enter your website URL.";
    if (!isValidWebsite(val)) return "Enter a valid website (e.g. yoursite.com or www.site.co.in).";
    return "";
  };
  const validateName = (val) => {
    if (!val.trim()) return "Name is required.";
    if (!isValidName(val)) return "Name must be at least 2 characters.";
    return "";
  };
  const validateEmail = (val) => {
    if (!val.trim()) return "Email is required.";
    if (!isValidEmail(val)) return "Enter a valid business email (e.g. john@company.com).";
    return "";
  };
  const validatePhone = (val) => {
    if (!val.trim()) return "Phone number is required.";
    if (!isValidPhone(val)) return "Enter a valid phone number (7–15 digits).";
    return "";
  };

  // ── Live validate on change ─────────────────────────────────
  const handleWebsiteChange = (val) => {
    setWebsite(val);
    if (touched.website) setErrors((e) => ({ ...e, website: validateWebsite(val) }));
  };
  const handleNameChange = (val) => {
    setName(val);
    if (touched.name) setErrors((e) => ({ ...e, name: validateName(val) }));
  };
  const handleEmailChange = (val) => {
    setEmail(val);
    if (touched.email) setErrors((e) => ({ ...e, email: validateEmail(val) }));
  };
  const handlePhoneChange = (val) => {
    setPhone(val);
    if (touched.phone) setErrors((e) => ({ ...e, phone: validatePhone(val) }));
  };

  // ── On blur → mark touched + validate ──────────────────────
  const handleBlur = (field) => {
    setTouched((t) => ({ ...t, [field]: true }));
    if (field === "website") setErrors((e) => ({ ...e, website: validateWebsite(website) }));
    if (field === "name")    setErrors((e) => ({ ...e, name:    validateName(name) }));
    if (field === "email")   setErrors((e) => ({ ...e, email:   validateEmail(email) }));
    if (field === "phone")   setErrors((e) => ({ ...e, phone:   validatePhone(phone) }));
  };

  // ── canProceed ──────────────────────────────────────────────
  const canProceed = () => {
    if (loading) return false;
    if (step === 0) return step1Sel.length > 0;
    if (step === 1) return step2Sel.length > 0;
    if (step === 2) return !!budget;
    if (step === 3) return isValidWebsite(website);
    if (step === 4) return isValidName(name) && isValidEmail(email) && isValidPhone(phone);
    return true;
  };

  const toggle1 = (o) =>
    setStep1Sel((p) => p.includes(o) ? p.filter((x) => x !== o) : [...p, o]);
  const toggle2 = (o) =>
    setStep2Sel((p) => p.includes(o) ? p.filter((x) => x !== o) : [...p, o]);

  // ── handleNext — validate all before proceeding ─────────────
  const handleNext = async () => {
    // Force-touch + validate on click for step 3
    if (step === 3) {
      setTouched((t) => ({ ...t, website: true }));
      const err = validateWebsite(website);
      setErrors((e) => ({ ...e, website: err }));
      if (err) return;
    }

    // Force-touch + validate all on step 4
    if (step === 4) {
      setTouched({ name: true, email: true, phone: true, website: true });
      const newErrors = {
        name:  validateName(name),
        email: validateEmail(email),
        phone: validatePhone(phone),
      };
      setErrors((e) => ({ ...e, ...newErrors }));
      if (newErrors.name || newErrors.email || newErrors.phone) return;
    }

    if (!canProceed()) return;

    // ── Last step → API call ──────────────────────────────────
    if (step === 4) {
      setLoading(true);
      try {
        const res = await fetch("https://10x.fctesting.shop/api/submit-all", {
          method:  "POST",
          headers: { "Content-Type": "application/json" },
          body:    JSON.stringify({
            option1: step1Sel,          // ✅ was: services
            option2: step2Sel,          // ✅ was: goals
            option3: [budget],          // ✅ was: budget (API expects array)
            website,
            name,
            email,
            phone: `${code}${phone}`,   // ✅ no space between code and number
          }),
        });

        if (res.ok) {
          onClose?.();
          navigate("/thank-you");
        } else {
          const errData = await res.json().catch(() => null);
          console.error("API Error:", errData);
          alert("Something went wrong. Please try again.");
        }
      } catch (e) {
        console.error(e);
        alert("Server error. Please try again.");
      } finally {
        setLoading(false);
      }
      return;
    }

    setStep((s) => s + 1);
  };

  const progress = ((step + 1) / TOTAL_STEPS) * 100;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Syne:wght@700;800&display=swap');

        .fmp-root, .fmp-root * { font-family: 'Inter', sans-serif; box-sizing: border-box; }

        @keyframes fmpIn {
          from { opacity:0; transform:translateY(18px) scale(0.97); }
          to   { opacity:1; transform:translateY(0)    scale(1);    }
        }
        .fmp-modal { animation: fmpIn 0.26s cubic-bezier(.22,.68,0,1.15); }

        .fmp-input:focus {
          border-color: #93c5fd !important;
          background: #eff8ff !important;
          box-shadow: 0 0 0 3px rgba(147,197,253,0.18) !important;
        }
        .fmp-input.has-error:focus {
          border-color: #f87171 !important;
          background: #fff5f5 !important;
          box-shadow: 0 0 0 3px rgba(248,113,113,0.15) !important;
        }
        .fmp-input::placeholder { color: #9ca3af; }
        .fmp-select:focus { border-color: #93c5fd !important; background: #eff8ff !important; }
        .fmp-opt:hover { border-color: #E8736E !important; color: #E8736E !important; background: #fff5f5 !important; }
        .fmp-bar { transition: width 0.38s cubic-bezier(.4,0,.2,1); }
        .fmp-root .mfb-btn { font-family: 'Syne', sans-serif; }

        @keyframes errShake {
          0%,100% { transform: translateX(0); }
          20%      { transform: translateX(-5px); }
          40%      { transform: translateX(5px); }
          60%      { transform: translateX(-4px); }
          80%      { transform: translateX(4px); }
        }
        .err-shake { animation: errShake 0.35s ease; }
      `}</style>

      {/* Backdrop */}
      <div
        className="fmp-root fixed inset-0 z-[9999] flex items-center justify-center p-4"
        style={{ backgroundColor: "rgba(13,19,38,0.60)", backdropFilter: "blur(6px)" }}
        onClick={(e) => { if (e.target === e.currentTarget) onClose?.(); }}
      >
        {/* Modal */}
        <div
          className="fmp-modal relative w-full bg-white"
          style={{
            maxWidth:     step === 4 ? 610 : 660,
            borderRadius: 18,
            border:       "2px solid #e2e8f0",
            boxShadow:    "0 24px 64px -12px rgba(15,23,42,0.28)",
            padding:      "2rem 2.5rem 2rem",
          }}
        >
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
            style={{ border: "none", background: "transparent", fontSize: 15, cursor: "pointer" }}
          >✕</button>

          {/* Progress bar */}
          <div className="w-full bg-gray-100 rounded-full overflow-hidden mb-5" style={{ height: 4 }}>
            <div
              className="fmp-bar h-full rounded-full"
              style={{ width: `${progress}%`, background: "linear-gradient(90deg,#f3877f,#e85b55)" }}
            />
          </div>

          {/* Step counter */}
          <p className="text-[10px] font-bold tracking-[0.15em] text-gray-400 uppercase mb-4">
            STEP {step + 1} OF {TOTAL_STEPS}
          </p>

          {/* Heading */}
          <div className="text-center mb-7">
            <h2
              className="font-extrabold text-gray-900 leading-snug"
              style={{ fontSize: step === 4 ? "1.15rem" : "1.38rem", letterSpacing: "-0.018em" }}
            >
              {cur.heading}
            </h2>
            {cur.sub && (
              <p className="mt-2 text-gray-500" style={{ fontSize: 14 }}>{cur.sub}</p>
            )}
          </div>

          {/* ── STEP 1: service pills ── */}
          {step === 0 && (
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {cur.options.map((o) => (
                <button key={o} className="fmp-opt" style={step1Sel.includes(o) ? optSelected : optBase} onClick={() => toggle1(o)}>
                  {o}
                </button>
              ))}
            </div>
          )}

          {/* ── STEP 2: goals pills ── */}
          {step === 1 && (
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {cur.options.map((o) => (
                <button key={o} className="fmp-opt" style={step2Sel.includes(o) ? optSelected : optBase} onClick={() => toggle2(o)}>
                  {o}
                </button>
              ))}
            </div>
          )}

          {/* ── STEP 3: budget grid ── */}
          {step === 2 && (
            <div className="grid grid-cols-3 gap-3 mb-8">
              {cur.options.map((o) => (
                <button key={o} className="fmp-opt" style={budget === o ? budgetSelected : budgetBase} onClick={() => setBudget(o)}>
                  {o}
                </button>
              ))}
            </div>
          )}

          {/* ── STEP 4: website ── */}
          {step === 3 && (
            <div className="mb-8">
              <div style={{ position: "relative" }}>
                <input
                  className={`fmp-input${touched.website && errors.website ? " has-error" : ""}`}
                  style={inputStyle(touched.website && !!errors.website)}
                  type="text"
                  placeholder="yoursite.com"
                  value={website}
                  onChange={(e) => handleWebsiteChange(e.target.value)}
                  onBlur={() => handleBlur("website")}
                />
                {/* Live valid checkmark */}
                {website && !errors.website && isValidWebsite(website) && (
                  <span style={{
                    position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
                    color: "#22c55e", fontSize: 16,
                  }}>✓</span>
                )}
              </div>
              <ErrMsg msg={touched.website ? errors.website : ""} />
              {/* Helper hint */}
              {!touched.website && (
                <p style={{ fontSize: 12, color: "#9ca3af", marginTop: 5 }}>
                  e.g. yoursite.com · www.site.co.in · mybusiness.net
                </p>
              )}
            </div>
          )}

          {/* ── STEP 5: contact form ── */}
          {step === 4 && (
            <div className="flex flex-col gap-4 mb-7">
              <div className="grid grid-cols-2 gap-4">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Your Name <span style={{ color: "#ef4444" }}>*</span>
                  </label>
                  <div style={{ position: "relative" }}>
                    <input
                      className={`fmp-input${touched.name && errors.name ? " has-error" : ""}`}
                      style={inputStyle(touched.name && !!errors.name)}
                      type="text"
                      placeholder="John Smith"
                      value={name}
                      onChange={(e) => handleNameChange(e.target.value)}
                      onBlur={() => handleBlur("name")}
                    />
                    {name && !errors.name && isValidName(name) && (
                      <span style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", color: "#22c55e", fontSize: 16 }}>✓</span>
                    )}
                  </div>
                  <ErrMsg msg={touched.name ? errors.name : ""} />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Your Business Email <span style={{ color: "#ef4444" }}>*</span>
                  </label>
                  <div style={{ position: "relative" }}>
                    <input
                      className={`fmp-input${touched.email && errors.email ? " has-error" : ""}`}
                      style={inputStyle(touched.email && !!errors.email)}
                      type="email"
                      placeholder="john@company.com"
                      value={email}
                      onChange={(e) => handleEmailChange(e.target.value)}
                      onBlur={() => handleBlur("email")}
                    />
                    {email && !errors.email && isValidEmail(email) && (
                      <span style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", color: "#22c55e", fontSize: 16 }}>✓</span>
                    )}
                  </div>
                  <ErrMsg msg={touched.email ? errors.email : ""} />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Your Phone Number <span style={{ color: "#ef4444" }}>*</span>
                </label>
                <div style={{ display: "flex", gap: 8, position: "relative" }}>
                  <select
                    className="fmp-select"
                    style={{
                      ...inputStyle(false),
                      width: "auto", minWidth: 110,
                      paddingLeft: 10, paddingRight: 10,
                      cursor: "pointer",
                    }}
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                  >
                    <option value="+91">🇮🇳 +91</option>
                    <option value="+1">🇺🇸 +1</option>
                    <option value="+44">🇬🇧 +44</option>
                    <option value="+61">🇦🇺 +61</option>
                    <option value="+971">🇦🇪 +971</option>
                    <option value="+65">🇸🇬 +65</option>
                  </select>
                  <div style={{ flex: 1, position: "relative" }}>
                    <input
                      className={`fmp-input${touched.phone && errors.phone ? " has-error" : ""}`}
                      style={{ ...inputStyle(touched.phone && !!errors.phone), width: "100%" }}
                      type="tel"
                      placeholder="9876543210"
                      value={phone}
                      onChange={(e) => {
                        const val = e.target.value.replace(/[^0-9\s\-()]/g, "");
                        handlePhoneChange(val);
                      }}
                      onBlur={() => handleBlur("phone")}
                    />
                    {phone && !errors.phone && isValidPhone(phone) && (
                      <span style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", color: "#22c55e", fontSize: 16 }}>✓</span>
                    )}
                  </div>
                </div>
                <ErrMsg msg={touched.phone ? errors.phone : ""} />
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="relative flex justify-center items-end" style={{ minHeight: 80, paddingTop: 8 }}>
            <MoneyFlyButton
              text={loading ? "SUBMITTING..." : cur.btn}
              onClick={handleNext}
              disabled={!canProceed()}
            />
          </div>
        </div>
      </div>
    </>
  );
}