import { CircleCheck } from "lucide-react";
import { useState, useEffect, useRef } from "react";

const testimonials = [
  {
    quote:
      "Before the website, most of our clients found us through word of mouth alone. Within three months of launch we were getting weekly inquiries from buyers in Mumbai, Surat, and even Hyderabad — people who found us on Google. The ROI on this website has been extraordinary. Now we are across India.",
    name: "Anil J Supe",
    title: "Founder and CEO",
    company: "All In One Technology, Pune",
    avatar: "AS",
    accent: "#2563eb",
    rating: 5,
  },
  {
    quote:
      "We needed a platform that could handle our massive product catalogue and connect distributors from multiple states. The team understood our supply chain challenges deeply and delivered a website that felt built specifically for our scale. Our distributor onboarding has never been smoother.",
    name: "Yogesh Patil",
    title: "Founder and CEO",
    company: "VidhiVihanAgroProducts, Pan-India",
    avatar: "YP",
    accent: "#10b981",
    rating: 5,
  },
  {
    quote:
      "Our students used to stand in long queues just to check if a book was available. Now they search the entire library catalog from their phones in seconds. The team went out of their way to understand our workflows and built something that faculty and students both love using.",
    name: "Supriya Bejalwar",
    title: "Librarian",
    company: "Prof. Ram Meghe College of Engineering and Management, Badnera.",
    avatar: "SB",
    accent: "#8b5cf6",
    rating: 5,
  },
];

function StarRating({ count, color }: { count: number; color: string }) {
  return (
    <div className="flex gap-1">
      {Array(count)
        .fill(0)
        .map((_, i) => (
          <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill={color}>
            <path d="M7 1l1.5 3.5L12 5l-2.5 2.5.6 3.5L7 9.5 3.9 11l.6-3.5L2 5l3.5-.5L7 1z" />
          </svg>
        ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = (index: number) => {
    if (animating || index === active) return;
    setAnimating(true);
    setTimeout(() => {
      setActive(index);
      setAnimating(false);
    }, 300);
  };

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 10000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const current = testimonials[active];

  return (
    <section
      id="testimonials"
      className="relative w-full py-24 md:py-32 overflow-hidden"
      style={{ background: "#f8fafc" }}
    >
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeOut {
          from { opacity: 1; transform: translateY(0); }
          to { opacity: 0; transform: translateY(-8px); }
        }

        .testi-in { animation: fadeIn 0.35s cubic-bezier(0.23,1,0.32,1) both; }
        .testi-out { animation: fadeOut 0.25s cubic-bezier(0.23,1,0.32,1) both; }

        @keyframes scaleProgress {
          from { width: 0%; }
          to { width: 100%; }
        }

        .progress-bar {
          animation: scaleProgress 10s linear both;
        }
      `}</style>

      {/* Decorative quote */}
      <div
        className="absolute top-12 left-8 md:left-20 text-[12rem] font-black pointer-events-none select-none"
        style={{ color: "rgba(37,99,235,0.05)", lineHeight: 1 }}
      >
        "
      </div>

      {/* Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 100%, rgba(37,99,235,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 lg:px-40 xl:px-30 2xl:px-60">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-10 bg-blue-600" />

            <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-600">
              Client Voices
            </span>

            <div className="h-px w-10 bg-blue-600" />
          </div>

          <h2 className="text-4xl xl:text-[40px] 2xl:text-[70px] font-black leading-tight text-slate-900">
            Words from those
            <br />
            <em className="not-italic text-blue-600">who trust us.</em>
          </h2>
        </div>

        {/* Card */}
        <div
          className="relative rounded-3xl p-8 md:p-12 mb-8 overflow-hidden"
          style={{
            background: "#ffffff",
            border: `1px solid ${current.accent}30`,
            boxShadow: "0 20px 50px rgba(15,23,42,0.08)",
          }}
        >
          <div
            className="absolute top-0 right-0 w-64 h-64 pointer-events-none"
            style={{
              background: `radial-gradient(circle at top right, ${current.accent}10, transparent 60%)`,
            }}
          />

          <div className={animating ? "testi-out" : "testi-in"}>
            {/* Rating */}
            <div className="mb-6">
              <StarRating count={current.rating} color={current.accent} />
            </div>

            {/* Quote */}
            <blockquote className="text-sm md:text-base leading-relaxed mb-8 max-w-4xl italic text-slate-700">
              "{current.quote}"
            </blockquote>

            {/* Author */}
            <div className="flex items-center gap-4">
              <div
                className="w-12 aspect-square rounded-full flex items-center justify-center p-2 text-sm"
                style={{
                  background: `${current.accent}15`,
                  border: `1px solid ${current.accent}30`,
                  color: current.accent,
                }}
              >
                {current.avatar}
              </div>

              <div>
                <p className="font-bold text-sm text-slate-900">
                  {current.name}
                </p>

                <p className="text-xs text-slate-500">
                  {current.title} · {current.company}
                </p>
              </div>

              <div
                className="ml-auto flex items-center gap-1.5 px-3 py-1.5 rounded-full"
                style={{
                  background: `${current.accent}10`,
                  border: `1px solid ${current.accent}25`,
                }}
              >
                <span className="text-xs font-semibold text-slate-700 flex items-center gap-1 lg:gap-2">
                  <CircleCheck size={13} /> Verified
                </span>
              </div>
            </div>
          </div>

          {/* Progress */}
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-slate-200">
            <div
              key={active}
              className="progress-bar h-full"
              style={{ background: current.accent }}
            />
          </div>
        </div>

        {/* Selector */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex gap-3 flex-wrap justify-center sm:justify-start">
            {testimonials.map((t, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all"
                style={{
                  background: i === active ? `${t.accent}10` : "#ffffff",
                  border:
                    i === active
                      ? `1px solid ${t.accent}30`
                      : "1px solid #e2e8f0",
                }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black"
                  style={{
                    background: `${t.accent}15`,
                    color: t.accent,
                  }}
                >
                  {t.avatar}
                </div>

                <div>
                  <p className="text-xs font-bold text-slate-900">
                    {t.name.split(" ")[0]}
                  </p>
                  <p className="text-[10px] text-slate-500">
                    {t.company.split(",")[0]}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Arrows */}
          <div className="flex gap-2">
            {[
              {
                label: "←",
                action: () =>
                  goTo(
                    (active - 1 + testimonials.length) % testimonials.length,
                  ),
              },
              {
                label: "→",
                action: () => goTo((active + 1) % testimonials.length),
              },
            ].map((btn, i) => (
              <button
                key={i}
                onClick={btn.action}
                className="w-10 h-10 rounded-xl flex items-center justify-center font-bold transition-all hover:scale-105"
                style={{
                  background: "#ffffff",
                  color: "#334155",
                  border: "1px solid #e2e8f0",
                }}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
