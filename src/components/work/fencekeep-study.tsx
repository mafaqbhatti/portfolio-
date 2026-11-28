import React from "react";
import {
  CaseStudyLayout,
  Section,
  FactsBar,
  DecisionCard,
} from "./case-study-layout";
import { FencekeepDiagram } from "@/components/diagrams/fencekeep-diagram";
import { getProjectWithNeighbors } from "@/content/projects";
import { ExternalLink } from "lucide-react";

export function FencekeepStudy() {
  const { prevProject, project, nextProject } =
    getProjectWithNeighbors("fencekeep");

  return (
    <CaseStudyLayout
      project={project}
      prevProject={prevProject}
      nextProject={nextProject}
    >
      {/* 1. Summary & Facts Bar */}
      <Section
        id="summary"
        index="01 / Summary"
        title="Executive Summary & Facts"
      >
        <div className="space-y-3 border-l-2 border-accent pl-4 text-text text-base">
          <p>
            <strong>Problem:</strong> Engineering teams retain their source code
            but lose the rationale behind architectural decisions across Slack
            threads, PR reviews, Jira tickets, ADRs, and postmortems. Standard
            vector RAG retrieves isolated text chunks yet fails on relational
            questions—who owns a module, what breaks downstream, or whether an
            old assumption was later contradicted—and risks fabricating
            ungrounded citations.
          </p>
          <p>
            <strong>Result:</strong> Built <strong>Fencekeep</strong>, a
            multi-tenant <strong>FalkorDB</strong> knowledge graph and
            retrieval-first agent that ingests structural engineering history
            deterministically, enforces verbatim quote verification (≥ 90%
            normalized match) on extracted decisions, flags outdated premises
            via two-model drift consensus, and logs an{" "}
            <code>(:Answer)-[:USED]-&gt;(...)</code> audit trail. On 40
            ground-truth engineering questions, Fencekeep scores{" "}
            <strong>34/40 (85.0%) strict</strong> (
            <strong>31/40 / 77.5% judged</strong>) versus{" "}
            <strong>22/40 (55.0%)</strong> for dense vector RAG and{" "}
            <strong>9/40 (22.5%)</strong> for keyword RAG, while deterministic
            zero-AI graph routing alone scores <strong>32/40 (80.0%)</strong> in
            the baseline run and <strong>36/40 (90.0%)</strong> after adding
            chained multi-hop tools.
          </p>
          <p>
            <strong>Role:</strong> Lead AI &amp; Knowledge Graph Engineer;
            designed and implemented the FalkorDB graph schema, deterministic
            GitHub and company-workspace importers, quote-grounded extraction
            and 2-model drift pipeline, 19 Cypher/graph tools, SSE agent loop
            and deterministic router, 16-tool MCP server, OKF v0.1 exporter,
            React 19 UI, and 40-question evaluation suite.
          </p>
        </div>

        <FactsBar
          stack={project.stack}
          timeframe={project.timeframe}
          role={project.role}
          status="Full-Stack System (Docker Compose · AWS EC2 + Vercel)"
          links={[
            {
              label: "GitHub Repository",
              href: "https://github.com/mafaqbhatti/Fencekeep",
            },
            {
              label: "Live Demo (Web UI)",
              href: "https://fencekeep.vercel.app/",
            },
          ]}
        />
      </Section>

      {/* 2. Problem and Constraints */}
      <Section
        id="problem"
        index="02 / Problem"
        title="Problem & Engineering Constraints"
      >
        <p>
          Document retrieval in engineering organizations breaks down when
          questions cross system boundaries, time windows, or contributor
          histories:
        </p>

        <div className="space-y-4 my-4">
          <div className="border hairline-border rounded p-4 bg-surface space-y-2">
            <h4 className="font-mono text-xs uppercase tracking-wider text-text font-semibold">
              1. The Relational Blindspot of Chunk-Based RAG
            </h4>
            <p className="text-sm text-text-muted leading-relaxed">
              Dense vector search performs well when rationale sits inside a
              single paragraph (matching Fencekeep at 14/17 on isolated{" "}
              <code>why</code> questions), but collapses to <strong>0/5</strong>{" "}
              on expertise routing (<code>who</code>), <strong>0/3</strong> on
              dependency blast radius (<code>impact</code>), and{" "}
              <strong>0/2</strong> on timeline queries (<code>history</code>).
              Those answers do not live in one text chunk—they emerge from
              aggregating PR touches, review edges, dependency manifests, and
              timestamps across nodes.
            </p>
          </div>

          <div className="border hairline-border rounded p-4 bg-surface space-y-2">
            <h4 className="font-mono text-xs uppercase tracking-wider text-text font-semibold">
              2. Silent Decision Drift &amp; Citation Hallucination
            </h4>
            <p className="text-sm text-text-muted leading-relaxed">
              Teams rarely update old ADRs when a later incident or benchmark
              invalidates an original assumption, and free-form LLM extractors
              frequently paraphrase or invent source links. Extracting company
              memory requires deterministic structural edges paired with machine
              verification of every quoted claim.
            </p>
          </div>
        </div>

        <div className="border hairline-border rounded p-4 bg-surface text-xs font-mono space-y-2 text-text-muted">
          <div className="text-text font-medium uppercase tracking-wider text-[11px]">
            Audited System Constraints:
          </div>
          <div>
            • <strong>Structure First, AI Second:</strong> Authorship, reviews,
            file touches, cross-tool identities, ADRs/postmortems, and package
            dependencies parse deterministically without AI so graph topology
            cannot be hallucinated.
          </div>
          <div>
            • <strong>Zero Unverified Claims:</strong> Every extracted premise
            must include a verbatim quote verified against the raw source text (
            <code>verify_quote</code>) or be discarded.
          </div>
          <div>
            • <strong>Approval-Gated External Writes:</strong> Proposed GitHub
            issues, routing comments, handoff docs, and OKF wiki PRs persist as{" "}
            <code>pending</code> <code>(:Action)</code> nodes until approved,
            scoped strictly to <code>FENCEKEEP_ACTION_REPOS</code> with{" "}
            <code>@mentions</code> defanged.
          </div>
          <div>
            • <strong>Multi-Tenant Workspace Isolation:</strong> Each workspace
            runs in an isolated FalkorDB graph (<code>fencekeep</code> across 13
            public FalkorDB repos; <code>fencekeep_orbiton</code> for a
            24-person company dataset).
          </div>
        </div>
      </Section>

      {/* 3. Architecture */}
      <Section
        id="architecture"
        index="03 / Architecture"
        title="Knowledge Graph & Agent Architecture"
      >
        <p>
          Fencekeep separates deterministic graph construction from bounded LLM
          judgment across four coordinated layers:
        </p>

        <FencekeepDiagram />

        <div className="space-y-4 text-sm text-text-muted my-6">
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-text font-semibold mb-1">
              1. Deterministic Multi-Source Ingestion &amp; Identity Unification
            </h4>
            <p className="leading-relaxed">
              GitHub ingestion (<code>github/fetch.py</code>,{" "}
              <code>ingest/loader.py</code>) imports PRs, issues, discussions,
              reviews, <code>CODEOWNERS</code>, manifests (
              <code>DEPENDS_ON</code>), and docs while skipping dependency-bot
              churn (<code>dependabot</code>, <code>renovate</code>). Company
              workspaces (<code>importers/workspace.py</code>) ingest Slack
              exports, Jira/Linear CSVs, org charts, and Markdown ADRs/RFCs/
              postmortems, resolving people across GitHub logins, Slack IDs,
              Jira display names, and email into unified <code>Person</code>{" "}
              nodes.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-text font-semibold mb-1">
              2. Graph Schema, Derived Expertise &amp; Native Algorithms
            </h4>
            <p className="leading-relaxed">
              The graph models <code>Person</code>, <code>Team</code>,{" "}
              <code>System</code>, <code>Source</code>, <code>Decision</code>,{" "}
              <code>Premise</code>, <code>Action</code>, and <code>Answer</code>{" "}
              nodes with range and full-text indexes (
              <code>graph/schema.py</code>
              ). <code>derive/expertise.py</code> computes recency-weighted{" "}
              <code>KNOWS_ABOUT</code> edges (weights: <code>decided=4.0</code>,{" "}
              <code>authored=3.0</code>, <code>wrote=3.0</code>,{" "}
              <code>reviewed=1.5</code>, <code>worked=1.5</code>,{" "}
              <code>merged=1.0</code>, <code>commented=0.5</code>,{" "}
              <code>chatted=0.5</code>, <code>discussed=0.75</code>) with a{" "}
              <strong>180-day half-life</strong> and log-dampened PR churn,
              while retaining undecayed <code>lifetime</code> scores for
              departure risk. Bi-directional <code>WORKS_WITH</code> edges power
              FalkorDB&apos;s native <code>algo.betweenness</code> (bridge
              engineers) and <code>algo.labelPropagation</code> (inferred
              teams).
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-text font-semibold mb-1">
              3. Verbatim Quote Grounding, Decision Merging &amp; 2-Model Drift
            </h4>
            <p className="leading-relaxed">
              Extraction candidates are ranked by rationale language signals (
              <code>rationale_signal</code>) and reply depth.{" "}
              <code>extract/grounding.py</code> validates every extracted quote
              after NFKC and markdown normalization (≥ 12 characters, exact
              substring or ≥ 90% contiguous <code>SequenceMatcher</code> match).
              Restated decisions within ±120 days (or ±45 days on the same
              system) merge onto one <code>Decision</code> via{" "}
              <code>DISCUSSED_IN</code> while preserving numeric conflicts as
              distinct decisions. Drift detection (<code>extract/drift.py</code>
              ) scans strictly later non-doc sources, requires a{" "}
              <strong>distinct second model</strong> (enforced via{" "}
              <code>same_model()</code>) to confirm contradiction, and verifies
              the contradicting quote before writing <code>CHALLENGES</code> and
              setting <code>decision.drift = true</code>.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-text font-semibold mb-1">
              4. Retrieval-First Agent, 19 Graph Tools &amp; 4 Workflows
            </h4>
            <p className="leading-relaxed">
              When a user asks a question via <code>POST /api/ask</code> (SSE
              stream), the deterministic router (<code>agent/router.py</code>)
              classifies intent and pre-fetches graph evidence before calling
              the LLM (capped at 5 tool steps across 19 Cypher/graph tools in{" "}
              <code>agent/tools.py</code>, including multi-hop traces{" "}
              <code>departed_decisions</code>, <code>stale_runbooks</code>, and{" "}
              <code>trace_topic</code>). A <code>Ledger</code> numbers citable
              evidence as <code>[n]</code>; <code>clean_citations()</code>{" "}
              strips invalid refs and logs{" "}
              <code>(:Answer)-[:USED]-&gt;(...)</code>. Four built-in workflows
              (<code>workflows.py</code>) power <strong>Change Impact</strong>,{" "}
              <strong>Incident Memory</strong>, <strong>Decision Guard</strong>{" "}
              (zero-AI PR check), and <strong>Handoff Plan</strong>.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-text font-semibold mb-1">
              5. Read-Only MCP Server &amp; Deterministic OKF v0.1 Wiki Export
            </h4>
            <p className="leading-relaxed">
              <code>mcp_server.py</code> exposes 16 read-only graph tools over{" "}
              <code>stdio</code>, <code>sse</code>, or{" "}
              <code>streamable-http</code> for IDE/desktop agents (Claude
              Desktop, Cursor), while <code>okf/export.py</code>{" "}
              deterministically renders systems, decisions, quotes, drift
              warnings, people, and <code>log.md</code> into an Open Knowledge
              Format markdown bundle for approval-gated wiki PRs.
            </p>
          </div>
        </div>
      </Section>

      {/* 4. Key Decisions (Defend) */}
      <Section
        id="decisions"
        index="04 / Key Decisions"
        title="Engineering Decisions & Defenses"
      >
        <DecisionCard
          decision="Storage & Retrieval: FalkorDB Property Graph + Cypher Tools over Flat Vector RAG"
          choice="Isolated FalkorDB graphs with explicit structural edges, full-text indexes, and 19 deterministic graph tools"
          alternatives="Chroma/Pinecone dense chunk RAG, full-text keyword search alone"
          reason="Dense vector RAG only embeds isolated 1,500-character chunks. It cannot count PR touches across a 180-day half-life, traverse transitive DEPENDS_ON*1..4 blast radii, or compute betweenness centrality. Moving structural truth into Cypher yielded 5/5 on expertise routing and 3/3 on impact analysis where dense vector RAG scored 0/5 and 0/3."
        />

        <DecisionCard
          decision="Extraction & Drift Guardrails: Verbatim Quote Verification + Distinct 2-Model Consensus"
          choice="SequenceMatcher >=90% quote check (extract/grounding.py) and cross-model confirmation excluding the initial decider"
          alternatives="Single-pass LLM extraction without substring verification; single-model contradiction classification"
          reason="Unverified LLM summaries silently introduce fabricated rationale or false drift alarms when a PR simply implements a decision. Requiring a verbatim quote in the raw source text and forcing a second distinct model (checked across provider aliases via same_model()) eliminated ungrounded claims and reduced noisy drift edges."
        />

        <DecisionCard
          decision="Agent Reliability: Retrieval-First Prefetch + Zero-AI Deterministic Router"
          choice="Prefetch deterministic router evidence before LLM turn 1, with automatic fallback to templated graph rendering"
          alternatives="Pure autonomous ReAct loop starting from empty context; hard failure when LLM quota runs out"
          reason="LLMs are inconsistent about which tool to open first and frequently fail on false-premise traps. Pre-fetching evidence grounds turn 1 immediately, while the zero-AI router guarantees 0.07s answers (80% baseline / 90% post-eval strict score) even with zero API keys configured or when providers hit daily quota."
        />

        <DecisionCard
          decision="LLM Serving & Reproducibility: Multi-Provider Failover Chain + SHA-256 Disk Cache"
          choice="Ordered provider:model chains (Groq, Cloudflare, NVIDIA Build, Gemini, OpenRouter) with RPM pacing, 15m cooldowns, and content-addressed disk caching"
          alternatives="Single paid LLM provider; uncached ingestion runs"
          reason="Free-tier providers impose strict daily token caps and RPM ceilings. Content-addressed caching of temperature-0 calls makes snapshot rebuilds cost zero quota, RPM pacing prevents 429 bursts on NVIDIA/OpenRouter, and daily-quota circuit breakers keep extraction and Q&A running across fallback providers."
        />
      </Section>

      {/* 5. Evaluation */}
      <Section
        id="evaluation"
        index="05 / Evaluation"
        title="Empirical Evaluation & Benchmark Comparison"
      >
        <p>
          Fencekeep was evaluated on <strong>40 ground-truth questions</strong>{" "}
          (<code>eval/questions.jsonl</code>) written directly from raw source
          data—<strong>25</strong> across 13 public FalkorDB GitHub repositories
          (<code>fencekeep</code>) and <strong>15</strong> across the Orbiton
          multi-tool workspace (<code>fencekeep_orbiton</code>)—so evaluation is
          non-circular.
        </p>
        <p className="text-sm text-text-muted">
          All LLM-enabled systems ran with{" "}
          <code>nvidia:nvidia/nemotron-3.5-super-vl-120b-a12b</code> and were
          scored two ways: <strong>Strict</strong> (automatic check verifying
          expected source UID cited, ≥ 50% expected key terms, expected people
          handles named, and false premises declined) and{" "}
          <strong>Judged</strong> (independent grading against written
          references by <code>cloudflare:@cf/openai/gpt-oss-120b</code>). Dense
          RAG embedded 1,500-character chunks (200-char overlap) using{" "}
          <code>nvidia/nemotron-3-embed-1b</code> in FalkorDB&apos;s vector
          index.
        </p>

        {/* Highlighted Metrics Table 1: Overall 4-System Benchmark */}
        <div className="my-6 border border-accent rounded-lg overflow-hidden shadow-sm">
          <div className="px-4 py-2.5 bg-accent-subtle border-b hairline-b flex items-center justify-between font-mono text-[11px]">
            <span className="text-text font-semibold uppercase tracking-wider">
              Benchmark 01 · Overall 4-System Comparison (40 Questions)
            </span>
            <span className="text-text-muted">eval/results.md</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs border-collapse">
              <thead className="bg-surface border-b hairline-b text-text-muted">
                <tr>
                  <th className="py-3 px-4 font-medium">System</th>
                  <th className="py-3 px-4 font-medium">Strict Score</th>
                  <th className="py-3 px-4 font-medium">Judged Score</th>
                  <th className="py-3 px-4 font-medium">FalkorDB (25)</th>
                  <th className="py-3 px-4 font-medium">Orbiton (15)</th>
                  <th className="py-3 px-4 font-medium">Avg Latency</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-surface">
                <tr className="bg-accent-subtle">
                  <td className="py-3 px-4 text-accent font-bold">
                    fencekeep{" "}
                    <span className="text-[10px] text-text-muted font-normal block">
                      Graph Agent + Citation Ledger
                    </span>
                  </td>
                  <td className="py-3 px-4 text-cyan font-bold">
                    34/40 (85.0%)
                  </td>
                  <td className="py-3 px-4 text-accent font-bold">
                    31/40 (77.5%)
                  </td>
                  <td className="py-3 px-4 text-text font-semibold">21/25</td>
                  <td className="py-3 px-4 text-text font-semibold">13/15</td>
                  <td className="py-3 px-4 text-text font-semibold">4.6 s</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-text font-medium">
                    router{" "}
                    <span className="text-[10px] text-text-muted font-normal block">
                      Deterministic Graph Only (Zero AI)
                    </span>
                  </td>
                  <td className="py-3 px-4 text-text font-semibold">
                    32/40 (80.0%)*
                  </td>
                  <td className="py-3 px-4 text-text-muted">26/40 (65.0%)</td>
                  <td className="py-3 px-4 text-text-muted">20/25</td>
                  <td className="py-3 px-4 text-text-muted">12/15</td>
                  <td className="py-3 px-4 text-cyan font-semibold">0.07 s</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-text font-medium">
                    vector{" "}
                    <span className="text-[10px] text-text-muted font-normal block">
                      Dense RAG (nemotron-3-embed-1b)
                    </span>
                  </td>
                  <td className="py-3 px-4 text-text-muted">22/40 (55.0%)</td>
                  <td className="py-3 px-4 text-text-muted">19/40 (47.5%)</td>
                  <td className="py-3 px-4 text-text-muted">13/25</td>
                  <td className="py-3 px-4 text-text-muted">9/15</td>
                  <td className="py-3 px-4 text-text-muted">0.47 s</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-text font-medium">
                    rag{" "}
                    <span className="text-[10px] text-text-muted font-normal block">
                      Keyword Full-Text Search
                    </span>
                  </td>
                  <td className="py-3 px-4 text-text-faint">9/40 (22.5%)</td>
                  <td className="py-3 px-4 text-text-faint">5/40 (12.5%)</td>
                  <td className="py-3 px-4 text-text-faint">4/25</td>
                  <td className="py-3 px-4 text-text-faint">5/15</td>
                  <td className="py-3 px-4 text-text-faint">0.01 s</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="p-3 bg-surface border-t hairline-t font-mono text-[11px] text-text-muted space-y-1">
            <div>
              Zero runtime errors (0/40) across all four systems.{" "}
              <strong className="text-text">*Post-evaluation update:</strong>{" "}
              adding chained multi-hop tools raised deterministic{" "}
              <code>router</code> scoring to{" "}
              <strong className="text-cyan">
                36/40 (90.0%) strict (4/4 multi-hop)
              </strong>
              ; only <code>router</code> was re-measured after that addition, so
              the table above reflects the synchronized 4-system run.
            </div>
          </div>
        </div>

        {/* Highlighted Metrics Table 2: Strict Accuracy by Category */}
        <div className="my-6 border hairline-border rounded-lg overflow-hidden">
          <div className="px-4 py-2.5 bg-surface border-b hairline-b flex items-center justify-between font-mono text-[11px]">
            <span className="text-text font-semibold uppercase tracking-wider">
              Benchmark 02 · Strict Score Breakdown by Question Category
            </span>
            <span className="text-text-faint">40 Questions Total</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs border-collapse">
              <thead className="bg-surface border-b hairline-b text-text-muted">
                <tr>
                  <th className="py-3 px-4 font-medium">Category</th>
                  <th className="py-3 px-4 font-medium">fencekeep</th>
                  <th className="py-3 px-4 font-medium">router</th>
                  <th className="py-3 px-4 font-medium">vector RAG</th>
                  <th className="py-3 px-4 font-medium">keyword RAG</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-surface">
                <tr>
                  <td className="py-2.5 px-4 text-text font-medium">
                    why (17){" "}
                    <span className="text-text-faint font-normal">
                      · Decision rationale
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-text font-semibold">14/17</td>
                  <td className="py-2.5 px-4 text-text-muted">14/17</td>
                  <td className="py-2.5 px-4 text-text-muted">14/17</td>
                  <td className="py-2.5 px-4 text-text-faint">3/17</td>
                </tr>
                <tr className="bg-accent-subtle">
                  <td className="py-2.5 px-4 text-text font-medium">
                    who (5){" "}
                    <span className="text-text-muted font-normal">
                      · Expertise routing
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-cyan font-bold">5/5</td>
                  <td className="py-2.5 px-4 text-accent font-semibold">5/5</td>
                  <td className="py-2.5 px-4 text-text-faint">0/5</td>
                  <td className="py-2.5 px-4 text-text-faint">1/5</td>
                </tr>
                <tr className="bg-accent-subtle">
                  <td className="py-2.5 px-4 text-text font-medium">
                    impact (3){" "}
                    <span className="text-text-muted font-normal">
                      · Dependency blast radius
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-cyan font-bold">3/3</td>
                  <td className="py-2.5 px-4 text-accent font-semibold">3/3</td>
                  <td className="py-2.5 px-4 text-text-faint">0/3</td>
                  <td className="py-2.5 px-4 text-text-faint">0/3</td>
                </tr>
                <tr className="bg-accent-subtle">
                  <td className="py-2.5 px-4 text-text font-medium">
                    history (2){" "}
                    <span className="text-text-muted font-normal">
                      · Temporal window
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-cyan font-bold">2/2</td>
                  <td className="py-2.5 px-4 text-accent font-semibold">2/2</td>
                  <td className="py-2.5 px-4 text-text-faint">0/2</td>
                  <td className="py-2.5 px-4 text-text-faint">0/2</td>
                </tr>
                <tr className="bg-accent-subtle">
                  <td className="py-2.5 px-4 text-text font-medium">
                    risk (3){" "}
                    <span className="text-text-muted font-normal">
                      · Bus factor &amp; attrition
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-cyan font-bold">3/3</td>
                  <td className="py-2.5 px-4 text-accent font-semibold">3/3</td>
                  <td className="py-2.5 px-4 text-text-faint">1/3</td>
                  <td className="py-2.5 px-4 text-text-faint">0/3</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 text-text font-medium">
                    drift (1){" "}
                    <span className="text-text-faint font-normal">
                      · Challenged premises
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-text font-semibold">1/1</td>
                  <td className="py-2.5 px-4 text-text-muted">1/1</td>
                  <td className="py-2.5 px-4 text-text-muted">1/1</td>
                  <td className="py-2.5 px-4 text-text-faint">0/1</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 text-text font-medium">
                    incident (1){" "}
                    <span className="text-text-faint font-normal">
                      · Past outage lookup
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-text font-semibold">1/1</td>
                  <td className="py-2.5 px-4 text-text-muted">0/1</td>
                  <td className="py-2.5 px-4 text-text-muted">1/1</td>
                  <td className="py-2.5 px-4 text-text-faint">0/1</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 text-text font-medium">
                    unanswerable (4){" "}
                    <span className="text-text-faint font-normal">
                      · False premises
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-text font-semibold">4/4</td>
                  <td className="py-2.5 px-4 text-text-muted">4/4</td>
                  <td className="py-2.5 px-4 text-text-muted">4/4</td>
                  <td className="py-2.5 px-4 text-text-muted">4/4</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 text-text font-medium">
                    multi-hop (4){" "}
                    <span className="text-text-faint font-normal">
                      · Chained traversals
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-text font-semibold">1/4</td>
                  <td className="py-2.5 px-4 text-text-muted">
                    0/4*{" "}
                    <span className="text-cyan font-semibold">
                      (4/4 post-eval)
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-text-muted">1/4</td>
                  <td className="py-2.5 px-4 text-text-muted">1/4</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="p-3 bg-surface border-t hairline-t font-mono text-[11px] text-text-faint">
            Reproducible via{" "}
            <code>cd backend &amp;&amp; uv run fencekeep eval</code> against{" "}
            <code>eval/questions.jsonl</code>.
          </div>
        </div>

        {/* Evaluation Analysis Box */}
        <div className="p-4 bg-surface border hairline-border rounded-lg space-y-2 text-xs">
          <div className="font-mono text-cyan font-semibold uppercase tracking-wider text-[11px]">
            Evaluation Finding · Why Graph Traversal Outperforms Vector Chunks
          </div>
          <p className="text-text-muted leading-relaxed">
            Highlighted rows (<code>who</code>, <code>impact</code>,{" "}
            <code>history</code>, <code>risk</code>) account for the entire
            30-point accuracy gap between Fencekeep (<strong>85%</strong>) and
            dense vector RAG (<strong>55%</strong>). Vector RAG retrieves
            paragraphs describing local <code>why</code> decisions (14/17) and
            correctly refuses out-of-corpus false premises (4/4), but scores{" "}
            <strong>0/10 combined</strong> on <code>who</code>,{" "}
            <code>impact</code>, and <code>history</code> because no single
            document chunk holds aggregated recency-weighted authorship or
            multi-repo dependency chains.
          </p>
        </div>
      </Section>

      {/* 6. Cost & Latency */}
      <Section
        id="cost-latency"
        index="06 / Cost & Latency"
        title="Graph Scale, Latency & Cost Profile"
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
          <div className="border hairline-border rounded p-4 bg-surface">
            <span className="text-text-muted uppercase text-[10px] block mb-1">
              Graph Snapshot Scale
            </span>
            <span className="text-text text-base font-semibold">
              8,399 Nodes / 31,661 Edges
            </span>
            <span className="text-text-faint block mt-1 text-[11px]">
              7,249 nodes (149 decisions, 6,060 sources) in FalkorDB workspace +
              1,150 nodes in Orbiton
            </span>
          </div>

          <div className="border hairline-border rounded p-4 bg-surface">
            <span className="text-text-muted uppercase text-[10px] block mb-1">
              Query Latency (Router vs Agent)
            </span>
            <span className="text-text text-base font-semibold">
              0.07 s / 4.6 s Avg
            </span>
            <span className="text-text-faint block mt-1 text-[11px]">
              Measured across all 40 benchmark queries (0 errors; deterministic
              router uses zero LLM tokens)
            </span>
          </div>

          <div className="border hairline-border rounded p-4 bg-surface">
            <span className="text-text-muted uppercase text-[10px] block mb-1">
              Verification &amp; Caching
            </span>
            <span className="text-text text-base font-semibold">
              68 Pytest Tests + Disk Cache
            </span>
            <span className="text-text-faint block mt-1 text-[11px]">
              SHA-256 temp-0 response cache enables zero-cost snapshot replays
              across 7 test suites
            </span>
          </div>
        </div>
      </Section>

      {/* 7. Deployment & Monitoring */}
      <Section
        id="deployment"
        index="07 / Deployment"
        title="Containerized Architecture & AWS / Vercel Rollout"
      >
        <p>
          Fencekeep runs locally in a single command via Docker Compose (
          <code>fencekeep demo</code> restores both frozen snapshots in ~30
          seconds with no API keys required) and includes a hardened single-VM
          deployment configuration (<code>deploy/</code>) paired with a Vercel
          frontend rewrite:
        </p>

        <div className="my-4 border hairline-border rounded p-4 bg-surface space-y-3 font-mono text-xs text-text-muted">
          <div className="flex items-start gap-2">
            <span className="text-accent font-bold">•</span>
            <span>
              <strong className="text-text">
                Caddy 2.10 Reverse Proxy (:443):
              </strong>{" "}
              Provides automatic HTTPS, HSTS/nosniff security headers, static
              web serving, and unbuffered SSE streaming (
              <code>flush_interval -1</code>) on <code>/api/*</code>.
            </span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-accent font-bold">•</span>
            <span>
              <strong className="text-text">
                FastAPI API Service (:8000, 768 MB limit):
              </strong>{" "}
              Serves SSE chat streams, graph endpoints, and workflow APIs behind
              a sliding-window per-client rate limiter (20 req/min default on{" "}
              <code>/api/ask</code>) and constant-time{" "}
              <code>FENCEKEEP_ADMIN_TOKEN</code> checks on write routes.
            </span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-accent font-bold">•</span>
            <span>
              <strong className="text-text">
                Pinned FalkorDB 6.0.2 (Internal Only, 768 MB limit):
              </strong>{" "}
              No exposed database port; persisted under{" "}
              <code>/opt/fencekeep-data</code> with{" "}
              <code>TIMEOUT_DEFAULT 30000</code> ms and{" "}
              <code>RESULTSET_SIZE 20000</code>.
            </span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-accent font-bold">•</span>
            <span>
              <strong className="text-text">
                AWS EC2 t3.small + SSM + React 19 UI:
              </strong>{" "}
              Zero-SSH rollouts pull release tarballs from private S3 via AWS
              Systems Manager (2 GB swap provisioned); React 19 + Vite +{" "}
              <code>react-force-graph-2d</code> UI renders live reasoning
              subgraphs.
            </span>
          </div>
        </div>
        <p className="text-sm text-text-muted">
          Live demo is accessible at{" "}
          <a
            href="https://fencekeep.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text hover:text-accent underline font-mono text-xs inline-flex items-center gap-1"
          >
            <span>https://fencekeep.vercel.app/</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          .
        </p>
      </Section>

      {/* 8. What Failed & Next Steps */}
      <Section
        id="lessons"
        index="08 / Retrospective"
        title="Engineering Retrospective: What Failed, Solved & Next Steps"
      >
        <div className="space-y-4 text-sm text-text-muted">
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-text font-semibold mb-1">
              Failure 1: FalkorDB 6.0.2 Query &amp; Export Edge Cases
            </h4>
            <p className="text-xs leading-relaxed">
              Pinned FalkorDB 6.0.2 returned empty sets on{" "}
              <code>id(n) &gt; -1</code>, crashed when aggregate queries
              referenced never-stored property names, and evaluated filtered{" "}
              <code>OPTIONAL MATCH</code> clauses unreliably after an
              aggregating <code>WITH</code>. <em>Resolution:</em> Paged portable
              exports from <code>id(n) &gt;= 0</code>, wrapped optional fields
              in <code>coalesce()</code>, split multi-step aggregations into
              sequential queries, sanitized unpaired emoji surrogates at load
              time, and stored <code>WORKS_WITH</code> edges bidirectionally for
              graph algorithms.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-text font-semibold mb-1">
              Failure 2: Citation Bracket Drift &amp; Unverified Model Refs
            </h4>
            <p className="text-xs leading-relaxed">
              Fallback models (including <code>gpt-oss</code>) emitted
              lenticular brackets (<code>【1†source】</code>), numeric spans (
              <code>[1-3]</code>), or tool names (<code>[impact]</code>) instead
              of integer citation refs. <em>Resolution:</em> Built{" "}
              <code>clean_citations()</code> in <code>agent/loop.py</code> to
              normalize bracket styles, expand valid ranges, strip ungrounded
              tool-name or unknown refs against <code>Ledger</code>, and degrade
              cleanly to the deterministic router whenever a model returns empty
              text or hits daily quota.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-text font-semibold mb-1">
              Failure 3: False-Positive Drift &amp; Generic System Word
              Collisions
            </h4>
            <p className="text-xs leading-relaxed">
              Early drift checks flagged PRs that carried out a decision as
              contradicting its pre-decision premise, and Decision Guard matched
              generic system identifiers (such as <code>driver</code> or{" "}
              <code>app</code>). <em>Resolution:</em> Excluded docs from drift
              candidates, filtered out title-restatement PRs (≥ 0.5 stem overlap
              with decision title), required ≥ 2 matching stems and two distinct
              LLMs with a verified quote, and subtracted{" "}
              <code>system_words</code> from Decision Guard term overlap.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-text font-semibold mb-1">
              Next Steps &amp; Roadmap
            </h4>
            <ul className="list-disc pl-5 space-y-1 text-xs">
              <li>
                Re-run the full 4-system benchmark suite across all models with
                the chained multi-hop tools enabled (currently re-measured only
                on <code>router</code>, which improved to 36/40).
              </li>
              <li>
                Add live incremental connectors for Slack and Jira alongside the
                existing GitHub sync (currently imported via{" "}
                <code>fencekeep workspace import</code>).
              </li>
            </ul>
          </div>
        </div>
      </Section>

      {/* 9. Links & References */}
      <Section id="links" index="09 / Links" title="Artifacts & References">
        <div className="space-y-3 font-mono text-xs">
          <div className="flex items-center gap-3">
            <span className="text-text-muted min-w-[140px]">Repository:</span>
            <a
              href="https://github.com/mafaqbhatti/Fencekeep"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-text hover:text-accent underline underline-offset-2 transition-colors duration-150"
            >
              <span>https://github.com/mafaqbhatti/Fencekeep</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-text-muted min-w-[140px]">Live Demo:</span>
            <a
              href="https://fencekeep.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-text hover:text-accent underline underline-offset-2 transition-colors duration-150"
            >
              <span>https://fencekeep.vercel.app/</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-text-muted min-w-[140px]">
              Evaluation Suite:
            </span>
            <span className="text-text-faint">
              eval/questions.jsonl &amp; eval/results.md (40 ground-truth
              questions across FalkorDB &amp; Orbiton)
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-text-muted min-w-[140px]">
              Interop &amp; Stack:
            </span>
            <span className="text-text-faint">
              FalkorDB 6.0.2 · FastAPI · React 19 · 16 Read-Only MCP Tools · OKF
              v0.1 Bundle Export
            </span>
          </div>
        </div>
      </Section>
    </CaseStudyLayout>
  );
}
