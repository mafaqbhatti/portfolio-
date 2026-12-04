import Link from "next/link";
import { ArrowDown, Download, Mail } from "lucide-react";
import { identity } from "@/content/profile";
import { HeroGraph } from "@/components/ui/hero-graph";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { ProofStrip } from "@/components/ui/proof-strip";
import { SelectedWork } from "@/components/work/selected-work";
import { ExperienceSection } from "@/components/experience/experience-section";
import { AboutSection } from "@/components/about/about-section";
import { StackSection } from "@/components/stack/stack-section";
import { ContactSection } from "@/components/contact/contact-section";

export default function Home() {
  return (
    <div className="w-full">
      {/* 1. HERO SECTION (12-Column Swiss Grid) */}
      <section
        aria-label="Introduction and positioning"
        className="max-w-[1120px] mx-auto px-6 pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column (Desktop 6 cols) */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <div className="mb-6 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] uppercase tracking-[0.16em] text-accent dark:text-cyan sm:text-[11px]">
              <span>{identity.role}</span>
              <span aria-hidden="true" className="text-text-faint">
                ·
              </span>
              <span>GenAI &amp; ML</span>
              <span aria-hidden="true" className="text-text-faint">
                ·
              </span>
              <span>ElevenSoftwares</span>
            </div>

            <h1 className="font-hero text-text text-balance">
              {identity.displayName}
            </h1>

            <p className="mt-6 max-w-[48ch] text-[15px] leading-relaxed text-text-muted sm:text-base">
              I build production LLM systems — GraphRAG retrieval, multi-agent
              architectures, and the evaluation harnesses that keep them honest
              once real users depend on them.
            </p>

            <p className="mt-5 font-mono text-sm text-accent dark:text-cyan">
              maximize P(useful | production)
            </p>

            {/* Structured CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs">
              <Link
                href="#work"
                className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap px-5 py-3 rounded font-medium bg-accent text-accent-ink hover:opacity-95 transition-opacity duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-accent"
              >
                <span>See the work</span>
                <ArrowDown className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-y-0.5" />
              </Link>

              <Link
                href="/resume"
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap px-4 py-3 rounded border hairline-border bg-surface text-text hover:border-text-muted hover:bg-surface-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Download className="w-3.5 h-3.5 text-text-muted" />
                <span>Résumé</span>
              </Link>

              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={identity.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  title="GitHub"
                  className="inline-flex h-10 w-10 items-center justify-center rounded border hairline-border bg-surface text-text-muted hover:border-text-muted hover:text-text transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <GithubIcon className="h-4 w-4" />
                </a>

                <a
                  href={identity.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  title="LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded border hairline-border bg-surface text-text-muted hover:border-text-muted hover:text-text transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <LinkedinIcon className="h-4 w-4" />
                </a>

                <a
                  href={`mailto:${identity.email}`}
                  aria-label="Send an email"
                  title="Email"
                  className="inline-flex h-10 w-10 items-center justify-center rounded border hairline-border bg-surface text-text-muted hover:border-text-muted hover:text-text transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column (Desktop 6 cols): Animated network graph */}
          <div className="lg:col-span-6 flex w-full min-w-0 justify-center lg:justify-end">
            <HeroGraph />
          </div>
        </div>
      </section>

      {/* 2. PROOF STRIP */}
      <ProofStrip />

      {/* 3. SELECTED WORK & COMPACT TABLE */}
      <SelectedWork />

      {/* 4. EXPERIENCE */}
      <ExperienceSection />

      {/* 5. ABOUT & EDUCATION */}
      <AboutSection />

      {/* 6. STACK & USAGE LINKAGE */}
      <StackSection />

      {/* 7. CONTACT & OBFUSCATED EMAIL */}
      <ContactSection />
    </div>
  );
}
