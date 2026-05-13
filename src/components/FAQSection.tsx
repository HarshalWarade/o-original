import { useState } from "react";

const faqs = [
  {
    q: "How long does it take to build a website?",
    a: "It all depends on your vision and the impact you want to make. Whether it's a sleek landing page or a massive digital platform, we'll map out the perfect timeline together. Get started by booking a discovery call!",
  },
  {
    q: "Will my website show up on Google?",
    a: "Absolutely. We bake SEO into the very DNA of your site. From lightning-fast load speeds and mobile-first design to a clean technical architecture (like sitemaps and schema), we ensure your site speaks Google’s language fluently from day one. Want to dominate the rankings? We also offer pro SEO growth packages to keep you climbing.",
  },
  {
    q: "Do I need to provide the content, or will you write it?",
    a: "The choice is yours. If you have your text, branding, and photos ready to go, we'll polish and publish them beautifully. Prefer a hands-off approach? Our professional copywriting add-on delivers high-impact content tailored specifically to your industry. We can also collaborate with you to shape your vision from scratch.",
  },
  {
    q: "What happens after the website launches?",
    a: "We don't disappear after go-live. Every project includes a 30-day post-launch support window at no charge. After that, you can opt into maintenance plans covering updates, uptime monitoring, backups, and priority bug fixes.",
  },
  {
    q: "Can you redesign my existing website?",
    a: "Absolutely. We'll audit your current site, identify performance issues, and rebuild it with a better design and technical foundation while preserving SEO authority wherever possible.",
  },
  {
    q: "Will I be able to update the website myself?",
    a: "Yes. We can integrate a CMS so you can update text, images, and products without touching code. We also provide a short walkthrough for your team.",
  },
  {
    q: "Do you work with clients outside Pune?",
    a: "Definitely. We work remotely across India using WhatsApp, email, and video calls. Collaboration is smooth and timezone-friendly.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative w-full py-24 md:py-32 overflow-hidden"
      style={{ background: "#f8fafc" }} // light background
    >
      <style>{`
        @keyframes slideDown {
          from { opacity: 0; max-height: 0; }
          to   { opacity: 1; max-height: 500px; }
        }
        @keyframes slideUp {
          from { opacity: 1; max-height: 500px; }
          to   { opacity: 0; max-height: 0; }
        }
        .faq-answer-open {
          animation: slideDown 0.35s cubic-bezier(0.23,1,0.32,1) both;
          overflow: hidden;
        }
        .faq-answer-close {
          animation: slideUp 0.25s cubic-bezier(0.23,1,0.32,1) both;
          overflow: hidden;
        }
      `}</style>

      {/* Background decoration */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(59,130,246,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative w-full py-20 mx-auto px-5 sm:px-8 lg:px-40 xl:px-30 2xl:px-60">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-10 bg-blue-500" />
            <span
              className="text-xs font-bold uppercase tracking-[0.25em]"
              style={{
                color: "#2563eb",
                fontFamily: "'Outfit', sans-serif",
              }}
            >
              FAQ
            </span>
            <div className="h-px w-10 bg-blue-500" />
          </div>

          <h2
            className="text-4xl sm:text-5xl font-black leading-tight mb-4"
            style={{ color: "#0f172a" }}
          >
            Questions we get
            <br />
            <span style={{ color: "#2563eb" }}>all the time.</span>
          </h2>

          <p
            className="text-base max-w-sm mx-auto"
            style={{
              color: "#475569",
              fontFamily: "'Outfit', sans-serif",
            }}
          >
            Can't find your answer here? Just drop us a message in the contact
            section below.
          </p>
        </div>

        {/* Accordion */}
        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => {
            const isOpen = open === i;

            return (
              <div
                key={i}
                className="rounded-md overflow-hidden transition-all duration-300"
                style={{
                  background: isOpen ? "#eff6ff" : "#ffffff",
                  border: isOpen ? "1px solid #3b82f6" : "1px solid #e2e8f0",
                  boxShadow: "0 4px 16px rgba(15,23,42,0.04)",
                }}
              >
                <button
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span
                    className="text-sm md:text-base font-semibold leading-snug"
                    style={{
                      fontFamily: "'Outfit', sans-serif",
                      color: isOpen ? "#0f172a" : "#334155",
                    }}
                  >
                    {faq.q}
                  </span>

                  {/* Icon */}
                  <div
                    className={`shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-300 ${
                      isOpen
                        ? "bg-blue-100 border border-blue-300 rotate-45"
                        : "bg-slate-100 border border-slate-200"
                    }`}
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M6 2v8M2 6h8"
                        stroke={isOpen ? "#2563eb" : "#64748b"}
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </button>

                {isOpen && (
                  <div className="faq-answer-open px-6 pb-5">
                    <div className="h-px mb-4 bg-slate-200" />
                    <p
                      className="text-[16px] leading-[1.8]"
                      style={{ color: "#475569" }}
                    >
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div
          className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-md p-6"
          style={{
            background: "#ffffff",
            border: "1px solid #e2e8f0",
          }}
        >
          <p style={{ color: "#475569", fontSize: "14px" }}>
            Still have a question? We'd love to hear from you.
          </p>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("#contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-semibold transition-all"
            style={{
              background: "#2563eb",
              color: "#ffffff",
            }}
          >
            Ask Us Directly
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path
                d="M2 7h10M8 3l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
