import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { flagshipProjects, compactProjects } from "@/content/projects";
import { GithubIcon } from "@/components/ui/brand-icons";
import { TodoMarker } from "@/components/ui/todo-marker";

export function SelectedWork() {
  return (
    <section
      id="work"
      aria-label="Selected case studies and implementations"
      className="max-w-[1120px] mx-auto px-6 section-padding"
    >
      {/* Section Header */}
      <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b hairline-b pb-6">
        <div>
          <span className="font-mono text-xs text-text-muted">
            01 / Selected work
          </span>
          <h2 className="font-h2 text-text mt-2">
            Systems shipped and measured in production.
          </h2>
        </div>
        <p className="font-mono text-xs text-text-faint shrink-0">
          {String(flagshipProjects.length).padStart(2, "0")} Case Studies ·
          Select a card for architecture &amp; evals
        </p>
      </div>

      {/* Flagship Project Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
        {flagshipProjects.map((project, idx) => {
          const isFeatured = idx === 0;
          const visibleStack = project.stack.slice(0, isFeatured ? 5 : 4);
          const remainingStack = project.stack.length - visibleStack.length;

          return (
            <article
              key={project.slug}
              className={`project-card ${
                isFeatured ? "project-card--featured md:col-span-2" : ""
              }`}
            >
              <div className="project-card__layout">
                {/* Card Media: Bespoke UI-Driven 16:9 Cover */}
                <div className="project-card__media relative aspect-[16/9] w-full overflow-hidden bg-surface-2 border-b hairline-b">
                  <Image
                    src={project.coverImage}
                    alt={project.coverAlt}
                    fill
                    loading="lazy"
                    sizes={
                      isFeatured
                        ? "(max-width: 768px) 100vw, (max-width: 1120px) 60vw, 620px"
                        : "(max-width: 768px) 100vw, (max-width: 1120px) 50vw, 540px"
                    }
                    className="project-card__cover object-cover"
                  />

                  {/* Subtle inner edge hairline so bright studio covers sit cleanly in both themes */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/5 dark:ring-white/10"
                  />

                  {/* Top Overlay Bar: Dossier Index & Hero Benchmark Pill */}
                  <div className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between gap-2 font-mono text-[11px]">
                    <span className="inline-flex items-center gap-1.5 rounded border border-white/15 bg-[#0F172A]/90 px-2.5 py-1 text-[#F8FAFC] shadow-sm backdrop-blur-md">
                      <span className="text-[#91B4FF] font-semibold">
                        {project.index}
                      </span>
                      <span className="text-white/35" aria-hidden="true">
                        /
                      </span>
                      <span className="text-white/90">{project.year}</span>
                    </span>

                    <span className="inline-flex items-center gap-1.5 rounded border border-[#91B4FF]/35 bg-[#0F172A]/90 px-2.5 py-1 text-[#F8FAFC] shadow-sm backdrop-blur-md">
                      <span className="font-semibold text-[#91B4FF] tabular-nums">
                        {project.heroMetric.value}
                      </span>
                      <span className="hidden sm:inline text-white/85 whitespace-nowrap">
                        {project.heroMetric.label.replace(/\s*\([^)]*\)$/, "")}
                      </span>
                    </span>
                  </div>

                  {/* Bottom Overlay Tag on Featured Card */}
                  {isFeatured && (
                    <div className="pointer-events-none absolute bottom-3 left-3">
                      <span className="inline-flex items-center gap-1.5 rounded border border-[#1A56DB]/50 bg-[#1A56DB]/95 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white shadow-md">
                        Featured Case Study
                      </span>
                    </div>
                  )}
                </div>

                {/* Card Body & Footer */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    {/* Category Coordinate */}
                    <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent dark:text-cyan mb-2">
                      {project.category}
                    </div>

                    {/* Primary Stretched Heading Link */}
                    <h3
                      className={`font-display font-bold text-text leading-snug tracking-tight transition-colors duration-150 ${
                        isFeatured ? "text-2xl sm:text-[26px]" : "text-xl"
                      }`}
                    >
                      <Link
                        href={`/work/${project.slug}`}
                        className="card-link hover:text-accent transition-colors duration-150"
                      >
                        {project.title}
                      </Link>
                    </h3>

                    {/* Headline / Outcome Copy */}
                    {isFeatured && (
                      <p className="mt-2.5 text-sm text-text leading-relaxed">
                        {project.headline}
                      </p>
                    )}

                    <p className="mt-2 text-sm text-text-muted leading-relaxed">
                      {project.outcome}
                    </p>

                    {/* Tech Stack Pills */}
                    <div className="mt-4 flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
                      {visibleStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border hairline-border bg-bg px-2 py-0.5 text-text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                      {remainingStack > 0 && (
                        <span className="rounded border hairline-border bg-surface-2 px-2 py-0.5 text-text-faint">
                          +{remainingStack}
                        </span>
                      )}
                    </div>

                    {project.markers.length > 0 && (
                      <div className="relative z-10 mt-3">
                        <TodoMarker label={project.markers[0]} />
                      </div>
                    )}
                  </div>

                  {/* Card Footer: External Quick Links & Case Study Cue */}
                  <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t hairline-t pt-4 font-mono text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded border border-accent/40 bg-accent-subtle px-2.5 py-1 text-[11px] font-medium text-accent hover:border-accent transition-colors duration-150"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded border hairline-border bg-bg px-2.5 py-1 text-[11px] text-text-muted hover:border-text-muted hover:text-text transition-colors duration-150"
                        >
                          <GithubIcon className="h-3 w-3" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>

                    <span
                      aria-hidden="true"
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-text-muted"
                    >
                      <span>Case study</span>
                      <ArrowUpRight className="project-card__arrow h-3.5 w-3.5 text-text-faint" />
                    </span>
                  </footer>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Compact Engineering Index Cards */}
      <div className="mt-20">
        <div className="mb-6 flex items-baseline justify-between border-b hairline-b pb-3">
          <span className="font-mono text-xs text-text-muted">
            More / Additional implementations
          </span>
          <span className="font-mono text-xs text-text-faint">
            Engineering Index
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {compactProjects.map((item) => (
            <article
              key={item.name}
              className="flex flex-col justify-between rounded border hairline-border bg-surface p-5 transition-colors duration-150 hover:border-border-hover hover:bg-surface-2/60"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display font-semibold text-base text-text">
                    {item.name}
                  </h3>
                  {(item.permissionMarker || item.linkMarker) && (
                    <div className="shrink-0">
                      <TodoMarker
                        label={
                          item.permissionMarker || item.linkMarker || "Pending"
                        }
                      />
                    </div>
                  )}
                </div>
                <p className="mt-2 text-xs text-text-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t hairline-t font-mono text-[11px] text-text-faint">
                {item.tech}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
