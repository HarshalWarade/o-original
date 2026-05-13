import { DraftingCompass, Handshake, TrendingUp, Zap } from "lucide-react";

const values = [
  {
    icon: Zap,
    title: "Speed, without compromise",
    desc: "Fast delivery, backed by uncompromising standards in code quality, performance, and accessibility.",
    accent: "#2563eb",
  },
  {
    icon: DraftingCompass,
    title: "Intentional design",
    desc: "Every detail is deliberate—crafted to reflect your brand, guide your users, and support your goals.",
    accent: "#8b5cf6",
  },
  {
    icon: TrendingUp,
    title: "Outcome-driven",
    desc: "We measure success by impact—growth in traffic, leads, and revenue, not just visual appeal.",
    accent: "#10b981",
  },
  {
    icon: Handshake,
    title: "Transparent partnership",
    desc: "Clear thinking, honest advice, and no unnecessary complexity—just what your business truly needs.",
    accent: "#ef4444",
  },
];

const milestones = [
  {
    year: "2022",
    event: "Founded Octalytic with a single laptop and a big ambition.",
  },
  {
    year: "2023",
    event:
      "Launched website for Pune's leading FRP manufacturer — first major client.",
  },
  {
    year: "2024",
    event:
      "Scaled to serve India's largest agri products supplier across 18 states.",
  },
  {
    year: "2025",
    event: "Digitised our college's central library catalog.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative w-full py-24 md:py-32 overflow-hidden"
      style={{ background: "#f8fafc" }}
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

        .abt-fade {
          animation: fadeUp 0.7s cubic-bezier(0.23,1,0.32,1) both;
        }
      `}</style>

      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(15,23,42,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Soft glow */}
      <div
        className="absolute top-0 right-0 w-96 h-96 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(37,99,235,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="relative w-full mx-auto px-5 sm:px-8 lg:px-40 xl:px-30 2xl:px-60">
        {/* Header */}
        <div className="mb-16 md:mb-20">
          <div className="flex items-center gap-3 mb-5">
            <div className="h-px w-10 bg-blue-600" />

            <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-600">
              Our Story
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <h2
              className="text-4xl xl:text-[40px] 2xl:text-[70px] font-black leading-tight max-w-lg"
              style={{ color: "#0f172a" }}
            >
              Built in Pune.
              <br />
              <em className="not-italic text-blue-600">Trusted</em> across
              India.
            </h2>

            <p
              className="max-w-md text-base leading-relaxed"
              style={{
                color: "rgba(15,23,42,0.7)",
                fontFamily: "'Outfit', sans-serif",
              }}
            >
              We build websites with one goal: real business growth. Our work
              has helped clients expand beyond India—using their website as the
              engine.
            </p>
          </div>

          <div
            className="mt-10 h-px"
            style={{ background: "rgba(15,23,42,0.08)" }}
          />
        </div>

        {/* Story + Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Story */}
          <div>
            <p
              className="text-lg leading-[1.85] mb-6 text-justify"
              style={{
                color: "rgba(15,23,42,0.7)",
                fontFamily: "'Outfit', sans-serif",
              }}
            >
              We started out as students who kept noticing the same thing—so
              many solid businesses in Pune either had outdated websites or none
              at all. And because of that, they were basically invisible online.
              It didn't sit right with us, so we started building.
            </p>

            <p
              className="text-lg leading-[1.85] mb-6 text-justify"
              style={{
                color: "rgba(15,23,42,0.7)",
                fontFamily: "'Outfit', sans-serif",
              }}
            >
              Not just nice-looking websites, but ones that actually work—clear
              to navigate, fast to load, and set up so people can find them on
              Google.
            </p>

            <p
              className="text-lg leading-[1.85] text-justify"
              style={{
                color: "rgba(15,23,42,0.7)",
                fontFamily: "'Outfit', sans-serif",
              }}
            >
              We're still early, but even with just a few clients, one thing is
              clear: a good website isn't just there for show—it can genuinely
              grow a business.
            </p>
          </div>

          {/* Timeline */}
          <div
            className="relative pl-6 border-l"
            style={{ borderColor: "rgba(15,23,42,0.12)" }}
          >
            {milestones.map((m, i) => (
              <div key={i} className="relative mb-8 last:mb-0">
                <div
                  className="absolute -left-[1.87rem] top-1 w-3 h-3 rounded-full border-2"
                  style={{
                    background:
                      i === milestones.length - 1 ? "#2563eb" : "#ffffff",
                    borderColor:
                      i === milestones.length - 1
                        ? "#2563eb"
                        : "rgba(15,23,42,0.2)",
                  }}
                />

                <span className="text-xs font-bold uppercase tracking-widest mb-1 block text-blue-600">
                  {m.year}
                </span>

                <p
                  className="text-sm leading-relaxed"
                  style={{
                    color: "rgba(15,23,42,0.7)",
                    fontFamily: "'Outfit', sans-serif",
                  }}
                >
                  {m.event}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="h-px w-10 bg-blue-600" />

            <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-600">
              What We Stand For
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <div
                key={i}
                className="group rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: "#ffffff",
                  border: "1px solid rgba(15,23,42,0.08)",
                  boxShadow: "0 8px 30px rgba(15,23,42,0.05)",
                }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                  style={{
                    background: `${v.accent}15`,
                    border: `1px solid ${v.accent}25`,
                  }}
                >
                  <v.icon className="w-5 h-5" style={{ color: v.accent }} />
                </div>

                <h4
                  className="text-base font-bold mb-2"
                  style={{
                    fontFamily: "'Outfit', sans-serif",
                    color: "#0f172a",
                  }}
                >
                  {v.title}
                </h4>

                <p
                  className="text-sm leading-relaxed"
                  style={{
                    color: "rgba(15,23,42,0.7)",
                    fontFamily: "'Outfit', sans-serif",
                  }}
                >
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
