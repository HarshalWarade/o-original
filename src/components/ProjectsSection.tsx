import ProjectCard, { type Project } from "./Projectcard";

const projects: Project[] = [
  {
    id: 1,
    tag: "Manufacturing",
    title: "Digital Presence for FRP Leader",
    client: "FRP Products Manufacturer",
    location: "Pune, Maharashtra",
    description:
      "Pune's most renowned manufacturer of Fiber Reinforced Plastic products needed a modern web presence to match their industry reputation. We built a robust, conversion-focused website highlighting their product catalog, certifications, and industrial expertise — turning visitors into qualified leads.",
    impact:
      "The client now receives consistent inbound inquiries from contractors and industrial buyers across India, replacing their reliance on cold outreach.",
    stats: [
      { label: "Organic Traffic", value: "3×" },
      { label: "Lead Forms", value: "+80%" },
      { label: "Avg. Session", value: "4.2m" },
    ],
    accent: "#2563eb",
    accentText: "#2563eb",
    icon: "🏗️",
    gradient: "linear-gradient(90deg, #2563eb, #3b82f6)",
  },
  {
    id: 2,
    tag: "Agriculture",
    title: "Scaling India's Agri Supply Chain",
    client: "Agricultural Products Supplier",
    location: "Pan-India",
    description:
      "India's largest agricultural products supplier required a scalable platform to connect farmers, distributors, and buyers across the country. We engineered a feature-rich website with product listings, regional availability filters, and an inquiry management system built for high-volume traffic.",
    impact:
      "The platform bridged gaps across the supply chain, allowing the client to onboard distributors from 18+ states and field thousands of monthly product queries seamlessly.",
    stats: [
      { label: "States Reached", value: "18+" },
      { label: "Monthly Visits", value: "12K+" },
      { label: "Distributor Signups", value: "+65%" },
    ],
    accent: "#10b981",
    accentText: "#10b981",
    icon: "🌾",
    gradient: "linear-gradient(90deg, #10b981, #3b82f6)",
  },
  {
    id: 3,
    tag: "Education",
    title: "Central Library Goes Digital",
    client: "College Central Library",
    location: "Pune, Maharashtra",
    description:
      "Our alma mater's central library was managing thousands of books, journals, and student borrowings through outdated manual systems. We delivered a clean, accessible web portal for catalog search, availability checks, and resource discovery — purpose-built for students and faculty.",
    impact:
      "Students can now search the full catalog from their phones, dramatically reducing queue times at counters and improving overall library utilization during exam seasons.",
    stats: [
      { label: "Books Online", value: "10K+" },
      { label: "Active Users", value: "2K+" },
      { label: "Search Queries/mo", value: "8K+" },
    ],
    accent: "#8b5cf6",
    accentText: "#8b5cf6",
    icon: "📚",
    gradient: "linear-gradient(90deg, #8b5cf6, #ec4899)",
  },
];

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative w-full py-24 md:py-32 overflow-hidden"
      style={{ background: "#f8fafc" }}
    >
      <style>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(28px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes shimmer {
          0% {
            background-position: -200% center;
          }
          100% {
            background-position: 200% center;
          }
        }

        .animate-fade-up {
          animation: fadeUp 0.7s cubic-bezier(0.23,1,0.32,1) both;
        }

        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-500 { animation-delay: 0.5s; }
        .delay-700 { animation-delay: 0.7s; }

        .shimmer-text {
          background: linear-gradient(
            90deg,
            #0f172a 30%,
            #2563eb 50%,
            #0f172a 70%
          );
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 4s linear infinite;
        }
      `}</style>

      {/* Background decoration */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(37,99,235,0.08) 0%, transparent 70%)",
        }}
      />

      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(37,99,235,0.25), transparent)",
        }}
      />

      <div className="relative w-full mx-auto px-5 sm:px-8 lg:px-40 xl:px-30 2xl:px-60">
        {/* Header */}
        <div className="mb-16 md:mb-20">
          <div className="flex items-center gap-3 mb-5 animate-fade-up">
            <div className="h-px w-10 bg-blue-600" />

            <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-600">
              Our Work
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="text-4xl xl:text-[40px] 2xl:text-[70px] font-black leading-[1.05] max-w-xl animate-fade-up delay-100 text-slate-900">
              Websites that{" "}
              <em className="shimmer-text not-italic">actually</em>
              <br />
              drive growth.
            </h2>

            <p className="max-w-sm text-base leading-relaxed animate-fade-up delay-200 text-slate-600">
              Some real businesses and their real measurable outcomes. From
              Pune's factory floors to India's farmlands — we build digital
              products that help businesses grow.
            </p>
          </div>

          <div className="mt-10 h-px animate-fade-up delay-300 bg-slate-200" />
        </div>

        {/* Stats */}
        <div className="flex flex-wrap items-center gap-x-10 gap-y-4 mb-14 animate-fade-up delay-300">
          {[
            { value: "30+", label: "Clients Served" },
            { value: "100%", label: "On-time Delivery" },
            { value: "₹0", label: "Wasted Ad Spend" },
          ].map((item) => (
            <div key={item.label} className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-blue-600">
                {item.value}
              </span>

              <span className="text-sm text-slate-600">{item.label}</span>
            </div>
          ))}
        </div>

        {/* Project cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-up delay-500">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-6 rounded-2xl p-7 md:p-9 animate-fade-up delay-700 bg-white border border-slate-200 shadow-sm">
          <div>
            <p className="text-xl font-bold mb-1 text-slate-900">
              Ready to scale your business?
            </p>

            <p className="text-sm text-slate-600">
              Let's build something that puts your business on the map.
            </p>
          </div>

          <a
            href="#contact"
            className="shrink-0 flex items-center gap-2 px-7 py-3.5 rounded-md font-semibold text-sm transition-all duration-300 bg-blue-600 hover:bg-blue-700 text-white shadow-md"
          >
            Start a Project
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M3 8h10M9 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
