import {
  Palette,
  Atom,
  Search,
  ShoppingCart,
  Wrench,
  Smartphone,
} from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "UI/UX Design",
    desc: "From wireframes to polished prototypes. We design interfaces that are intuitive, beautiful, and conversion-optimised.",
    features: [
      "Wireframing & Prototyping",
      "Responsive Design",
      "Design System",
      "Brand Consistency",
    ],
    accent: "#2563eb",
    gradient: "linear-gradient(135deg, #2563eb22, #3b82f611)",
  },
  {
    icon: Atom,
    title: "React Development",
    desc: "Fast, scalable, and maintainable web apps built with modern React, TypeScript, and best practices that age well.",
    features: [
      "React + TypeScript",
      "Next.js / Vite",
      "REST & GraphQL APIs",
      "Performance Tuning",
    ],
    accent: "#10b981",
    gradient: "linear-gradient(135deg, #10b98122, #3b82f611)",
    highlight: true,
  },
  {
    icon: Search,
    title: "SEO & Performance",
    desc: "A great website that nobody finds is wasted effort. We build with search engines and Core Web Vitals in mind from day one.",
    features: [
      "On-page SEO",
      "Core Web Vitals",
      "Sitemap & Schema",
      "Analytics Setup",
    ],
    accent: "#8b5cf6",
    gradient: "linear-gradient(135deg, #8b5cf622, #3b82f611)",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce",
    desc: "Product catalogues, inquiry management, and order flows — we set up digital storefronts that handle real business volume.",
    features: [
      "Product Catalogue",
      "Inquiry Management",
      "Payment Gateways",
      "Inventory UX",
    ],
    accent: "#ef4444",
    gradient: "linear-gradient(135deg, #ef444422, #f59e0b11)",
  },
  {
    icon: Wrench,
    title: "Maintenance & Support",
    desc: "Post-launch isn't the end. We offer ongoing maintenance, updates, bug fixes, and performance monitoring.",
    features: [
      "Bug Fixes",
      "Content Updates",
      "Uptime Monitoring",
      "Monthly Reports",
    ],
    accent: "#06b6d4",
    gradient: "linear-gradient(135deg, #06b6d422, #10b98111)",
  },
  {
    icon: Smartphone,
    title: "Mobile-First Builds",
    desc: "With over 70% of traffic from phones, we prioritise mobile performance without ever compromising the desktop experience.",
    features: [
      "Touch Interactions",
      "PWA Support",
      "App-like UX",
      "Offline Capability",
    ],
    accent: "#f97316",
    gradient: "linear-gradient(135deg, #f9731622, #f59e0b11)",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative w-full py-24 md:py-32 overflow-hidden bg-[#f8fafc]"
    >
      <style>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .svc-card:hover .svc-icon {
          transform: scale(1.1) rotate(-4deg);
        }

        .svc-icon {
          transition: transform 0.3s cubic-bezier(0.23,1,0.32,1);
        }
      `}</style>

      {/* Background blob */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          style={{
            position: "absolute",
            bottom: "-10%",
            left: "0",
            width: "600px",
            height: "600px",
            background:
              "radial-gradient(ellipse, rgba(37,99,235,0.08) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative w-full mx-auto px-5 sm:px-8 lg:px-40 xl:px-30 2xl:px-60">
        {/* Header */}
        <div className="mb-16 md:mb-20">
          <div className="flex items-center gap-3 mb-5">
            <div className="h-px w-10 bg-blue-600" />

            <span
              className="text-xs font-bold uppercase tracking-[0.25em]"
              style={{
                color: "#2563eb",
                fontFamily: "'Outfit', sans-serif",
              }}
            >
              What We Do
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <h2
              className="text-4xl xl:text-[40px] 2xl:text-[70px] font-black leading-tight max-w-lg"
              style={{ color: "#0f172a" }}
            >
              Everything your
              <br />
              <span style={{ color: "#10b981" }}>web presence</span> needs.
            </h2>

            <p
              className="max-w-sm text-base leading-relaxed"
              style={{
                color: "rgba(15,23,42,0.7)",
                fontFamily: "'Outfit', sans-serif",
              }}
            >
              End-to-end digital services — from the first sketch to post-launch
              SEO. One studio, zero handoff headaches.
            </p>
          </div>

          <div
            className="mt-10 h-px"
            style={{ background: "rgba(15,23,42,0.08)" }}
          />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((svc, i) => (
            <div
              key={i}
              className="svc-card group relative rounded-2xl p-7 flex flex-col transition-all duration-300 hover:-translate-y-2 cursor-default"
              style={{
                background: svc.highlight ? "#ffffff" : "#ffffff",
                border: svc.highlight
                  ? "1px solid rgba(16,185,129,0.3)"
                  : "1px solid rgba(15,23,42,0.08)",
                boxShadow: "0 8px 30px rgba(15,23,42,0.05)",
              }}
            >
              {svc.highlight && (
                <div
                  className="absolute top-4 right-4 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-widest"
                  style={{
                    background: "rgba(16,185,129,0.12)",
                    color: "#10b981",
                    border: "1px solid rgba(16,185,129,0.25)",
                    fontFamily: "'Outfit', sans-serif",
                  }}
                >
                  Most Popular
                </div>
              )}

              {/* Icon */}
              <div
                className="svc-icon w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                style={{
                  background: svc.gradient,
                  border: `1px solid ${svc.accent}30`,
                }}
              >
                <svc.icon
                  className="w-5 h-5"
                  style={{ color: svc.accent }}
                  strokeWidth={1.8}
                />
              </div>

              <h3
                className="text-xl font-bold mb-3"
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  color: "#0f172a",
                }}
              >
                {svc.title}
              </h3>

              <p
                className="text-sm leading-relaxed mb-6 flex-1"
                style={{
                  color: "rgba(15,23,42,0.7)",
                  fontFamily: "'Outfit', sans-serif",
                }}
              >
                {svc.desc}
              </p>

              {/* Features */}
              <ul className="space-y-2">
                {svc.features.map((f, j) => (
                  <li
                    key={j}
                    className="flex items-center gap-2.5 text-sm"
                    style={{
                      fontFamily: "'Outfit', sans-serif",
                      color: "rgba(15,23,42,0.65)",
                    }}
                  >
                    <span
                      className="w-4 h-4 rounded-full flex items-center justify-center text-xs shrink-0"
                      style={{
                        background: `${svc.accent}15`,
                        color: svc.accent,
                      }}
                    >
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div
          className="mt-16 rounded-2xl p-8 md:p-10"
          style={{
            background: "#ffffff",
            border: "1px solid rgba(15,23,42,0.08)",
          }}
        >
          <p
            className="text-center text-sm font-bold uppercase tracking-widest mb-8"
            style={{
              color: "#0f172a",
              fontFamily: "'Outfit', sans-serif",
            }}
          >
            Our Process
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                label: "Discovery",
                desc: "We learn your business, goals, and audience deeply.",
              },
              {
                step: "02",
                label: "Design",
                desc: "Wireframes and high-fidelity mockups.",
              },
              {
                step: "03",
                label: "Build",
                desc: "Clean code, fast delivery, full responsiveness.",
              },
              {
                step: "04",
                label: "Launch",
                desc: "Deploy, test, optimise, and hand over the keys.",
              },
            ].map((p, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-black mb-2 text-blue-600">
                  {p.step}
                </div>

                <p className="font-bold text-sm mb-1.5 text-slate-900">
                  {p.label}
                </p>

                <p className="text-xs leading-relaxed text-slate-600">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
