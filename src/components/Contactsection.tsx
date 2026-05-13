import { Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import { useState } from "react";

// ── Replace with your Formcarry endpoint ──────────────────────────────────────
const FORMCARRY_URL = import.meta.env.VITE_FORMCARRY_URL;

// ── Types ─────────────────────────────────────────────────────────────────────
type FormField = "name" | "email" | "phone" | "service" | "budget" | "message";
type SubmitStatus = "idle" | "sending" | "success" | "error";

interface FormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

interface ContactInfo {
  icon: LucideIcon;
  label: string;
  value: string;
  sub: string;
  accent: string;
}

interface FormcarryResponse {
  code: number;
  message?: string;
}

// ── Data ──────────────────────────────────────────────────────────────────────
const services: string[] = [
  "End-to-End Web Development",
  "Custom Web Applications",
  "Progressive Web Apps (PWA)",
  "Single Page Applications (SPA)",
  "Multi-Tenant SaaS Platforms",
  "Web3 & Blockchain Development",
  "Browser Extension Development",
  "Headless CMS Integration",
  "Jamstack & Static Site Generation",
  "Micro-Frontend Architecture",
  "Mobile App Development (iOS & Android)",
  "React Native Cross-Platform App",
  "Flutter App Development",
  "Native iOS (Swift) Development",
  "Native Android (Kotlin) Development",
  "Mobile App Redesign & Rebuild",
  "Offline-First Mobile Apps",
  "App Store Optimization (ASO)",
  "UI/UX Strategy & Design",
  "Wireframing & Prototyping",
  "Design System Creation",
  "Landing Page Design",
  "Motion & Micro-interaction Design",
  "Accessibility Audit & Redesign",
  "User Research & Persona Building",
  "Usability Testing",
  "Icon & Illustration Design",
  "Dark Mode / Theme Design",
  "E-Commerce Solutions",
  "Shopify Store Development",
  "WooCommerce Development",
  "Custom Cart & Checkout Flow",
  "Subscription & Billing Systems",
  "Marketplace Platform Development",
  "Booking & Scheduling Systems",
  "Inventory Management Systems",
  "Multi-Currency & Multi-Language Store",
  "B2B Portal Development",
  "SaaS Product Development",
  "Admin Dashboards & Portals",
  "Internal Tools & Workflow Automation",
  "CRM / ERP Custom Modules",
  "Real-Time Collaboration Features",
  "Notification & Alerting Systems",
  "Multi-Role Permission Systems",
  "White-Label Product Development",
  "MVP Build for Startups",
  "Product Scaling & Refactoring",
  "SEO & Speed Optimization",
  "Core Web Vitals Improvement",
  "Conversion Rate Optimization (CRO)",
  "Analytics & Tracking Setup",
  "Google Tag Manager Setup",
  "A/B Testing & Experimentation",
  "Email Marketing Integration",
  "Lead Generation Landing Pages",
  "Heatmap & Session Recording Setup",
  "Cloud & API Integration",
  "AWS / GCP / Azure Setup",
  "DevOps & CI/CD Pipeline Setup",
  "Docker & Kubernetes Deployment",
  "Serverless Architecture",
  "Database Design & Architecture",
  "Third-Party API Integrations",
  "Webhooks & Event-Driven Systems",
  "CDN & Edge Caching Setup",
  "Security Audits & Hardening",
  "Reliable Support & Maintenance",
  "Legacy Code Refactoring",
  "Bug Fixes & Hotfixes",
  "Tech Consultation & Code Review",
  "Performance Audits",
  "Dependency Upgrades & Migrations",
  "Monitoring & Uptime Alerts",
  "Documentation & Technical Writing",
  "Brand & Content Strategy",
  "Copywriting & Messaging",
  "Social Media Kit Design",
  "Pitch Deck Design",
  "Email Template Design",
  "Video Script & Storyboarding",
  "Blog & Article Writing",
  "AI Chatbot Integration",
  "LLM-Powered Features",
  "RAG Pipeline Development",
  "AI Image / Video Generation Tools",
  "Voice Interface Development",
  "Data Scraping & ETL Pipelines",
  "ML Model Integration",
  "Recommendation Engine",
  "Not sure yet — let's talk",
  "Want to explore ideas",
  "Something not listed here",
];

const budgets: string[] = [
  "Under ₹25,000",
  "₹25,000 - ₹60,000",
  "₹60,000 - ₹1,50,000",
  "₹1,50,000+",
  "Let's discuss",
];

const contactInfo: ContactInfo[] = [
  {
    icon: MapPin,
    label: "Location",
    value: "Pune, Maharashtra, India",
    sub: "Available for remote & on-site projects",
    accent: "#2563eb",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@octalytic.com",
    sub: "We reply within 24 hours",
    accent: "#0284c7",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 8767206625",
    sub: "Mon - Sat, 10 AM to 7 PM IST",
    accent: "#4f46e5",
  },
];

const INITIAL_FORM: FormData = {
  name: "",
  email: "",
  phone: "",
  service: "",
  budget: "",
  message: "",
};

// ── Component ─────────────────────────────────────────────────────────────────
export default function ContactSection() {
  const [form, setForm] = useState<FormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [serverError, setServerError] = useState<string>("");

  const validate = (): boolean => {
    const e: FormErrors = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.email.trim()) e.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Enter a valid email.";
    if (!form.message.trim()) e.message = "Tell us a bit about your project.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (field: FormField, value: string): void => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("sending");
    setServerError("");

    fetch(FORMCARRY_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(form),
    })
      .then((res) => res.json())
      .then((res: FormcarryResponse) => {
        if (res.code === 200) {
          setStatus("success");
        } else {
          setServerError(res.message ?? "Something went wrong.");
          setStatus("error");
        }
      })
      .catch((err: Error) => {
        setServerError(err.message || "Network error. Please try again.");
        setStatus("error");
      });
  };

  const resetForm = (): void => {
    setStatus("idle");
    setServerError("");
    setForm(INITIAL_FORM);
  };

  // ── Shared styles (Light Theme Blue) ──────────────────────────────────────────
  const inputBase: React.CSSProperties = {
    background: "#ffffff",
    border: "1px solid #e2e8f0",
    color: "#1e293b",
    fontFamily: "'Outfit', sans-serif",
    fontSize: "14px",
    borderRadius: "12px",
    padding: "12px 16px",
    width: "100%",
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
    boxSizing: "border-box",
  };

  const labelStyle: React.CSSProperties = {
    fontSize: "12px",
    fontWeight: 600,
    color: "#64748b",
    textTransform: "uppercase",
    letterSpacing: "0.1em",
    display: "block",
    marginBottom: "8px",
    fontFamily: "'Outfit', sans-serif",
  };

  return (
    <section
      id="contact"
      className="relative w-full py-24 md:py-32 overflow-hidden"
      style={{ background: "#f8fafc" }}
    >
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        .contact-input:focus { border-color: #3b82f6 !important; box-shadow: 0 0 0 3px rgba(59,130,246,0.1) !important; }
        .contact-input::placeholder { color: #94a3b8; }
        .contact-select option { background: #ffffff; color: #1e293b; }
        .spinner { animation: spin 0.8s linear infinite; }
        @keyframes successPop { 0%{transform:scale(0.8);opacity:0} 60%{transform:scale(1.05)} 100%{transform:scale(1);opacity:1} }
        .success-pop { animation: successPop 0.5s cubic-bezier(0.23,1,0.32,1) both; }
      `}</style>

      {/* Background glow (Light Blue) */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          style={{
            position: "absolute",
            top: "-15%",
            right: "-10%",
            width: "700px",
            height: "700px",
            background:
              "radial-gradient(ellipse, rgba(37,99,235,0.05) 0%, transparent 65%)",
          }}
        />
      </div>

      <div className="relative w-full mx-auto px-5 sm:px-8 lg:px-40 xl:px-30 2xl:px-60">
        {/* ── Header ── */}
        <div className="mb-14 md:mb-18">
          <div className="flex items-center gap-3 mb-5">
            <div className="h-px w-10 bg-blue-600" />
            <span
              className="text-xs font-bold uppercase tracking-[0.25em]"
              style={{ color: "#2563eb", fontFamily: "'Outfit', sans-serif" }}
            >
              Get In Touch
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2
              className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight"
              style={{ color: "#0f172a" }}
            >
              Let's build your
              <br />
              <span style={{ color: "#2563eb" }}>next big thing.</span>
            </h2>
            <p
              className="max-w-sm text-base leading-relaxed"
              style={{
                color: "#475569",
                fontFamily: "'Outfit', sans-serif",
              }}
            >
              Tell us about your project. We'll get back to you within 24 hours
              with a clear plan and a fair quote.
            </p>
          </div>
          <div className="mt-10 h-px" style={{ background: "#e2e8f0" }} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* ── Left: Contact info ── */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            {contactInfo.map((c, i) => (
              <div
                key={i}
                className="flex items-center gap-4 rounded-2xl p-5 transition-all duration-300 hover:bg-white hover:shadow-md"
                style={{
                  background: "#ffffff",
                  border: "1px solid #e2e8f0",
                }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `${c.accent}10` }}
                >
                  <c.icon className="w-5 h-5" style={{ color: c.accent }} />
                </div>
                <div>
                  <p
                    className="text-sm font-semibold mb-0.5"
                    style={{
                      color: "#1e293b",
                      fontFamily: "'Outfit', sans-serif",
                    }}
                  >
                    {c.value}
                  </p>
                  <p
                    className="text-xs"
                    style={{
                      color: "#64748b",
                      fontFamily: "'Outfit', sans-serif",
                    }}
                  >
                    {c.sub}
                  </p>
                </div>
              </div>
            ))}

            {/* Availability banner */}
            <div
              className="rounded-2xl p-5 flex items-center gap-3"
              style={{
                background: "rgba(37,99,235,0.05)",
                border: "1px solid rgba(37,99,235,0.1)",
              }}
            >
              <div
                className="w-2.5 h-2.5 rounded-full shrink-0 bg-blue-500"
                style={{ boxShadow: "0 0 0 4px rgba(37,99,235,0.1)" }}
              />
              <p
                className="text-sm"
                style={{
                  color: "#475569",
                  fontFamily: "'Outfit', sans-serif",
                }}
              >
                We're currently{" "}
                <span style={{ color: "#2563eb", fontWeight: 600 }}>
                  accepting new projects
                </span>{" "}
                with a 2-week onboarding window.
              </p>
            </div>
          </div>

          {/* ── Right: Form ── */}
          <div className="lg:col-span-3">
            {status === "success" ? (
              <div
                className="success-pop h-full min-h-64 flex flex-col items-center justify-center rounded-2xl p-10 text-center"
                style={{
                  background: "#ecfdf5",
                  border: "1px solid #10b981",
                }}
              >
                <div className="text-5xl mb-4">🎉</div>
                <h3
                  className="text-2xl font-black mb-2"
                  style={{ color: "#064e3b" }}
                >
                  Message sent!
                </h3>
                <p
                  className="text-sm max-w-xs"
                  style={{
                    color: "#065f46",
                    fontFamily: "'Outfit', sans-serif",
                  }}
                >
                  Thanks,{" "}
                  <strong style={{ color: "#047857" }}>
                    {form.name.split(" ")[0]}
                  </strong>
                  ! We'll review your project details and reach out within 24
                  hours.
                </p>
                <button
                  onClick={resetForm}
                  className="mt-6 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:bg-emerald-600 cursor-pointer"
                  style={{
                    background: "#10b981",
                    color: "#ffffff",
                    fontFamily: "'Outfit', sans-serif",
                    border: "none",
                  }}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl p-7 md:p-8 flex flex-col gap-5 bg-white shadow-sm"
                style={{
                  border: "1px solid #e2e8f0",
                }}
                noValidate
              >
                {/* Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label style={labelStyle}>Your Name *</label>
                    <input
                      type="text"
                      placeholder="Enter your name here"
                      value={form.name}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        handleChange("name", e.target.value)
                      }
                      className="contact-input"
                      style={{
                        ...inputBase,
                        borderColor: errors.name ? "#ef4444" : "#e2e8f0",
                      }}
                    />
                    {errors.name && (
                      <p
                        className="mt-1.5 text-xs"
                        style={{
                          color: "#ef4444",
                          fontFamily: "'Outfit', sans-serif",
                        }}
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label style={labelStyle}>Email Address *</label>
                    <input
                      type="email"
                      placeholder="Enter your email here"
                      value={form.email}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        handleChange("email", e.target.value)
                      }
                      className="contact-input"
                      style={{
                        ...inputBase,
                        borderColor: errors.email ? "#ef4444" : "#e2e8f0",
                      }}
                    />
                    {errors.email && (
                      <p
                        className="mt-1.5 text-xs"
                        style={{
                          color: "#ef4444",
                          fontFamily: "'Outfit', sans-serif",
                        }}
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Phone + Service */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label style={labelStyle}>Phone Number</label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        handleChange("phone", e.target.value)
                      }
                      className="contact-input"
                      style={inputBase}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Service Needed</label>
                    <select
                      value={form.service}
                      onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                        handleChange("service", e.target.value)
                      }
                      className="contact-input contact-select"
                      style={{
                        ...inputBase,
                        appearance: "none",
                        cursor: "pointer",
                      }}
                    >
                      <option value="">Select a service…</option>
                      {services.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Budget */}
                <div>
                  <label style={labelStyle}>Project Budget</label>
                  <div className="flex flex-wrap gap-2">
                    {budgets.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => handleChange("budget", b)}
                        className="px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200"
                        style={{
                          fontFamily: "'Outfit', sans-serif",
                          background: form.budget === b ? "#eff6ff" : "#f8fafc",
                          border:
                            form.budget === b
                              ? "1px solid #3b82f6"
                              : "1px solid #e2e8f0",
                          color: form.budget === b ? "#2563eb" : "#64748b",
                          cursor: "pointer",
                        }}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label style={labelStyle}>Project Brief *</label>
                  <textarea
                    rows={5}
                    placeholder="Tell us about your business, what you need, and when you'd like to launch…"
                    value={form.message}
                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                      handleChange("message", e.target.value)
                    }
                    className="contact-input"
                    style={{
                      ...inputBase,
                      resize: "vertical",
                      borderColor: errors.message ? "#ef4444" : "#e2e8f0",
                    }}
                  />
                  {errors.message && (
                    <p
                      className="mt-1.5 text-xs"
                      style={{
                        color: "#ef4444",
                        fontFamily: "'Outfit', sans-serif",
                      }}
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Server / Formcarry error */}
                {status === "error" && (
                  <div
                    className="rounded-xl p-4 text-sm"
                    style={{
                      background: "#fef2f2",
                      border: "1px solid #fca5a5",
                      color: "#b91c1c",
                      fontFamily: "'Outfit', sans-serif",
                    }}
                  >
                    ⚠️ {serverError}
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full flex items-center justify-center gap-2.5 py-4 rounded-xl font-bold transition-all duration-300 hover:opacity-90 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-blue-200"
                  style={{
                    background: "linear-gradient(135deg, #2563eb, #3b82f6)",
                    color: "#ffffff",
                    fontFamily: "'Outfit', sans-serif",
                    fontWeight: 700,
                    fontSize: "15px",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  {status === "sending" ? (
                    <>
                      <svg
                        className="spinner w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeDasharray="32"
                          strokeDashoffset="12"
                          strokeLinecap="round"
                        />
                      </svg>
                      Sending…
                    </>
                  ) : (
                    <>
                      Send Project Brief
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                      >
                        <path
                          d="M2 8h12M10 4l4 4-4 4"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </>
                  )}
                </button>

                <p
                  className="text-center text-xs"
                  style={{
                    color: "#94a3b8",
                    fontFamily: "'Outfit', sans-serif",
                  }}
                >
                  We respect your privacy. Your details are never shared with
                  third parties.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
