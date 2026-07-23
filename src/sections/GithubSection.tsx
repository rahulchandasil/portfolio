import { ArrowUpRight, GitBranch, Activity, FolderGit2, Medal } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FadeIn } from "@/components/common/FadeIn";
import { SITE } from "@/data/site";

const GITHUB_STATS = [
  { label: "Repositories", value: "20+" },
  { label: "Projects Deployed", value: "3+" },
  { label: "API Endpoints Built", value: "25+" },
  { label: "Contribution Streak", value: "90 Days" },
];

const TOP_LANGUAGES = ["TypeScript", "JavaScript", "CSS", "SQL"];

const PINNED_REPOS = [
  { name: "NexaCart", url: "https://github.com/rahulchandasil/NexaCart" },
  { name: "kanban-board", url: "https://github.com/rahulchandasil/kanban-board" },
  { name: "portfolio", url: "https://github.com/rahulchandasil/portfolio" },
];

export function GithubSection() {
  return (
    <section id="github" className="relative py-24 sm:py-32">
      <div className="section-container">
        <SectionHeading eyebrow="04. github" title="GitHub Overview" />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <FadeIn delay={0.08}>
            <div className="glass-card rounded-2xl p-6">
              <h3 className="eyebrow mb-4">github stats</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {GITHUB_STATS.map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="font-display text-2xl font-semibold text-text">{stat.value}</div>
                    <div className="mt-1 text-xs text-text-muted">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.12}>
            <div className="glass-card rounded-2xl p-6">
              <h3 className="eyebrow mb-4">contribution graph</h3>
              <div className="grid grid-cols-7 gap-2">
                {Array.from({ length: 21 }).map((_, index) => (
                  <div key={index} className="flex flex-col items-center gap-2">
                    <span className="h-10 w-10 rounded-lg bg-white/[0.04]" />
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.16}>
            <div className="glass-card rounded-2xl p-6">
              <h3 className="eyebrow mb-4">top languages</h3>
              <div className="flex flex-wrap gap-2">
                {TOP_LANGUAGES.map((language) => (
                  <span key={language} className="rounded-full border border-border bg-white/[0.03] px-3 py-1 font-mono text-[0.68rem] text-text-muted">
                    {language}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="glass-card rounded-2xl p-6">
              <h3 className="eyebrow mb-4">github streak</h3>
              <div className="flex items-center gap-3 text-text">
                <Activity size={18} className="text-accent" aria-hidden />
                <span className="font-display text-lg">Consistent project activity and iterative delivery</span>
              </div>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.24} className="mt-6">
          <div className="glass-card rounded-2xl p-6">
            <h3 className="eyebrow mb-4">pinned repositories</h3>
            <div className="grid gap-3 md:grid-cols-3">
              {PINNED_REPOS.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-primary/40 hover:bg-primary/5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 text-sm text-text">
                      <FolderGit2 size={16} className="text-accent" aria-hidden />
                      {repo.name}
                    </span>
                    <ArrowUpRight size={15} className="text-text-muted" aria-hidden />
                  </div>
                  <div className="mt-3 flex items-center gap-2 text-xs text-text-muted">
                    <GitBranch size={14} aria-hidden />
                    View repository
                  </div>
                </a>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-2 text-sm text-text-muted">
              <Medal size={16} className="text-accent" aria-hidden />
              GitHub profile: <a href={SITE.githubUrl} className="text-text hover:text-primary">{SITE.githubUrl}</a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
