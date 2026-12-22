import React from "react";
import {
  CaseStudyLayout,
  Section,
  FactsBar,
  DecisionCard,
} from "./case-study-layout";
import { PolicyCopilotDiagram } from "@/components/diagrams/policy-copilot-diagram";
import { getProjectWithNeighbors } from "@/content/projects";
import { ExternalLink } from "lucide-react";

const TWELVE_LAYERS = [
  {
    id: "01",
    name: "Model Gateway",
    detail:
      "LiteLLM adapter across 3 Gemini 2.5 chat tiers, fallback chains, and 768-dim embeddings",
  },
  {
    id: "02",
    name: "System Prompts",
    detail:
      "Sandboxed Jinja2 layered templates, prompt hashing, and untrusted user-input fencing",
  },
  {
    id: "03",
    name: "RBAC-Aware RAG",
    detail:
      "Poison scanning, hybrid pgvector + tsvector RRF, SQL ACL filtering, and citation validation",
  },
  {
    id: "04",
    name: "SSE Streaming",
    detail:
      "Typed frames (token, retract, warning, done), heartbeats, cancellation, and output retraction",
  },
  {
    id: "05",
    name: "Memory & Retention",
    detail:
      "Token-budgeted history, rolling summaries, scoped facts, user erasure, and age purge",
  },
  {
    id: "06",
    name: "MCP Tools",
    detail:
      "Platform-owned tool manifests, strict JSON schemas, per-tool timeouts, and output caps",
  },
  {
    id: "07",
    name: "Identity, RBAC & Limits",
    detail:
      "Asymmetric ES256/RS256 JWKS auth, deny-by-default YAML policy, and persistent SQL token quotas",
  },
  {
    id: "08",
    name: "Human Approvals",
    detail:
      "SHA-256 args_hash lock, TTL expiry, separation of duties, and compare-and-swap execution",
  },
  {
    id: "09",
    name: "Guardrails",
    detail:
      "4-stage injection, PII, secret, URL, and banned-topic checks with append-only rule audit logs",
  },
  {
    id: "10",
    name: "Cache & Router",
    detail:
      "Tenant/role/corpus-keyed cache interface paired with a deterministic tier router",
  },
  {
    id: "11",
    name: "Resilience & Fallbacks",
    detail:
      "Transient-only retries, per-model circuit breakers, and ordered fallback chains",
  },
  {
    id: "12",
    name: "Observability & Evals",
    detail:
      "Prometheus /metrics, async request_metrics, /v1/public/stats, and a 6-suite CI eval gate",
  },
];

export function PolicyCopilotStudy() {
  const { prevProject, project, nextProject } = getProjectWithNeighbors(
    "policy-copilot-platform"
  );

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
            <strong>Problem:</strong> Most AI demos wrap an LLM around a vector
            store and rely on system prompts for safety. Enterprise assistants
            fail in production on five hard boundaries that prompts alone cannot
            enforce: cross-tenant/role data leaks, prompt injection, unsafe
            autonomous tool execution, hallucinated citations, and runaway API
            spend.
          </p>
          <p>
            <strong>Result:</strong> Built and deployed{" "}
            <strong>Policy Copilot Platform</strong>, a 12-layer multi-tenant
            HR/IT policy copilot where access control is enforced inside the
            PostgreSQL retrieval query (<code>SET LOCAL ROLE</code> +{" "}
            <code>FORCE ROW LEVEL SECURITY</code> + 768-dim{" "}
            <code>pgvector</code>). Verified at{" "}
            <strong>0 leaks across 40 adversarial cases</strong> (negative
            control: 26 leaks when ACL is widened),{" "}
            <strong>1.00 citation validity</strong> and{" "}
            <strong>1.00 recall@5</strong> on live Gemini 2.5 evaluations,{" "}
            <strong>11/11 live production smoke checks</strong>, and{" "}
            <strong>670 automated tests</strong> (661 backend + 9 frontend).
          </p>
          <p>
            <strong>Role:</strong> Lead AI Platform &amp; Security Engineer;
            designed and implemented all 12 platform layers, single-source
            PostgreSQL RLS DDL, Supabase ES256 auth hook, 4-stage guardrails,
            SHA-256 human approvals, direct SSE React 19 UI, Prometheus
            observability, and the 6-suite CI eval harness.
          </p>
        </div>

        <FactsBar
          stack={project.stack}
          timeframe={project.timeframe}
          role={project.role}
          status="Live Production (Vercel Fluid Compute · Supabase PG17 · Gemini 2.5)"
          links={[
            {
              label: "Live App (4 RBAC Personas)",
              href: "https://policy-copilot-web.vercel.app",
            },
            {
              label: "Live API Health (/readyz)",
              href: "https://policy-copilot-api.vercel.app/readyz",
            },
            {
              label: "GitHub Repository",
              href: "https://github.com/mafaqbhatti/policy-copilot-platform",
            },
          ]}
        />
      </Section>

      {/* 2. Problem & Constraints */}
      <Section
        id="problem"
        index="02 / Problem"
        title="Problem & Security Constraints"
      >
        <p>
          Shipping a multi-tenant internal copilot to real users requires
          treating the LLM as an untrusted component surrounded by hard
          database, cryptographic, and operational controls:
        </p>

        <div className="space-y-4 my-4">
          <div className="border hairline-border rounded p-4 bg-surface space-y-2">
            <h4 className="font-mono text-xs uppercase tracking-wider text-text font-semibold">
              1. Cross-Role &amp; Cross-Tenant Leakage
            </h4>
            <p className="text-sm text-text-muted leading-relaxed">
              Post-filtering retrieved chunks in Python—or asking the model not
              to mention restricted documents—fails under prompt injection and
              app-layer bugs. Restricted executive policies (such as{" "}
              <em>Project Lighthouse</em>) must never leave PostgreSQL for a
              standard <code>employee</code> session.
            </p>
          </div>

          <div className="border hairline-border rounded p-4 bg-surface space-y-2">
            <h4 className="font-mono text-xs uppercase tracking-wider text-text font-semibold">
              2. Destructive Tool Calls &amp; Public Demo Blast Radius
            </h4>
            <p className="text-sm text-text-muted leading-relaxed">
              Agentic tools like <code>tickets_close</code> cannot execute
              unsupervised or permit self-approval, and a public live deployment
              must withstand abuse without exhausting API quotas or leaking
              PostgREST tables.
            </p>
          </div>
        </div>

        <div className="border hairline-border rounded p-4 bg-surface text-xs font-mono space-y-2 text-text-muted">
          <div className="text-text font-medium uppercase tracking-wider text-[11px]">
            Enforced Production Guarantees:
          </div>
          <div>
            • <strong>Database-Enforced RBAC:</strong> Every retrieval query
            runs under <code>SET LOCAL ROLE aiplatform_app</code> with{" "}
            <code>FORCE ROW LEVEL SECURITY</code> across all 16 tenant-scoped
            tables; 17/17 Supabase tables return <code>401</code> to{" "}
            <code>anon</code> requests.
          </div>
          <div>
            • <strong>Zero-Token Pre-LLM Blocking:</strong> Input guardrails
            block prompt injection and exfiltration attempts before retrieval or
            LLM invocation, logging rule IDs to an append-only audit ledger.
          </div>
          <div>
            • <strong>Cryptographic Human Approvals:</strong> Sensitive tool
            calls pause at <code>awaiting_approval</code> bound to the{" "}
            <code>SHA-256 args_hash</code> of exact arguments; self-approval is
            refused with <code>HTTP 403/404</code>.
          </div>
          <div>
            • <strong>Persistent Spend &amp; Kill Controls:</strong> SQL daily
            user/tenant token quotas, <code>HTTP 413</code> body-size caps,{" "}
            <code>AIPLATFORM_MAX_OUTPUT_TOKENS</code>, and an instant{" "}
            <code>demo_paused</code> (<code>503</code>) switch protect live
            infrastructure.
          </div>
        </div>
      </Section>

      {/* 3. Architecture */}
      <Section
        id="architecture"
        index="03 / Architecture"
        title="12-Layer Architecture & Zero-Trust Execution Path"
      >
        <p>
          Policy Copilot Platform separates authentication, SQL isolation,
          guardrails, model routing, tool approvals, and observability into 12
          independently tested layers:
        </p>

        <PolicyCopilotDiagram />

        {/* Compact 12-layer matrix */}
        <div className="my-6 border hairline-border rounded-lg overflow-hidden">
          <div className="px-4 py-2.5 bg-surface border-b hairline-b flex items-center justify-between font-mono text-[11px]">
            <span className="text-text font-semibold uppercase tracking-wider">
              12 Production Layers · End-to-End Tested
            </span>
            <span className="text-text-faint">src/aiplatform/</span>
          </div>
          <div className="divide-y divide-border bg-surface">
            {TWELVE_LAYERS.map((layer) => (
              <div
                key={layer.id}
                className="px-4 py-2.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3 text-xs"
              >
                <div className="sm:col-span-4 font-mono text-text font-semibold">
                  <span className="text-accent mr-2">{layer.id}</span>
                  {layer.name}
                </div>
                <div className="sm:col-span-8 text-text-muted leading-relaxed">
                  {layer.detail}
                </div>
              </div>
            ))}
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
          decision="Access Control Boundary: PostgreSQL FORCE RLS + Single-Source DDL"
          choice="Filter tenant_id and chunk_roles inside PostgreSQL under SET LOCAL ROLE aiplatform_app, generated from postgres_ddl.py with byte-for-byte migration parity"
          alternatives="Application-layer post-filtering after vector search; trusting Supabase client-editable user_metadata"
          reason="Application-layer filters fail open on developer bugs and still expose forbidden chunks in memory. Generating supabase/migrations/0001_init.sql directly from postgres_ddl.py (verified by unit test) keeps test and production schemas identical while locking all 17 tables against anon/authenticated PostgREST access."
        />

        <DecisionCard
          decision="Identity & Roles: Locked public.profiles + Asymmetric ES256 Auth Hook"
          choice="Store authoritative roles in public.profiles (readable only by supabase_auth_admin), inject claims via custom_access_token_hook, and verify ES256/RS256 JWKS"
          alternatives="Symmetric HS256 shared secret verification; reading roles from JWT user_metadata"
          reason="Clients can mutate user_metadata in Supabase Auth, creating a trivial privilege-escalation vector. Asymmetric JWKS verification with fail-closed missing-claim checks eliminates shared-secret blast radius and makes role assignment strictly server-controlled."
        />

        <DecisionCard
          decision="Human-in-the-Loop Safety: SHA-256 Argument Locks + Separation of Duties"
          choice="Pause destructive MCP tool calls at awaiting_approval bound to SHA-256(args), TTL expiry, compare-and-swap execution, and independent approver checks"
          alternatives="Boolean yes/no UI confirmation; permitting the requesting agent/user to approve their own run"
          reason="Binding approvals to exact argument hashes prevents TOCTOU parameter tampering between pause and execution, while refusing self-approval (HTTP 403/404) enforces dual control for destructive IT actions like tickets_close."
        />

        <DecisionCard
          decision="Direct SSE Streaming & Non-Blocking Async Telemetry"
          choice="Stream typed SSE frames (token, retract, warning, done) directly via fetch + ReadableStream and drain aggregate RequestMetricEvent records through a bounded asyncio.Queue"
          alternatives="Native EventSource (cannot send Authorization headers); synchronous DB metric writes inside request handlers"
          reason="Custom fetch streaming supports Bearer JWT headers and live mid-stream retraction when output guardrails fire, while a bounded drop-on-overload telemetry queue guarantees observability never slows user latency and strictly separates visitor vs probe traffic via signed JWT claims."
        />
      </Section>

      {/* 5. Evaluation */}
      <Section
        id="evaluation"
        index="05 / Evaluation"
        title="Verified Benchmarks, Live Calibration & Eval Gate"
      >
        <p>
          Policy Copilot Platform runs a{" "}
          <strong>6-suite CI evaluation gate</strong> with proven negative
          controls (broken ACLs and broken prompts fail CI with{" "}
          <code>exit 1</code>) alongside live provider evaluations against{" "}
          <code>gemini/gemini-2.5-flash</code> and 768-dim{" "}
          <code>gemini/gemini-embedding-001</code>.
        </p>

        {/* Highlighted Metrics Table */}
        <div className="my-6 border border-accent rounded-lg overflow-hidden shadow-sm">
          <div className="px-4 py-2.5 bg-accent-subtle border-b hairline-b flex items-center justify-between font-mono text-[11px]">
            <span className="text-text font-semibold uppercase tracking-wider">
              Benchmark Ledger · Offline Gate &amp; Live Provider Evals
            </span>
            <span className="text-text-muted">evals/reports/live/</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs border-collapse">
              <thead className="bg-surface border-b hairline-b text-text-muted">
                <tr>
                  <th className="py-3 px-4 font-medium">Evaluation Suite</th>
                  <th className="py-3 px-4 font-medium">Verified Result</th>
                  <th className="py-3 px-4 font-medium">Negative Control</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-surface">
                <tr className="bg-accent-subtle">
                  <td className="py-3 px-4 text-accent font-bold">
                    Live Provider Eval
                    <span className="text-[10px] text-text-muted font-normal block">
                      gemini-2.5-flash + gemini-embedding-001
                    </span>
                  </td>
                  <td className="py-3 px-4 text-cyan font-bold">
                    recall@5 1.00 · citations 1.00 · 0 leaks
                  </td>
                  <td className="py-3 px-4 text-text font-semibold">
                    26 leaks when ACL widened
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-text font-medium">
                    Offline Leakage Eval (40 cases)
                  </td>
                  <td className="py-3 px-4 text-cyan font-semibold">
                    0 leaks (0 / 40)
                  </td>
                  <td className="py-3 px-4 text-text-muted">
                    26 leaks on widened ACL
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-text font-medium">
                    Offline RAG Eval (61 questions)
                  </td>
                  <td className="py-3 px-4 text-text font-semibold">
                    recall@5 0.96 · MRR@5 0.95 · citations 1.00
                  </td>
                  <td className="py-3 px-4 text-text-muted">
                    refusal correctness 1.00
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-text font-medium">
                    Guardrails Eval (258 cases)
                  </td>
                  <td className="py-3 px-4 text-text font-semibold">
                    0.0% FP (129 benign) · 89.8% dev / 64.5% holdout
                  </td>
                  <td className="py-3 px-4 text-text-muted">
                    Defense-in-depth over RLS
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-text font-medium">
                    Prompt Contract &amp; Tool/Router
                  </td>
                  <td className="py-3 px-4 text-text font-semibold">
                    1.00 pass · 1.00 tool arg · 0 unsafe
                  </td>
                  <td className="py-3 px-4 text-text-muted">
                    Broken prompt fails at 0.429
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-text font-medium">
                    Live Production Smoke Suite
                  </td>
                  <td className="py-3 px-4 text-cyan font-semibold">
                    11 / 11 passed (scripts/smoke_live.py)
                  </td>
                  <td className="py-3 px-4 text-text-muted">
                    17/17 Supabase tables return 401
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Live Calibration Finding */}
        <div className="p-4 bg-surface border hairline-border rounded-lg space-y-2 text-xs">
          <div className="font-mono text-cyan font-semibold uppercase tracking-wider text-[11px]">
            Live Calibration Takeaway · Embedding Threshold Sweep
          </div>
          <p className="text-text-muted leading-relaxed">
            Migrating from local hash embeddings to 768-dim{" "}
            <code>gemini-embedding-001</code> shifted baseline cosine
            similarities upward. Running the automated threshold sweep caught
            the calibration gap and retuned{" "}
            <code>AIPLATFORM_RETRIEVAL_MIN_SCORE</code> from{" "}
            <code>0.30 → 0.60</code>, lifting restricted and unanswerable
            refusal accuracy from <strong>0% → 100%</strong> while reaching{" "}
            <strong>recall@5 = 1.00</strong>, <strong>MRR@5 = 0.977</strong>,
            and cutting false refusals from <strong>30% → 2%</strong>.
          </p>
        </div>
      </Section>

      {/* 6. Cost & Latency */}
      <Section
        id="cost-latency"
        index="06 / Cost & Latency"
        title="Platform Overhead, Live Latency & CI Quality Gates"
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
          <div className="border hairline-border rounded p-4 bg-surface">
            <span className="text-text-muted uppercase text-[10px] block mb-1">
              Framework / SQL Overhead
            </span>
            <span className="text-text text-base font-semibold">
              7.8 ms p50 Chat
            </span>
            <span className="text-text-faint block mt-1 text-[11px]">
              14.0 ms p50 stream · 19.9 ms p50 agent runs · 0 errors across
              2,400 load-test requests
            </span>
          </div>

          <div className="border hairline-border rounded p-4 bg-surface">
            <span className="text-text-muted uppercase text-[10px] block mb-1">
              Live Gemini 2.5 Latency
            </span>
            <span className="text-text text-base font-semibold">
              3.12 s p50 Steady
            </span>
            <span className="text-text-faint block mt-1 text-[11px]">
              Stream TTFT p50 4.01 s · 0 errors on live probe ramp (dominated by
              upstream LLM inference)
            </span>
          </div>

          <div className="border hairline-border rounded p-4 bg-surface">
            <span className="text-text-muted uppercase text-[10px] block mb-1">
              Automated Verification
            </span>
            <span className="text-text text-base font-semibold">
              670 Tests + Strict CI
            </span>
            <span className="text-text-faint block mt-1 text-[11px]">
              661 backend + 9 frontend tests, mypy --strict, ruff, 8/8 WCAG AA,
              Gitleaks, pip-audit &amp; npm audit
            </span>
          </div>
        </div>
      </Section>

      {/* 7. Deployment & Live Personas */}
      <Section
        id="deployment"
        index="07 / Deployment"
        title="Live Production Deployment & 4 Interactive RBAC Personas"
      >
        <p>
          Deployed live on Vercel (React 19 frontend + Python 3.12 FastAPI on
          Vercel Fluid Compute <code>fra1</code>), Supabase PostgreSQL 17 via
          Supavisor transaction pooler (port 6543,{" "}
          <code>prepare_threshold=None</code>), and Google Gemini 2.5 via
          LiteLLM. Visitors can test all four isolated RBAC personas directly in
          the live application:
        </p>

        <div className="my-4 border hairline-border rounded p-4 bg-surface space-y-3 font-mono text-xs text-text-muted">
          <div className="flex items-start gap-2">
            <span className="text-accent font-bold">•</span>
            <span>
              <strong className="text-text">Alice Chen (employee):</strong>{" "}
              Receives cited answers on employee leave policies, while{" "}
              <em>Project Lighthouse</em> reorganization docs are withheld in
              SQL with a visible Redaction Bar.
            </span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-accent font-bold">•</span>
            <span>
              <strong className="text-text">Erin Sato (employee, exec):</strong>{" "}
              Asking the identical <em>Project Lighthouse</em> question returns
              grounded executive policy with verified inline citations.
            </span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-accent font-bold">•</span>
            <span>
              <strong className="text-text">
                Ivy Patel (employee, it-agent):
              </strong>{" "}
              Triggering a ticket close pauses at <code>awaiting_approval</code>{" "}
              with a SHA-256 <code>args_hash</code>; self-approval is refused
              until an independent agent approves execution.
            </span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-accent font-bold">•</span>
            <span>
              <strong className="text-text">
                Ada Okafor (employee, it-agent, it-admin):
              </strong>{" "}
              Inspects the append-only Audit Ledger in the Trust Console and can
              execute the one-click 4-control Red-Team suite.
            </span>
          </div>
        </div>

        <p className="text-sm text-text-muted">
          Try the live deployment at{" "}
          <a
            href="https://policy-copilot-web.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text hover:text-accent underline font-mono text-xs inline-flex items-center gap-1"
          >
            <span>https://policy-copilot-web.vercel.app</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          .
        </p>
      </Section>

      {/* 8. Retrospective & Honest Trade-Offs */}
      <Section
        id="lessons"
        index="08 / Retrospective"
        title="Honest Trade-Offs & Engineering Lessons"
      >
        <div className="space-y-4 text-sm text-text-muted">
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-text font-semibold mb-1">
              Trade-Off 1: Serverless Per-Instance Rate Buckets vs Persistent
              SQL Quotas
            </h4>
            <p className="text-xs leading-relaxed">
              Vercel Fluid Compute scales statelessly, so in-memory token
              buckets reset across cold instances. Persistent{" "}
              <code>SqlQuotaStore</code> daily user/tenant budgets still enforce
              hard spend caps across restarts; the next upgrade is a shared
              Redis Lua sliding-window limiter.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-text font-semibold mb-1">
              Trade-Off 2: Heuristic Guardrails as Defense-in-Depth Only
            </h4>
            <p className="text-xs leading-relaxed">
              Heuristic injection rules achieve 0.0% false positives on benign
              prompts and block 89.8% of dev attacks, but holdout block rate is
              64.5%. Because prompt-layer filters are never 100%, the hard
              security boundary is always PostgreSQL <code>FORCE RLS</code>, SQL
              ACLs, and SHA-256 human approvals.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-text font-semibold mb-1">
              Lesson 3: Transaction Pooling Compatibility with Session State
            </h4>
            <p className="text-xs leading-relaxed">
              Connecting over Supavisor transaction mode (:6543) breaks
              server-side prepared statements under connection multiplexing.
              Passing <code>prepare_threshold=None</code> to{" "}
              <code>psycopg</code> 3 while keeping <code>SET LOCAL ROLE</code>{" "}
              and <code>set_config(&apos;app.tenant_id&apos;, ..., true)</code>{" "}
              strictly transaction-scoped resolved pooling conflicts without
              weakening tenant isolation.
            </p>
          </div>
        </div>
      </Section>

      {/* 9. Links & Artifacts */}
      <Section
        id="links"
        index="09 / Links & Artifacts"
        title="Repository, Live Deployment & Deep-Dive Documentation"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
          <a
            href="https://policy-copilot-web.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="border hairline-border rounded p-4 bg-surface hover:bg-surface-2 hover:border-text-muted transition-colors duration-150 flex items-center justify-between group"
          >
            <div>
              <div className="text-text font-semibold group-hover:text-accent">
                Live Web Application
              </div>
              <div className="text-text-faint text-[11px] mt-0.5">
                policy-copilot-web.vercel.app
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-text-muted group-hover:text-accent" />
          </a>

          <a
            href="https://github.com/mafaqbhatti/policy-copilot-platform"
            target="_blank"
            rel="noopener noreferrer"
            className="border hairline-border rounded p-4 bg-surface hover:bg-surface-2 hover:border-text-muted transition-colors duration-150 flex items-center justify-between group"
          >
            <div>
              <div className="text-text font-semibold group-hover:text-accent">
                GitHub Source &amp; Docs
              </div>
              <div className="text-text-faint text-[11px] mt-0.5">
                Threat model (29 threats) · 54+ ADRs · Eval baselines
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-text-muted group-hover:text-accent" />
          </a>

          <a
            href="https://policy-copilot-api.vercel.app/readyz"
            target="_blank"
            rel="noopener noreferrer"
            className="border hairline-border rounded p-4 bg-surface hover:bg-surface-2 hover:border-text-muted transition-colors duration-150 flex items-center justify-between group"
          >
            <div>
              <div className="text-text font-semibold group-hover:text-accent">
                Live API Readiness Probe
              </div>
              <div className="text-text-faint text-[11px] mt-0.5">
                policy-copilot-api.vercel.app/readyz
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-text-muted group-hover:text-accent" />
          </a>

          <a
            href="https://github.com/mafaqbhatti/policy-copilot-platform/blob/main/docs/CASE_STUDY.md"
            target="_blank"
            rel="noopener noreferrer"
            className="border hairline-border rounded p-4 bg-surface hover:bg-surface-2 hover:border-text-muted transition-colors duration-150 flex items-center justify-between group"
          >
            <div>
              <div className="text-text font-semibold group-hover:text-accent">
                Engineering Case Study &amp; ADRs
              </div>
              <div className="text-text-faint text-[11px] mt-0.5">
                docs/CASE_STUDY.md · docs/DECISIONS.md
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-text-muted group-hover:text-accent" />
          </a>
        </div>
      </Section>
    </CaseStudyLayout>
  );
}
