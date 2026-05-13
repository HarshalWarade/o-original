import { useState } from "react";

export interface Project {
  id: number;
  tag: string;
  title: string;
  client: string;
  location: string;
  description: string;
  impact: string;
  stats: { label: string; value: string }[];
  accent: string;
  accentText: string;
  icon: string;
  gradient: string;
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="group relative flex flex-col rounded-2xl overflow-hidden cursor-default transition-all duration-500 hover:-translate-y-2"
      style={{
        background: "#ffffff",
        border: "1px solid #e2e8f0",
        boxShadow: hovered
          ? `0 24px 60px -12px rgba(15,23,42,0.15), 0 0 0 1px ${project.accent}40`
          : "0 8px 24px -8px rgba(15,23,42,0.08)",
        transition: "all 0.45s cubic-bezier(0.23, 1, 0.32, 1)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Top gradient strip */}
      <div className="h-1 w-full" style={{ background: project.gradient }} />

      {/* Card content */}
      <div className="flex flex-col flex-1 p-7 md:p-8">
        {/* Tag */}
        <div className="flex items-start justify-between mb-6">
          <span
            className="text-xs xl:text-[8px] 2xl:text-[13px] font-semibold tracking-widest uppercase px-3 py-1.5 rounded-full"
            style={{
              background: `${project.accent}15`,
              color: project.accent,
              border: `1px solid ${project.accent}30`,
            }}
          >
            {project.tag}
          </span>
        </div>

        {/* Title */}
        <div className="mb-4">
          <span className="text-xs xl:text-[8px] 2xl:text-[13px] font-bold tracking-widest mb-2 block text-slate-400">
            {String(index + 1).padStart(2, "0")} / CLIENT PROJECT
          </span>

          <h3 className="text-2xl xl:text-xl 2xl:text-3xl font-bold leading-tight mb-1 text-slate-900">
            {project.title}
          </h3>

          <p
            className="text-sm xl:text-[10px] 2xl:text-sm font-medium"
            style={{
              color: project.accent,
            }}
          >
            {project.client} · {project.location}
          </p>
        </div>

        {/* Description */}
        <p className="text-sm xl:text-[10px] 2xl:text-sm leading-relaxed mb-6 flex-1 text-slate-600 text-justify">
          {project.description}
        </p>

        {/* Impact */}
        <div
          className="rounded-xl p-4 mb-6"
          style={{
            background: `${project.accent}10`,
            border: `1px solid ${project.accent}25`,
          }}
        >
          <p
            className="text-xs font-bold uppercase tracking-widest mb-1"
            style={{ color: project.accent }}
          >
            ✦ Result
          </p>

          <p className="text-sm xl:text-[10px] 2xl:text-sm leading-relaxed text-slate-700 text-justify">
            {project.impact}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          {project.stats.map((stat, i) => (
            <div
              key={i}
              className="flex flex-col items-center text-center rounded-xl py-3 px-2"
              style={{
                background: "#f8fafc",
                border: "1px solid #e2e8f0",
              }}
            >
              <span
                className="text-xl font-black leading-none mb-1"
                style={{ color: project.accent }}
              >
                {stat.value}
              </span>

              <span className="text-[10px] font-medium leading-tight text-slate-500">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
