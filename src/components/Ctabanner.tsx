export default function CTABanner() {
  return (
    <section
      className="relative w-full py-20 overflow-hidden"
      style={{ background: "#f8fafc" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Outfit:wght@400;500;600;700;800&display=swap');

        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.6;
          }
          50% {
            opacity: 1;
          }
        }

        .pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
      `}</style>

      {/* Background Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(37,99,235,0.08) 0%, rgba(59,130,246,0.05) 40%, rgba(139,92,246,0.06) 100%)",
        }}
      />

      {/* Grid Pattern */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(15,23,42,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.03) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Glow Orb Left */}
      <div
        className="pulse-slow absolute left-1/4 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(37,99,235,0.12) 0%, transparent 70%)",
        }}
      />

      {/* Glow Orb Right */}
      <div
        className="pulse-slow absolute right-1/4 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(139,92,246,0.10) 0%, transparent 70%)",
          animationDelay: "1.5s",
        }}
      />

      {/* Top Border */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(37,99,235,0.25), rgba(139,92,246,0.25), transparent)",
        }}
      />

      {/* Bottom Border */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(37,99,235,0.25), rgba(139,92,246,0.25), transparent)",
        }}
      />

      <div className="relative max-w-4xl mx-auto px-5 sm:px-8 text-center">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
          style={{
            background: "rgba(37,99,235,0.08)",
            border: "1px solid rgba(37,99,235,0.18)",
          }}
        >
          <span
            className="text-xs font-semibold uppercase tracking-widest"
            style={{
              color: "#2563eb",
              fontFamily: "'Outfit', sans-serif",
            }}
          >
            Limited spots open this quarter
          </span>
        </div>

        {/* Heading */}
        <h2
          className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight mb-5"
          style={{ color: "#0f172a" }}
        >
          Your competitors already
          <br />
          <span
            style={{
              display: "inline-block",
              background: "linear-gradient(90deg, #2563eb, #3b82f6, #8b5cf6)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent",
            }}
          >
            have a website.
          </span>
        </h2>

        {/* Description */}
        <p
          className="text-lg max-w-xl mx-auto mb-10"
          style={{
            color: "rgba(15,23,42,0.70)",
            fontFamily: "'Outfit', sans-serif",
          }}
        >
          The question is whether yours is working hard enough. Let's fix that —
          together, starting with a free 30-minute discovery call.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 justify-center">
          {/* Primary Button */}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();

              document.querySelector("#contact")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
            className="
              flex items-center gap-2
              px-8 py-4
              rounded-md
              font-bold text-base
              transition-all duration-300
              bg-blue-600
              hover:bg-blue-700
              text-white
              shadow-md
            "
          >
            Book a Free Discovery Call
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path
                d="M3 9h12M11 5l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          {/* Secondary Button */}
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();

              document.querySelector("#projects")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
            className="
              flex items-center gap-2
              px-8 py-4
              rounded-md
              font-bold text-base
              transition-all duration-300
              border border-slate-300
              hover:border-blue-500
              hover:text-blue-600
              bg-white
              text-slate-700
              shadow-sm
            "
          >
            View Our Work
          </a>
        </div>

        {/* Trust Row */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-10">
          {[
            "No long-term contracts",
            "Fixed-price quotes",
            "30-day post-launch support",
          ].map((item) => (
            <span
              key={item}
              className="text-sm"
              style={{
                color: "rgba(15,23,42,0.75)",
                fontFamily: "'Outfit', sans-serif",
              }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
