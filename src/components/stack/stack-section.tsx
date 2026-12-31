"use client";

import Image from "next/image";
import { useState } from "react";
import { stackCategories } from "@/content/profile";

const darkMarks = new Set([
  "amazonwebservices",
  "apachekafka",
  "bentoml",
  "express",
  "flask",
  "latex",
  "modelcontextprotocol",
  "prefect",
  "vercel",
  "scikitlearn",
  "nextdotjs",
  "prisma",
]);

export function StackSection() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="scroll-mt-24 sm:scroll-mt-16 max-w-[1120px] mx-auto px-6 section-padding border-t hairline-t"
    >
      <div className="mb-12">
        <span className="font-mono text-xs text-text-muted">04 / Stack</span>
        <h2 id="stack-heading" className="font-h2 text-text mt-2">
          Technical stack
        </h2>
        <p className="text-text-muted text-sm sm:text-base mt-2">
          Select a logo to see where I used it.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stackCategories.map(({ category, skills }) => (
          <div
            key={category}
            className="border hairline-border rounded bg-surface p-5"
          >
            <h3 className="font-mono text-xs text-text pb-3 border-b hairline-b font-semibold">
              {category}
            </h3>
            <ul className="mt-4 grid grid-cols-4 gap-2">
              {skills.map(({ logo, name, usedIn }, index) => {
                return (
                  <li key={logo} className="relative">
                    <button
                      type="button"
                      aria-label={name}
                      aria-describedby={"usage-" + logo}
                      onMouseEnter={() => setActive(logo)}
                      onMouseLeave={() => setActive(null)}
                      onFocus={() => setActive(logo)}
                      onBlur={() => setActive(null)}
                      onClick={(e) => {
                        e.currentTarget.focus();
                        setActive(logo);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Escape") setActive(null);
                      }}
                      className="grid place-items-center w-full h-14 rounded hover:bg-accent-subtle focus-visible:bg-accent-subtle transition-colors"
                    >
                      <span
                        className={`grid place-items-center w-11 h-11 rounded-md ${darkMarks.has(logo) ? "dark:bg-[#F8FAFC]" : logo === "ruff" ? "bg-[#0F172A]" : ""}`}
                      >
                        <Image
                          src={`/stack/${logo}.svg`}
                          alt=""
                          width={32}
                          height={32}
                          className="h-8 w-8 object-contain"
                          unoptimized
                        />
                      </span>
                    </button>
                    <span
                      role="tooltip"
                      id={"usage-" + logo}
                      hidden={active !== logo}
                      className={`absolute bottom-full z-20 w-44 rounded border border-border bg-bg p-3 text-xs text-text-muted shadow-lg pointer-events-none ${index % 4 === 0 ? "left-0" : index % 4 === 3 ? "right-0" : "left-1/2 -translate-x-1/2"}`}
                    >
                      <strong className="block text-text mb-1">{name}</strong>
                      {usedIn}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
