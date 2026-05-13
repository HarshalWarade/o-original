import confetti from "canvas-confetti";
import { useEffect } from "react";
import CTABanner from "./Ctabanner";

export default function PortfolioHero() {
  useEffect(() => {
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { x: 0, y: 0.6 },
      colors: ["#2563eb", "#10b981", "#8b5cf6"],
    });

    // right burst (slightly delayed for “lush” feel)
    setTimeout(() => {
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { x: 1, y: 0.6 },
        colors: ["#2563eb", "#f59e0b", "#ef4444"],
      });
    }, 120);

    // optional center pop
    setTimeout(() => {
      confetti({
        particleCount: 80,
        spread: 100,
        origin: { x: 0.5, y: 0.5 },
        gravity: 0.9,
      });
    }, 200);
  }, []);

  return (
    <>
      <section
        className="relative w-full min-h-screen flex flex-col justify-center overflow-hidden"
        style={{ background: "#f8fafc" }}
      >
        <style>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(32px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-12px);
          }
        }

        @keyframes pulse-ring {
          0% {
            transform: scale(0.95);
            box-shadow: 0 0 0 0 rgba(37,99,235,0.35);
          }
          70% {
            transform: scale(1);
            box-shadow: 0 0 0 16px rgba(37,99,235,0);
          }
          100% {
            transform: scale(0.95);
            box-shadow: 0 0 0 0 rgba(37,99,235,0);
          }
        }

        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .hero-fade-1 {
          animation: fadeUp 0.8s 0.1s cubic-bezier(0.23,1,0.32,1) both;
        }

        .hero-fade-2 {
          animation: fadeUp 0.8s 0.25s cubic-bezier(0.23,1,0.32,1) both;
        }

        .hero-fade-3 {
          animation: fadeUp 0.8s 0.4s cubic-bezier(0.23,1,0.32,1) both;
        }

        .hero-fade-4 {
          animation: fadeUp 0.8s 0.55s cubic-bezier(0.23,1,0.32,1) both;
        }

        .hero-fade-5 {
          animation: fadeUp 0.8s 0.7s cubic-bezier(0.23,1,0.32,1) both;
        }

        .float-badge {
          animation: float 4s ease-in-out infinite;
        }

        .pulse-dot {
          animation: pulse-ring 2.2s ease-in-out infinite;
        }

        .marquee-track {
          animation: marquee 22s linear infinite;
        }

        .noise-overlay::after {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
          pointer-events: none;
          opacity: 0.35;
        }
      `}</style>

        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none noise-overlay">
          {/* Top radial */}
          <div
            style={{
              position: "absolute",
              top: "-20%",
              left: "50%",
              transform: "translateX(-50%)",
              width: "900px",
              height: "600px",
              background:
                "radial-gradient(ellipse, rgba(37,99,235,0.10) 0%, transparent 65%)",
            }}
          />

          {/* Bottom radial */}
          <div
            style={{
              position: "absolute",
              bottom: "10%",
              right: "-10%",
              width: "500px",
              height: "500px",
              background:
                "radial-gradient(ellipse, rgba(16,185,129,0.08) 0%, transparent 65%)",
            }}
          />

          {/* Grid lines */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "linear-gradient(rgba(15,23,42,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.04) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="relative w-full mx-auto px-5 sm:px-8 lg:px-40 xl:px-30 2xl:px-60 pt-24 pb-16">
          <div className="flex flex-col lg:flex-row lg:items-center gap-16">
            {/* Left Content */}
            <div className="flex-1 max-w-2xl">
              {/* Status Badge */}
              <div className="hero-fade-1 inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-8 bg-emerald-100 border border-emerald-200">
                <span className="pulse-dot h-1 w-1 2xl:w-2 2xl:h-2 rounded-full bg-emerald-500 block" />

                <span className="text-xs font-semibold tracking-widest uppercase text-emerald-600 xl:text-[8px] 2xl:text-xs">
                  Available for new projects
                </span>
              </div>

              {/* Heading */}
              <h1 className="hero-fade-2 font-semibold leading-[1.24] mb-6 text-slate-900 text-4xl xl:text-[40px] 2xl:text-[60px]">
                Designing
                <br />
                <span className="text-blue-600">incredible</span>
                <br />
                digital solutions
                <br />
              </h1>

              {/* Description */}
              <p className="hero-fade-3 xl:text-[15px] 2xl:text-lg leading-relaxed mb-10 max-w-lg text-slate-600">
                We're a Pune-based software studio crafting fast, reliable, and
                scalable web experiences that help businesses turn ideas into
                measurable results, not just beautiful interfaces.
              </p>

              {/* CTA Buttons */}
              <div className="hero-fade-4 flex flex-wrap gap-3 xl:gap-4 mb-10 xl:mb-12">
                {/* Primary Button */}
                <a
                  href="#projects"
                  className="
                  flex items-center gap-2
                  px-5 py-2.5
                  xl:px-4 xl:py-2 xl:text-[12px]
                  text-sm
                  2xl:text-base 2xl:px-7 2xl:py-3.5
                  rounded-md
                  font-semibold
                  transition-all duration-300
                  bg-blue-600
                  hover:bg-blue-700
                  text-white
                  shadow-md
                "
                >
                  View Our Work
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M8 3l5 5-5 5M3 8h10"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>

                {/* Secondary Button */}
                <a
                  href="#contact"
                  className="
                  flex items-center gap-2
                  px-5 py-2.5
                  text-sm
                  xl:px-4 xl:py-2 xl:text-[12px]
                  2xl:px-7 2xl:py-3.5 2xl:text-base
                  rounded-md
                  font-semibold
                  transition-all duration-300
                  border border-slate-300
                  hover:border-blue-500
                  hover:text-blue-600
                  bg-white
                  text-slate-700
                  shadow-sm
                "
                >
                  Let's Talk
                </a>
              </div>

              {/* Stats */}
              <div className="hero-fade-5 flex flex-wrap gap-8">
                {[
                  { num: "30+", label: "Clients" },
                  { num: "100%", label: "Satisfaction" },
                  { num: "Pune", label: "Based" },
                ].map((s) => (
                  <div
                    className="flex flex-col gap-2 items-center"
                    key={s.label}
                  >
                    <p className="text-blue-600 font-semibold text-[24px] xl:text-[18px] 2xl:text-3xl">
                      {s.num}
                    </p>

                    <p
                      className="uppercase tracking-widest"
                      style={{
                        fontSize: "clamp(0.6rem, 1vw, 0.85rem)",
                        color: "rgba(15,23,42,0.65)",
                        fontFamily: "'Outfit', sans-serif",
                      }}
                    >
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Visual */}
            <div className="hidden lg:flex flex-1 justify-center items-center relative h-96">
              {/* Glow */}
              <div
                className="absolute w-56 h-56 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(37,99,235,0.15), transparent 70%)",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%,-50%)",
                }}
              />

              {[
                {
                  label: "FRP Manufacturer",
                  sub: "Pune",
                  color: "#2563eb",
                  top: "8%",
                  left: "5%",
                  delay: "0s",
                },
                {
                  label: "Agri Supplier",
                  sub: "Pan-India",
                  color: "#10b981",
                  top: "20%",
                  right: "8%",
                  delay: "1.2s",
                },
                {
                  label: "College Library",
                  sub: "Pune",
                  color: "#8b5cf6",
                  bottom: "15%",
                  left: "10%",
                  delay: "2.4s",
                },
              ].map((card) => (
                <div
                  key={card.label}
                  className="
                  absolute
                  float-badge
                  rounded-2xl
                  px-5 py-3.5
                  flex flex-col gap-1
                  bg-white/80
                  backdrop-blur-md
                  border
                  shadow-xl
                  ring-1 ring-slate-100
                "
                  style={{
                    top: card.top,
                    left: card.left,
                    right: card.right,
                    bottom: card.bottom,
                    animationDelay: card.delay,
                    borderColor: `${card.color}30`,
                  }}
                >
                  <p className="text-[16px] font-bold text-slate-900">
                    {card.label}
                  </p>

                  <p className="text-sm mt-0.5" style={{ color: card.color }}>
                    ✓ Live & Converting
                  </p>
                </div>
              ))}

              {/* Center Icon */}
              <div
                className="relative z-10 w-24 h-24 rounded-2xl flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(37,99,235,0.15), rgba(59,130,246,0.10))",
                  border: "1px solid rgba(37,99,235,0.2)",
                  // boxShadow: "0 0 60px rgba(37,99,235,0.15)",
                }}
              >
                <button className="text-4xl space-font cursor-pointer">
                  O
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
