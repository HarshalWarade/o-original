const footerLinks = {
  Octalytic: ["About Us", "Our Work", "Services", "Contact"],
  Services: [
    "UI/UX Design",
    "React Development",
    "SEO & Performance",
    "E-Commerce",
  ],
  Legal: ["Privacy Policy", "Terms of Service", "Refund Policy"],
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative w-full pt-16 pb-8 overflow-hidden"
      style={{
        background: "#ffffff",
        borderTop: "1px solid #e2e8f0",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Outfit:wght@400;500;600;700&display=swap');
      `}</style>

      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(37,99,235,0.2), transparent)",
        }}
      />

      <div className="w-full mx-auto px-5 sm:px-8 lg:px-40 xl:px-30 2xl:px-60">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand col */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="text-base font-bold space-font text-[#0f172a]">
                Octalytic
              </span>
            </div>
            <p
              className="text-sm leading-relaxed mb-5 max-w-xs"
              style={{
                color: "#64748b",
                fontFamily: "'Outfit', sans-serif",
              }}
            >
              A Pune-based software studio building high-performance websites
              for businesses that are ready to grow online.
            </p>
            <div className="flex gap-2.5">
              {["in", "gh", "tw", "be"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold transition-all hover:scale-110 hover:border-blue-200 hover:bg-blue-50"
                  style={{
                    background: "#f8fafc",
                    color: "#64748b",
                    fontFamily: "'Outfit', sans-serif",
                    border: "1px solid #e2e8f0",
                  }}
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Link cols */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4
                className="text-xs font-bold uppercase tracking-widest mb-4"
                style={{
                  color: "#94a3b8",
                  fontFamily: "'Outfit', sans-serif",
                }}
              >
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm transition-colors duration-200 hover:text-blue-600"
                      style={{
                        color: "#475569",
                        fontFamily: "'Outfit', sans-serif",
                      }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6"
          style={{ borderTop: "1px solid #f1f5f9" }}
        >
          <p
            className="text-xs"
            style={{
              color: "#94a3b8",
              fontFamily: "'Outfit', sans-serif",
            }}
          >
            © {year} <span className="space-font">Octalytic</span>. All rights
            reserved. Made with ❤️ in Pune, India.
          </p>
          <div className="flex items-center gap-1.5">
            <div
              className="w-1.5 h-1.5 rounded-full bg-emerald-500"
              style={{ boxShadow: "0 0 6px rgba(16,185,129,0.3)" }}
            />
            <p
              className="text-xs"
              style={{
                color: "#94a3b8",
                fontFamily: "'Outfit', sans-serif",
              }}
            >
              All systems operational
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
