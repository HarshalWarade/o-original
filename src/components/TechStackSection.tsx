const stacks = [
  {
    category: "Frontend",
    accent: "#f59e0b",
    tools: [
      { name: "React", icon: "⚛️", desc: "UI Library" },
      { name: "TypeScript", icon: "🔷", desc: "Type Safety" },
      { name: "Next.js", icon: "▲", desc: "Framework" },
      { name: "Tailwind", icon: "🌊", desc: "CSS Framework" },
      { name: "Framer", icon: "🎯", desc: "Animations" },
      { name: "Vite", icon: "⚡", desc: "Build Tool" },
    ],
  },
  {
    category: "Backend",
    accent: "#10b981",
    tools: [
      { name: "Node.js", icon: "🟢", desc: "Runtime" },
      { name: "Express", icon: "🛤️", desc: "API Framework" },
      { name: "PostgreSQL", icon: "🐘", desc: "Database" },
      { name: "MongoDB", icon: "🍃", desc: "NoSQL DB" },
      { name: "Prisma", icon: "🔺", desc: "ORM" },
      { name: "REST APIs", icon: "🔗", desc: "Integration" },
    ],
  },
  {
    category: "Tools & Deploy",
    accent: "#a78bfa",
    tools: [
      { name: "Vercel", icon: "▲", desc: "Deployment" },
      { name: "GitHub", icon: "🐙", desc: "Version Control" },
      { name: "Figma", icon: "🎨", desc: "Design" },
      { name: "Docker", icon: "🐳", desc: "Containers" },
      { name: "Cloudflare", icon: "🌐", desc: "CDN & DNS" },
      { name: "Analytics", icon: "📊", desc: "Data Insights" },
    ],
  },
];

export default function TechStackSection() {
  return (
    <section
      id="tech"
      className="relative w-full py-24 md:py-28 overflow-hidden"
      style={{ background: "#09090b" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Outfit:wght@400;500;600;700&display=swap');
        .tool-chip:hover { transform: translateY(-3px) scale(1.04); }
        .tool-chip { transition: transform 0.25s cubic-bezier(0.23,1,0.32,1), box-shadow 0.25s; }
      `}</style>

      {/* Grid bg */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative w-full mx-auto px-5 sm:px-8 lg:px-40 xl:px-30 2xl:px-60">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-10" style={{ background: "#a78bfa" }} />
              <span
                className="text-xs font-bold uppercase tracking-[0.25em]"
                style={{ color: "#a78bfa", fontFamily: "'Outfit', sans-serif" }}
              >
                Our Stack
              </span>
            </div>
            <h2
              className="text-4xl sm:text-5xl font-black leading-tight"
              style={{
                color: "#f8f4ef",
              }}
            >
              Built with the
              <br />
              <span style={{ color: "#a78bfa" }}>right tools.</span>
            </h2>
          </div>
          <p
            className="max-w-xs text-sm leading-relaxed"
            style={{
              color: "rgba(255,255,255,0.4)",
              fontFamily: "'Outfit', sans-serif",
            }}
          >
            We pick the best technology for each project — no dogma, just what
            ships fast, scales well, and keeps your site running for years.
          </p>
        </div>

        {/* Stack columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {stacks.map((stack) => (
            <div
              key={stack.category}
              className="rounded-2xl p-6"
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              <div className="flex items-center gap-2.5 mb-5">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{
                    background: stack.accent,
                    boxShadow: `0 0 8px ${stack.accent}80`,
                  }}
                />
                <h3
                  className="text-sm font-bold uppercase tracking-widest"
                  style={{
                    color: stack.accent,
                    fontFamily: "'Outfit', sans-serif",
                  }}
                >
                  {stack.category}
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {stack.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="tool-chip flex items-center gap-2.5 px-3 py-2.5 rounded-xl cursor-default"
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.07)",
                    }}
                  >
                    <span className="text-lg leading-none">{tool.icon}</span>
                    <div>
                      <p
                        className="text-xs font-semibold leading-none mb-0.5"
                        style={{
                          color: "#f8f4ef",
                          fontFamily: "'Outfit', sans-serif",
                        }}
                      >
                        {tool.name}
                      </p>
                      <p
                        className="text-[10px]"
                        style={{
                          color: "rgba(255,255,255,0.3)",
                          fontFamily: "'Outfit', sans-serif",
                        }}
                      >
                        {tool.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Quality badges strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            {
              icon: "🔒",
              label: "Security-first",
              desc: "HTTPS, sanitised inputs, no data leaks",
            },
            {
              icon: "🚀",
              label: "Core Web Vitals",
              desc: "LCP < 2.5s, CLS < 0.1, FID < 100ms",
            },
            {
              icon: "♿",
              label: "Accessible",
              desc: "WCAG 2.1 AA compliant by default",
            },
            {
              icon: "📱",
              label: "Mobile-first",
              desc: "Tested on real devices, not just emulators",
            },
          ].map((b) => (
            <div
              key={b.label}
              className="rounded-xl p-4 text-center"
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              <div className="text-2xl mb-2">{b.icon}</div>
              <p
                className="text-xs font-bold mb-1"
                style={{ color: "#f8f4ef", fontFamily: "'Outfit', sans-serif" }}
              >
                {b.label}
              </p>
              <p
                className="text-[10px] leading-relaxed"
                style={{
                  color: "rgba(255,255,255,0.3)",
                  fontFamily: "'Outfit', sans-serif",
                }}
              >
                {b.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
