import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { proofMetrics } from "@/content/profile";

export function ProofStrip() {
  return (
    <section
      aria-labelledby="results-title"
      className="w-full border-y hairline-b hairline-t bg-surface"
    >
      <div className="max-w-[1120px] mx-auto px-6 py-8 sm:py-10">
        <div className="mb-4 flex items-baseline justify-between border-b hairline-b pb-3 font-mono text-xs">
          <h2 id="results-title" className="text-text-muted">
            00 / Project benchmarks &amp; work results
          </h2>
          <span className="hidden sm:inline text-[11px] text-text-faint">
            Select a result to view its source
          </span>
        </div>
        <div className="grid grid-cols-1 min-[375px]:grid-cols-2 lg:grid-cols-4 gap-3">
          {proofMetrics.map((metric) => (
            <Link
              key={metric.label}
              href={metric.methodLink}
              className="group rounded border border-border bg-bg p-3 sm:p-4 transition-colors hover:border-accent hover:bg-surface-2 focus-visible:border-accent"
            >
              <div className="flex items-center justify-between gap-1 font-mono text-[10px] uppercase tracking-wide text-text-muted">
                {metric.source}
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0 group-hover:text-cyan"
                />
              </div>
              <div className="mt-2 font-mono text-2xl sm:text-3xl font-bold tracking-tight tabular-nums text-cyan">
                {metric.value}
              </div>
              <h3 className="mt-1 text-xs font-semibold text-text leading-snug">
                {metric.label}
              </h3>
              <p className="mt-1 text-xs leading-snug text-text-muted">
                {metric.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
