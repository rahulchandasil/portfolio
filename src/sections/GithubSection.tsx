import {
  ArrowUpRight,
  GitBranch,
  FolderGit2,
  MapPin,
  CalendarDays,
  Users,
} from "lucide-react";
import { SiGithub } from "react-icons/si";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FadeIn } from "@/components/common/FadeIn";
import { TiltCard3D } from "@/components/common/TiltCard3D";
import { SITE } from "@/data/site";

const GITHUB_STATS = [
  { label: "Public Repositories", value: "25" },
  { label: "Live Sites Shipped", value: "25+" },
  { label: "API Endpoints Built", value: "35+" },
  { label: "AI Assistant Tools", value: "22" },
];

const LANGUAGE_BREAKDOWN = [
  { name: "JavaScript", count: 20, pct: 87, color: "#d4af6a" },
  { name: "TypeScript", count: 2, pct: 9, color: "#e6c98e" },
  { name: "HTML", count: 1, pct: 4, color: "#98989f" },
];

const FEATURED_REPOS = [
  {
    name: "NextCart-Ai",
    description:
      "Full Stack MERN E-Commerce Platform with Authentication, Razorpay Payments, Wishlist & AI Assistant.",
    language: "JavaScript",
    url: "https://github.com/rahulchandasil/NextCart-Ai",
  },
  {
    name: "mindAi-backend",
    description:
      "Modular Node.js backend service powering MindAI features and REST API workflows.",
    language: "JavaScript",
    url: "https://github.com/rahulchandasil/mindAi-backend",
  },
  {
    name: "laptop_printer_store-backend",
    description:
      "E-commerce REST API backend for managing laptop & printer catalog, orders, and users.",
    language: "JavaScript",
    url: "https://github.com/rahulchandasil/laptop_printer_store-backend",
  },
  {
    name: "food_reel_app",
    description:
      "Food ordering web app where users explore items and partners manage menus & updates.",
    language: "JavaScript",
    url: "https://github.com/rahulchandasil/food_reel_app",
  },
  {
    name: "kanban-board",
    description:
      "Real-time Kanban task management workspace built with Next.js and Supabase.",
    language: "JavaScript",
    url: "https://github.com/rahulchandasil/kanban-board",
  },
  {
    name: "mahabir-home-health-care-service",
    description:
      "Production healthcare & home-care business website designed, deployed & SEO-optimized.",
    language: "TypeScript",
    url: "https://github.com/rahulchandasil/mahabir-home-health-care-service",
  },
];

export function GithubSection() {
  return (
    <section id="github" className="relative py-24 sm:py-32">
      <div className="section-container">
        <SectionHeading eyebrow="09. github" title="GitHub Overview" />

        {/* Live Profile Banner */}
        <FadeIn delay={0.05} className="mt-12">
          <TiltCard3D maxTilt={4} className="rounded-3xl">
            <div className="glass-card flex flex-col items-start justify-between gap-6 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-7">
              <div className="flex items-center gap-4">
                <img
                  src={SITE.profileImage}
                  alt={SITE.name}
                  className="h-16 w-16 rounded-2xl border border-[#d4af6a]/35 object-cover object-top"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-lg font-semibold text-[#f5f5f7]">
                      {SITE.name}
                    </h3>
                    <span className="rounded-full border border-[#d4af6a]/25 bg-[#d4af6a]/10 px-2.5 py-0.5 font-mono text-[0.65rem] text-[#e6c98e]">
                      @rahulchandasil
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#98989f] sm:text-sm">
                    Backend Developer | MERN Stack Developer &bull; Node.js &middot; Express.js &middot; React &middot; MongoDB
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-4 font-mono text-[0.66rem] text-[#7a7a82]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={12} className="text-[#d4af6a]" />
                      Kolkata, India
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <CalendarDays size={12} className="text-[#d4af6a]" />
                      Joined Jan 2025
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Users size={12} className="text-[#d4af6a]" />
                      2 followers &middot; 2 following
                    </span>
                  </div>
                </div>
              </div>

              <a
                href={SITE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#e6c98e] via-[#d4af6a] to-[#c69d52] px-5 py-2.5 text-xs font-semibold text-[#060607] shadow-[0_12px_28px_-10px_rgba(212,175,106,0.5)] transition-all hover:brightness-110"
              >
                <SiGithub size={15} aria-hidden="true" />
                View GitHub
                <ArrowUpRight size={14} />
              </a>
            </div>
          </TiltCard3D>
        </FadeIn>

        {/* Stats + Activity + Languages */}
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <FadeIn delay={0.08}>
            <TiltCard3D maxTilt={6} className="rounded-3xl">
              <div className="glass-card h-full rounded-3xl p-6">
                <h3 className="eyebrow mb-4">github stats</h3>
                <div className="grid grid-cols-2 gap-3">
                  {GITHUB_STATS.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4"
                    >
                      <div className="font-display text-2xl font-semibold text-gradient">
                        {stat.value}
                      </div>
                      <div className="mt-1 text-[0.7rem] text-[#98989f]">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TiltCard3D>
          </FadeIn>

          <FadeIn delay={0.12}>
            <TiltCard3D maxTilt={6} className="rounded-3xl">
              <div className="glass-card h-full rounded-3xl p-6">
                <h3 className="eyebrow mb-4">top languages</h3>
                {/* Stacked champagne/silver proportion bar */}
                <div className="flex h-3 w-full overflow-hidden rounded-full bg-white/[0.06]">
                  {LANGUAGE_BREAKDOWN.map((lang) => (
                    <div
                      key={lang.name}
                      style={{ width: `${lang.pct}%`, backgroundColor: lang.color }}
                      title={`${lang.name}: ${lang.pct}%`}
                    />
                  ))}
                </div>
                <ul className="mt-5 space-y-3">
                  {LANGUAGE_BREAKDOWN.map((lang) => (
                    <li
                      key={lang.name}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="flex items-center gap-2.5 text-[#f5f5f7]">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: lang.color }}
                        />
                        {lang.name}
                      </span>
                      <span className="font-mono text-xs text-[#98989f]">
                        {lang.count} repos ({lang.pct}%)
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </TiltCard3D>
          </FadeIn>

          <FadeIn delay={0.16}>
            <TiltCard3D maxTilt={6} className="rounded-3xl">
              <div className="glass-card h-full rounded-3xl p-6">
                <h3 className="eyebrow mb-4">contribution activity</h3>
                <div
                  className="grid grid-cols-7 gap-2"
                  style={{ transform: "perspective(600px) rotateX(12deg)" }}
                >
                  {Array.from({ length: 28 }).map((_, index) => {
                    const intensity = (index * 7 + 3) % 5;
                    const bgClass = [
                      "bg-white/[0.035]",
                      "bg-[#d4af6a]/20",
                      "bg-[#d4af6a]/40",
                      "bg-[#d4af6a]/65",
                      "bg-[#e6c98e]/85",
                    ][intensity];
                    return (
                      <span
                        key={index}
                        className={`h-7 w-full rounded-md ${bgClass} border border-white/5 transition-transform duration-200 hover:-translate-y-1.5 hover:scale-110`}
                      />
                    );
                  })}
                </div>
              </div>
            </TiltCard3D>
          </FadeIn>
        </div>

        {/* Real Active Repositories Grid */}
        <FadeIn delay={0.2} className="mt-6">
          <div className="glass-card rounded-3xl p-6 sm:p-7">
            <h3 className="eyebrow mb-5">active repositories</h3>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {FEATURED_REPOS.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#d4af6a]/40 hover:bg-[#d4af6a]/[0.04]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex min-w-0 items-center gap-2 text-sm font-semibold text-[#f5f5f7] group-hover:text-[#f7e7c4]">
                      <FolderGit2
                        size={15}
                        className="shrink-0 text-[#d4af6a]"
                        aria-hidden="true"
                      />
                      <span className="truncate">{repo.name}</span>
                    </span>
                    <ArrowUpRight
                      size={15}
                      className="shrink-0 text-[#7a7a82] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#e6c98e]"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2.5 flex-1 text-xs leading-relaxed text-[#98989f]">
                    {repo.description}
                  </p>
                  <div className="mt-4 flex items-center gap-3 font-mono text-[0.66rem] text-[#7a7a82]">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#d4af6a]" />
                      {repo.language}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitBranch size={11} aria-hidden="true" />
                      main
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
