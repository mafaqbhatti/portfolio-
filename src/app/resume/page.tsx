import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, FileText } from "lucide-react";
import { identity } from "@/content/profile";
import { resume } from "@/content/resume";

export const metadata: Metadata = {
  title: "Resume",
  description: resume.summary,
  alternates: {
    canonical: "/resume",
  },
};

export default function ResumePage() {
  const phoneHref = `tel:${resume.phone.replace(/[^0-9+]/g, "")}`;

  return (
    <div className="max-w-[840px] mx-auto px-6 py-12 sm:py-16">
      {/* Top Action Bar (Hidden on print) */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-6 border-b hairline-b print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted hover:text-text transition-colors duration-150 focus-visible:rounded"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to home</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <a
            href={identity.resumePdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded border hairline-border bg-surface text-text hover:border-text-muted hover:bg-surface-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <FileText className="w-3.5 h-3.5 text-text-muted" />
            <span>View PDF</span>
          </a>

          <a
            href={identity.resumePdfUrl}
            download="Afaq_Bhatti_Resume.pdf"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded font-medium bg-accent text-accent-ink hover:opacity-90 transition-opacity duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </a>
        </div>
      </div>

      {/* Resume Document Sheet */}
      <article className="border hairline-border rounded bg-surface p-8 sm:p-12 print:border-none print:p-0 print:bg-transparent space-y-10">
        {/* Document Header */}
        <header className="border-b hairline-b pb-8">
          <h1 className="font-display text-3xl sm:text-4xl text-text font-bold tracking-tight">
            {resume.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-text-muted">
            <span>{resume.location}</span>
            <span aria-hidden="true" className="text-text-faint">
              |
            </span>
            <a
              href={phoneHref}
              className="hover:text-text underline underline-offset-2"
            >
              {resume.phone}
            </a>
            <span aria-hidden="true" className="text-text-faint">
              |
            </span>
            <a
              href={`mailto:${resume.email}`}
              className="hover:text-text underline underline-offset-2"
            >
              {resume.email}
            </a>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-text-muted">
            <a
              href={resume.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-text underline underline-offset-2"
            >
              Portfolio
            </a>
            <span aria-hidden="true" className="text-text-faint">
              |
            </span>
            <a
              href={resume.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-text underline underline-offset-2"
            >
              LinkedIn
            </a>
            <span aria-hidden="true" className="text-text-faint">
              |
            </span>
            <a
              href={resume.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-text underline underline-offset-2"
            >
              GitHub
            </a>
          </div>
        </header>

        {/* Summary Section */}
        <section aria-labelledby="resume-summary">
          <h2
            id="resume-summary"
            className="font-mono text-xs text-text font-semibold pb-2 border-b hairline-b mb-4"
          >
            Summary
          </h2>

          <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
            {resume.summary}
          </p>
        </section>

        {/* Work Experience Section */}
        <section aria-labelledby="resume-experience">
          <h2
            id="resume-experience"
            className="font-mono text-xs text-text font-semibold pb-2 border-b hairline-b mb-6"
          >
            Work Experience
          </h2>

          <div className="space-y-8">
            {resume.experience.map((exp) => (
              <div key={`${exp.role}-${exp.company}`} className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 font-mono text-xs">
                  <span className="text-text font-semibold text-sm">
                    {exp.role}
                  </span>
                  <span className="text-text-muted">{exp.period}</span>
                </div>

                <div className="font-mono text-xs text-text-muted">
                  {exp.company} | {exp.location}
                </div>

                <ul className="space-y-2 text-xs sm:text-sm text-text-muted leading-relaxed list-outside pl-4">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet} className="list-disc">
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section aria-labelledby="resume-projects">
          <h2
            id="resume-projects"
            className="font-mono text-xs text-text font-semibold pb-2 border-b hairline-b mb-6"
          >
            Projects
          </h2>

          <div className="space-y-6">
            {resume.projects.map((project) => (
              <div key={project.slug} className="space-y-1.5">
                <Link
                  href={`/work/${project.slug}`}
                  className="text-text font-semibold text-sm hover:text-accent underline underline-offset-2"
                >
                  {project.title}
                </Link>

                <div className="font-mono text-[11px] text-text-faint">
                  {project.stack.join(", ")}
                </div>

                <ul className="space-y-2 text-xs sm:text-sm text-text-muted leading-relaxed list-outside pl-4">
                  {project.bullets.map((bullet) => (
                    <li key={bullet} className="list-disc">
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education Section */}
        <section aria-labelledby="resume-education">
          <h2
            id="resume-education"
            className="font-mono text-xs text-text font-semibold pb-2 border-b hairline-b mb-4"
          >
            Education
          </h2>

          <div className="space-y-2">
            <div className="text-text font-semibold text-sm">
              {resume.education.institution}
            </div>

            <div className="text-xs sm:text-sm text-text">
              {resume.education.degree} | {resume.education.location}
            </div>

            <div className="font-mono text-xs text-text-muted">
              CGPA: {resume.education.cgpa}
            </div>
          </div>
        </section>

        {/* Technical Skills Section */}
        <section aria-labelledby="resume-skills">
          <h2
            id="resume-skills"
            className="font-mono text-xs text-text font-semibold pb-2 border-b hairline-b mb-4"
          >
            Technical Skills
          </h2>

          <div className="space-y-3 font-mono text-xs">
            {resume.technicalSkills.map((group) => (
              <div
                key={group.category}
                className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-2"
              >
                <span className="sm:col-span-4 text-text-muted font-medium">
                  {group.category}:
                </span>
                <span className="sm:col-span-8 text-text">{group.items}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Publications & Achievements Section */}
        <section aria-labelledby="resume-publications-achievements">
          <h2
            id="resume-publications-achievements"
            className="font-mono text-xs text-text font-semibold pb-2 border-b hairline-b mb-4"
          >
            Publications &amp; Achievements
          </h2>

          <ul className="space-y-3 text-xs sm:text-sm text-text-muted leading-relaxed list-outside pl-4">
            {resume.publicationsAndAchievements.map((item) => (
              <li key={item.title} className="list-disc">
                {item.href ? (
                  <>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-text font-semibold hover:text-accent underline underline-offset-2"
                    >
                      {item.title}
                    </a>
                    <div className="mt-0.5 text-text-muted">{item.details}</div>
                  </>
                ) : (
                  <>
                    <span className="text-text font-semibold">
                      {item.title}:
                    </span>{" "}
                    {item.details}
                  </>
                )}
              </li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
