import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { proofMetrics } from "@/content/profile";
import { TodoMarker } from "@/components/ui/todo-marker";

export function ProofStrip() {
  return (
    <section
      aria-label="Verified system metrics"
      className="w-full border-y hairline-b hairline-t bg-surface"
    >
      <div className="max-w-[1120px] mx-auto px-6 py-10 sm:py-12">
        {/* Section Coordinate Bar */}
        <div className="mb-6 flex items-baseline justify-between border-b hairline-b pb-3 font-mono text-xs">
          <span className="text-text-muted">00 / Verified Benchmarks</span>
          <span className="hidden sm:inline text-[11px] text-text-faint">
            Measured across eval suites &amp; production deployments
          </span>
        </div>

        {/* Aligned Metric Slabs (Subgrid rows on >=640px prevent ragged footer CTAs) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {proofMetrics.map((metric) => (
            <article
              key={metric.id}
              className={`proof-slab gap-y-3 rounded border p-5 transition-colors duration-150 ${
                metric.featured
                  ? "bg-surface-2 border-accent hover:border-border-hover"
                  : "bg-bg hairline-border hover:border-border-hover hover:bg-surface-2"
              }`}
            >
              {/* Track 1: Source System & Measurement Tag */}
              <div className="flex items-center justify-between gap-2 pb-2.5 border-b hairline-b font-mono text-[10px]">
                <span className="text-text-muted font-medium uppercase tracking-wider truncate">
                  {metric.source ?? "System"}
                </span>
                {metric.badge && (
                  <span
                    className={`shrink-0 px-1.5 py-0.5 rounded border text-[10px] ${
                      metric.featured
                        ? "border-accent text-text bg-accent-subtle font-semibold"
                        : "border-border text-text-muted bg-surface"
                    }`}
                  >
                    {metric.badge}
                  </span>
                )}
              </div>

              {/* Track 2: Tabular Metric Value & Headline Label */}
              <div>
                <div className="flex items-baseline gap-2 mb-1.5">
                  <span className="font-mono text-3xl sm:text-4xl font-bold text-text tracking-tight tabular-nums">
                    {metric.value}
                  </span>
                  {metric.unit && (
                    <span className="font-mono text-[11px] text-text-muted">
                      {metric.unit}
                    </span>
                  )}
                </div>

                <h3 className="font-sans text-xs text-text font-semibold leading-snug">
                  {metric.label}
                </h3>
              </div>

              {/* Track 3: Grounded Explanation */}
              <p className="text-xs text-text-muted leading-relaxed">
                {metric.description}
              </p>

              {/* Track 4: Aligned Methodology Link */}
              <div className="pt-3 border-t hairline-t">
                {metric.permissionMarker ? (
                  <TodoMarker label={metric.permissionMarker} />
                ) : (
                  <Link
                    href={metric.methodLink}
                    aria-label={`How ${metric.label} was measured`}
                    className="inline-flex items-center justify-between w-full font-mono text-[11px] text-text-muted hover:text-accent transition-colors duration-150 group focus-visible:rounded"
                  >
                    <span>How measured</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-text-faint group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150" />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
