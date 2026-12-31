import React from "react";

export function PolicyCopilotDiagram() {
  return (
    <figure className="my-8 border hairline-border rounded bg-surface p-4 sm:p-6">
      <div className="flex items-center justify-between pb-3 mb-4 border-b hairline-b font-mono text-[11px] text-text-muted">
        <span className="font-semibold text-text">
          12-Layer Zero-Trust Multi-Tenant LLM/RAG Pipeline
        </span>
        <span className="text-text-faint">
          FastAPI · FORCE RLS · pgvector · LiteLLM · MCP
        </span>
      </div>

      <div className="w-full aspect-[640/340] flex items-center justify-center">
        <svg
          viewBox="0 0 640 340"
          className="w-full h-full"
          role="img"
          aria-label="Policy Copilot Platform architecture: React 19 UI authenticates with Supabase ES256 JWTs carrying locked-down profile roles, streaming requests over direct SSE to FastAPI on Vercel Fluid Compute. Every request passes through 4-stage guardrails, SQL token quotas, and PostgreSQL 17 FORCE RLS with 768-dim pgvector and tsvector RRF retrieval before reaching Gemini 2.5 via LiteLLM. Destructive MCP tool calls pause at SHA-256 args_hash human approvals with separation of duties, while an async queue drains aggregate telemetry to Prometheus and public eval stats."
        >
          {/* Left Column: Client & Identity */}
          <g>
            <rect
              x="16"
              y="22"
              width="132"
              height="182"
              rx="2"
              fill="var(--surface-2)"
              stroke="var(--text-muted)"
              strokeWidth="1"
            />
            <text
              x="82"
              y="42"
              textAnchor="middle"
              fill="var(--text)"
              fontSize="10"
              fontFamily="var(--font-geist-mono)"
              fontWeight="600"
            >
              CLIENT &amp; AUTH
            </text>

            <rect
              x="26"
              y="54"
              width="112"
              height="34"
              rx="2"
              fill="var(--surface)"
              stroke="var(--text-muted)"
              strokeWidth="1"
            />
            <text
              x="82"
              y="69"
              textAnchor="middle"
              fill="var(--text)"
              fontSize="8.5"
              fontFamily="var(--font-geist-mono)"
              fontWeight="600"
            >
              React 19 + TS UI
            </text>
            <text
              x="82"
              y="81"
              textAnchor="middle"
              fill="var(--text-faint)"
              fontSize="7.5"
              fontFamily="var(--font-geist-mono)"
            >
              Direct SSE · 4 Personas
            </text>

            <rect
              x="26"
              y="96"
              width="112"
              height="40"
              rx="2"
              fill="var(--surface)"
              stroke="var(--telemetry-cyan)"
              strokeWidth="1"
            />
            <text
              x="82"
              y="112"
              textAnchor="middle"
              fill="var(--telemetry-cyan)"
              fontSize="8.5"
              fontFamily="var(--font-geist-mono)"
              fontWeight="600"
            >
              ES256 OIDC JWT
            </text>
            <text
              x="82"
              y="125"
              textAnchor="middle"
              fill="var(--text-faint)"
              fontSize="7.5"
              fontFamily="var(--font-geist-mono)"
            >
              public.profiles hook
            </text>

            <rect
              x="26"
              y="144"
              width="112"
              height="48"
              rx="2"
              fill="var(--surface)"
              stroke="var(--text-muted)"
              strokeWidth="1"
            />
            <text
              x="82"
              y="160"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="8"
              fontFamily="var(--font-geist-mono)"
              fontWeight="600"
            >
              PRE-LLM GATE
            </text>
            <text
              x="82"
              y="173"
              textAnchor="middle"
              fill="var(--text-faint)"
              fontSize="7.5"
              fontFamily="var(--font-geist-mono)"
            >
              4-Stage Guardrails
            </text>
            <text
              x="82"
              y="184"
              textAnchor="middle"
              fill="var(--text-faint)"
              fontSize="7.5"
              fontFamily="var(--font-geist-mono)"
            >
              SQL Quotas · 413 Cap
            </text>
          </g>

          {/* Bottom Left: Audit & Telemetry */}
          <g>
            <rect
              x="16"
              y="222"
              width="132"
              height="94"
              rx="2"
              fill="var(--surface-2)"
              stroke="var(--text-muted)"
              strokeWidth="1"
            />
            <text
              x="82"
              y="242"
              textAnchor="middle"
              fill="var(--text)"
              fontSize="9.5"
              fontFamily="var(--font-geist-mono)"
              fontWeight="600"
            >
              OBSERVABILITY
            </text>
            <text
              x="82"
              y="260"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="8"
              fontFamily="var(--font-geist-mono)"
            >
              Append-Only Audit Log
            </text>
            <text
              x="82"
              y="276"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="8"
              fontFamily="var(--font-geist-mono)"
            >
              Prometheus /metrics
            </text>
            <text
              x="82"
              y="292"
              textAnchor="middle"
              fill="var(--telemetry-cyan)"
              fontSize="8"
              fontFamily="var(--font-geist-mono)"
            >
              6-Suite CI Eval Gate
            </text>
            <text
              x="82"
              y="306"
              textAnchor="middle"
              fill="var(--text-faint)"
              fontSize="7.5"
              fontFamily="var(--font-geist-mono)"
            >
              visitor vs probe split
            </text>
          </g>

          {/* Arrow Client -> FastAPI Core */}
          <path
            d="M 148 113 L 196 113"
            stroke="var(--text-muted)"
            strokeWidth="1.5"
          />

          {/* Center Top: FastAPI Orchestrator */}
          <g>
            <rect
              x="196"
              y="22"
              width="212"
              height="122"
              rx="2"
              fill="var(--surface-2)"
              stroke="#1A56DB"
              strokeWidth="1.5"
            />
            <text
              x="302"
              y="44"
              textAnchor="middle"
              fill="var(--text)"
              fontSize="10.5"
              fontFamily="var(--font-geist-mono)"
              fontWeight="600"
            >
              FASTAPI POLICY CORE
            </text>
            <text
              x="302"
              y="59"
              textAnchor="middle"
              fill="#1A56DB"
              fontSize="8.5"
              fontFamily="var(--font-geist-mono)"
              fontWeight="600"
            >
              Vercel Fluid Compute · Python 3.12
            </text>

            <rect
              x="210"
              y="72"
              width="184"
              height="26"
              rx="2"
              fill="var(--surface)"
              stroke="var(--text-muted)"
              strokeWidth="1"
            />
            <text
              x="302"
              y="89"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="8"
              fontFamily="var(--font-geist-mono)"
            >
              Jinja2 Prompt Fence · Tier Router
            </text>

            <rect
              x="210"
              y="105"
              width="184"
              height="28"
              rx="2"
              fill="var(--surface)"
              stroke="var(--text-muted)"
              strokeWidth="1"
            />
            <text
              x="302"
              y="123"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="8"
              fontFamily="var(--font-geist-mono)"
            >
              Citation Validator · Stream Retract
            </text>
          </g>

          {/* Bidirectional Core <-> Postgres FORCE RLS */}
          <path
            d="M 252 144 L 252 198"
            stroke="var(--telemetry-cyan)"
            strokeWidth="1.25"
          />
          <path d="M 352 198 L 352 144" stroke="#1A56DB" strokeWidth="1.25" />

          {/* Dashed Telemetry Arrow Core -> Observability */}
          <path
            d="M 196 134 C 174 134, 174 268, 148 268"
            stroke="var(--text-muted)"
            strokeWidth="1.25"
            strokeDasharray="3 3"
            fill="none"
          />

          {/* Center Bottom: PostgreSQL 17 FORCE RLS + pgvector */}
          <g>
            <rect
              x="196"
              y="198"
              width="212"
              height="118"
              rx="2"
              fill="var(--surface-2)"
              stroke="var(--telemetry-cyan)"
              strokeWidth="1.25"
            />
            <text
              x="302"
              y="218"
              textAnchor="middle"
              fill="var(--text)"
              fontSize="10"
              fontFamily="var(--font-geist-mono)"
              fontWeight="600"
            >
              POSTGRESQL 17 · FORCE RLS
            </text>

            <rect
              x="210"
              y="228"
              width="184"
              height="34"
              rx="2"
              fill="var(--surface)"
              stroke="var(--text-muted)"
              strokeWidth="1"
            />
            <text
              x="302"
              y="243"
              textAnchor="middle"
              fill="var(--telemetry-cyan)"
              fontSize="8.5"
              fontFamily="var(--font-geist-mono)"
              fontWeight="600"
            >
              SET LOCAL ROLE aiplatform_app
            </text>
            <text
              x="302"
              y="255"
              textAnchor="middle"
              fill="var(--text-faint)"
              fontSize="7.5"
              fontFamily="var(--font-geist-mono)"
            >
              tenant_id + chunk_roles in SQL
            </text>

            <rect
              x="210"
              y="270"
              width="184"
              height="34"
              rx="2"
              fill="var(--surface)"
              stroke="var(--text-muted)"
              strokeWidth="1"
            />
            <text
              x="302"
              y="285"
              textAnchor="middle"
              fill="var(--text)"
              fontSize="8.5"
              fontFamily="var(--font-geist-mono)"
              fontWeight="600"
            >
              HYBRID PGVECTOR + TSVECTOR
            </text>
            <text
              x="302"
              y="297"
              textAnchor="middle"
              fill="var(--text-faint)"
              fontSize="7.5"
              fontFamily="var(--font-geist-mono)"
            >
              768-dim HNSW · RRF · 17/17 locked
            </text>
          </g>

          {/* Arrows Core -> Right Column */}
          <path
            d="M 408 72 L 456 72"
            stroke="var(--text-muted)"
            strokeWidth="1.5"
          />
          <path
            d="M 408 118 C 432 118, 434 190, 456 190"
            stroke="var(--text-muted)"
            strokeWidth="1.25"
            fill="none"
          />
          <path
            d="M 408 134 C 426 134, 430 280, 456 280"
            stroke="var(--text-muted)"
            strokeWidth="1.25"
            fill="none"
          />

          {/* Right Top: Model Gateway */}
          <g>
            <rect
              x="456"
              y="22"
              width="168"
              height="96"
              rx="2"
              fill="var(--surface-2)"
              stroke="#1A56DB"
              strokeWidth="1.5"
            />
            <text
              x="540"
              y="43"
              textAnchor="middle"
              fill="var(--text)"
              fontSize="10"
              fontFamily="var(--font-geist-mono)"
              fontWeight="600"
            >
              MODEL GATEWAY
            </text>
            <text
              x="540"
              y="59"
              textAnchor="middle"
              fill="#1A56DB"
              fontSize="8.5"
              fontFamily="var(--font-geist-mono)"
              fontWeight="600"
            >
              LiteLLM · Gemini 2.5
            </text>
            <text
              x="540"
              y="76"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="8"
              fontFamily="var(--font-geist-mono)"
            >
              3 Chat Tiers + Fallbacks
            </text>
            <text
              x="540"
              y="91"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="8"
              fontFamily="var(--font-geist-mono)"
            >
              Circuit Breakers · Retries
            </text>
            <text
              x="540"
              y="106"
              textAnchor="middle"
              fill="var(--telemetry-cyan)"
              fontSize="8"
              fontFamily="var(--font-geist-mono)"
            >
              768-dim Embeddings
            </text>
          </g>

          {/* Right Middle: Human Approvals & MCP */}
          <g>
            <rect
              x="456"
              y="134"
              width="168"
              height="98"
              rx="2"
              fill="var(--surface-2)"
              stroke="var(--telemetry-cyan)"
              strokeWidth="1"
            />
            <text
              x="540"
              y="154"
              textAnchor="middle"
              fill="var(--text)"
              fontSize="10"
              fontFamily="var(--font-geist-mono)"
              fontWeight="600"
            >
              HUMAN APPROVALS
            </text>
            <text
              x="540"
              y="171"
              textAnchor="middle"
              fill="var(--telemetry-cyan)"
              fontSize="8.5"
              fontFamily="var(--font-geist-mono)"
              fontWeight="600"
            >
              SHA-256 args_hash Lock
            </text>
            <text
              x="540"
              y="188"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="8"
              fontFamily="var(--font-geist-mono)"
            >
              Separation of Duties (403)
            </text>
            <text
              x="540"
              y="204"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="8"
              fontFamily="var(--font-geist-mono)"
            >
              Compare-and-Swap Exec
            </text>
            <text
              x="540"
              y="220"
              textAnchor="middle"
              fill="var(--text-faint)"
              fontSize="8"
              fontFamily="var(--font-geist-mono)"
            >
              MCP Tool Manifests
            </text>
          </g>

          {/* Right Bottom: Cache & Kill Switch */}
          <g>
            <rect
              x="456"
              y="246"
              width="168"
              height="70"
              rx="2"
              fill="var(--surface-2)"
              stroke="var(--text-muted)"
              strokeWidth="1"
            />
            <text
              x="540"
              y="266"
              textAnchor="middle"
              fill="var(--text)"
              fontSize="10"
              fontFamily="var(--font-geist-mono)"
              fontWeight="600"
            >
              CACHE &amp; SAFETY
            </text>
            <text
              x="540"
              y="283"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="8"
              fontFamily="var(--font-geist-mono)"
            >
              Tenant/Role-Keyed Redis
            </text>
            <text
              x="540"
              y="299"
              textAnchor="middle"
              fill="var(--text-faint)"
              fontSize="8"
              fontFamily="var(--font-geist-mono)"
            >
              demo_paused (503) Switch
            </text>
          </g>
        </svg>
      </div>

      <figcaption className="mt-4 pt-3 border-t hairline-t font-mono text-[11px] text-text-muted leading-relaxed">
        Zero-trust execution path: Every retrieval query executes inside a
        PostgreSQL FORCE RLS transaction scoped by tenant and role before any
        chunk reaches Gemini 2.5, while destructive MCP tool calls pause on
        SHA-256 argument locks requiring independent human approval.
      </figcaption>
    </figure>
  );
}
