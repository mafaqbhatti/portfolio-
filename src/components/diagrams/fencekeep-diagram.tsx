import React from "react";

export function FencekeepDiagram() {
  return (
    <figure className="my-8 border hairline-border rounded bg-surface p-4 sm:p-6">
      <div className="flex items-center justify-between pb-3 mb-4 border-b hairline-b font-mono text-[11px] text-text-muted">
        <span className="font-semibold text-text">
          Structure-First Knowledge Graph &amp; Grounded Agent Loop
        </span>
        <span className="text-text-faint">
          FalkorDB · Cypher · FastAPI SSE · MCP
        </span>
      </div>

      <div className="w-full aspect-[640/340] flex items-center justify-center">
        <svg
          viewBox="0 0 640 340"
          className="w-full h-full"
          role="img"
          aria-label="Fencekeep architecture: Deterministic importers parse GitHub PRs, Slack exports, Jira tickets, ADRs, postmortems, and org charts into isolated FalkorDB workspace graphs. LLM triage and extraction require verbatim quote verification (>=90% match) and two-model consensus for drift detection. Nineteen graph tools feed a retrieval-first agent loop with a citation ledger, zero-AI deterministic router fallback, React 19 SSE interface, read-only MCP server, and human-approved GitHub and OKF actions."
        >
          {/* Left Column: Multi-Source Ingestion */}
          <g>
            <rect
              x="16"
              y="22"
              width="126"
              height="182"
              rx="2"
              fill="var(--surface-2)"
              stroke="var(--text-muted)"
              strokeWidth="1"
            />
            <text
              x="79"
              y="42"
              textAnchor="middle"
              fill="var(--text)"
              fontSize="10"
              fontFamily="var(--font-geist-mono)"
              fontWeight="600"
            >
              SOURCES
            </text>

            <rect
              x="26"
              y="54"
              width="106"
              height="26"
              rx="2"
              fill="var(--surface)"
              stroke="var(--text-muted)"
              strokeWidth="1"
            />
            <text
              x="79"
              y="71"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="9"
              fontFamily="var(--font-geist-mono)"
            >
              GitHub PRs &amp; Issues
            </text>

            <rect
              x="26"
              y="88"
              width="106"
              height="26"
              rx="2"
              fill="var(--surface)"
              stroke="var(--text-muted)"
              strokeWidth="1"
            />
            <text
              x="79"
              y="105"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="9"
              fontFamily="var(--font-geist-mono)"
            >
              Slack &amp; Jira CSV
            </text>

            <rect
              x="26"
              y="122"
              width="106"
              height="26"
              rx="2"
              fill="var(--surface)"
              stroke="var(--text-muted)"
              strokeWidth="1"
            />
            <text
              x="79"
              y="139"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="9"
              fontFamily="var(--font-geist-mono)"
            >
              ADRs &amp; Postmortems
            </text>

            <rect
              x="26"
              y="156"
              width="106"
              height="36"
              rx="2"
              fill="var(--surface)"
              stroke="var(--telemetry-cyan)"
              strokeWidth="1"
            />
            <text
              x="79"
              y="171"
              textAnchor="middle"
              fill="var(--telemetry-cyan)"
              fontSize="8.5"
              fontFamily="var(--font-geist-mono)"
              fontWeight="600"
            >
              NO-AI IMPORTER
            </text>
            <text
              x="79"
              y="184"
              textAnchor="middle"
              fill="var(--text-faint)"
              fontSize="8"
              fontFamily="var(--font-geist-mono)"
            >
              Identity &amp; Deps
            </text>
          </g>

          {/* Arrow Sources -> FalkorDB */}
          <path
            d="M 142 113 L 194 113"
            stroke="var(--text-muted)"
            strokeWidth="1.5"
          />

          {/* Center Top: FalkorDB Graph */}
          <g>
            <rect
              x="194"
              y="22"
              width="210"
              height="122"
              rx="2"
              fill="var(--surface-2)"
              stroke="#1A56DB"
              strokeWidth="1.5"
            />
            <text
              x="299"
              y="44"
              textAnchor="middle"
              fill="var(--text)"
              fontSize="11"
              fontFamily="var(--font-geist-mono)"
              fontWeight="600"
            >
              FALKORDB GRAPH
            </text>
            <text
              x="299"
              y="60"
              textAnchor="middle"
              fill="#1A56DB"
              fontSize="9"
              fontFamily="var(--font-geist-mono)"
              fontWeight="600"
            >
              Isolated Workspace Tenancy
            </text>

            <rect
              x="208"
              y="72"
              width="182"
              height="26"
              rx="2"
              fill="var(--surface)"
              stroke="var(--text-muted)"
              strokeWidth="1"
            />
            <text
              x="299"
              y="89"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="8.5"
              fontFamily="var(--font-geist-mono)"
            >
              Decision → Premise → Source
            </text>

            <rect
              x="208"
              y="105"
              width="182"
              height="28"
              rx="2"
              fill="var(--surface)"
              stroke="var(--text-muted)"
              strokeWidth="1"
            />
            <text
              x="299"
              y="123"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="8.5"
              fontFamily="var(--font-geist-mono)"
            >
              180d Decay · Betweenness · LP
            </text>
          </g>

          {/* Bidirectional Extraction & Drift Layer */}
          <path
            d="M 250 144 L 250 198"
            stroke="var(--telemetry-cyan)"
            strokeWidth="1.25"
          />
          <path d="M 348 198 L 348 144" stroke="#1A56DB" strokeWidth="1.25" />

          <g>
            <rect
              x="194"
              y="198"
              width="210"
              height="118"
              rx="2"
              fill="var(--surface-2)"
              stroke="var(--telemetry-cyan)"
              strokeWidth="1"
            />
            <text
              x="299"
              y="218"
              textAnchor="middle"
              fill="var(--text)"
              fontSize="10"
              fontFamily="var(--font-geist-mono)"
              fontWeight="600"
            >
              VERIFIED AI LAYER
            </text>
            <rect
              x="208"
              y="228"
              width="182"
              height="34"
              rx="2"
              fill="var(--surface)"
              stroke="var(--text-muted)"
              strokeWidth="1"
            />
            <text
              x="299"
              y="243"
              textAnchor="middle"
              fill="var(--telemetry-cyan)"
              fontSize="8.5"
              fontFamily="var(--font-geist-mono)"
              fontWeight="600"
            >
              QUOTE VERIFICATION
            </text>
            <text
              x="299"
              y="255"
              textAnchor="middle"
              fill="var(--text-faint)"
              fontSize="8"
              fontFamily="var(--font-geist-mono)"
            >
              ≥90% match · DISCUSSED_IN merge
            </text>

            <rect
              x="208"
              y="270"
              width="182"
              height="34"
              rx="2"
              fill="var(--surface)"
              stroke="var(--text-muted)"
              strokeWidth="1"
            />
            <text
              x="299"
              y="285"
              textAnchor="middle"
              fill="var(--text)"
              fontSize="8.5"
              fontFamily="var(--font-geist-mono)"
              fontWeight="600"
            >
              2-MODEL DRIFT GUARD
            </text>
            <text
              x="299"
              y="297"
              textAnchor="middle"
              fill="var(--text-faint)"
              fontSize="8"
              fontFamily="var(--font-geist-mono)"
            >
              Distinct LLM + quote → CHALLENGES
            </text>
          </g>

          {/* Arrows FalkorDB -> Query & Action Surfaces */}
          <path
            d="M 404 70 L 456 70"
            stroke="var(--text-muted)"
            strokeWidth="1.5"
          />
          <path
            d="M 404 118 C 430 118, 432 184, 456 184"
            stroke="var(--text-muted)"
            strokeWidth="1.25"
            fill="none"
          />
          <path
            d="M 404 134 C 424 134, 430 278, 456 278"
            stroke="var(--text-muted)"
            strokeWidth="1.25"
            fill="none"
          />

          {/* Right Top: Graph Tools + Agent Loop */}
          <g>
            <rect
              x="456"
              y="22"
              width="168"
              height="100"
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
              RETRIEVAL AGENT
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
              19 Cypher &amp; Graph Tools
            </text>
            <text
              x="540"
              y="76"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="8"
              fontFamily="var(--font-geist-mono)"
            >
              Prefetch · Citation Ledger [n]
            </text>
            <text
              x="540"
              y="91"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="8"
              fontFamily="var(--font-geist-mono)"
            >
              Zero-AI Router Fallback
            </text>
            <text
              x="540"
              y="108"
              textAnchor="middle"
              fill="var(--telemetry-cyan)"
              fontSize="8"
              fontFamily="var(--font-geist-mono)"
            >
              (:Answer)-[:USED]-&gt;(Nodes)
            </text>
          </g>

          {/* Right Middle: UI & Workflows */}
          <g>
            <rect
              x="456"
              y="138"
              width="168"
              height="90"
              rx="2"
              fill="var(--surface-2)"
              stroke="var(--telemetry-cyan)"
              strokeWidth="1"
            />
            <text
              x="540"
              y="158"
              textAnchor="middle"
              fill="var(--text)"
              fontSize="10"
              fontFamily="var(--font-geist-mono)"
              fontWeight="600"
            >
              INTERFACES &amp; MCP
            </text>
            <text
              x="540"
              y="176"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="8.5"
              fontFamily="var(--font-geist-mono)"
            >
              FastAPI SSE · React 19 Graph
            </text>
            <text
              x="540"
              y="192"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="8"
              fontFamily="var(--font-geist-mono)"
            >
              16 Read-Only MCP Tools
            </text>
            <text
              x="540"
              y="208"
              textAnchor="middle"
              fill="var(--telemetry-cyan)"
              fontSize="8"
              fontFamily="var(--font-geist-mono)"
            >
              4 Engineering Workflows
            </text>
          </g>

          {/* Right Bottom: Approval-Gated Writes */}
          <g>
            <rect
              x="456"
              y="244"
              width="168"
              height="72"
              rx="2"
              fill="var(--surface-2)"
              stroke="var(--text-muted)"
              strokeWidth="1"
            />
            <text
              x="540"
              y="264"
              textAnchor="middle"
              fill="var(--text)"
              fontSize="10"
              fontFamily="var(--font-geist-mono)"
              fontWeight="600"
            >
              GATED ACTIONS
            </text>
            <text
              x="540"
              y="281"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="8"
              fontFamily="var(--font-geist-mono)"
            >
              (:Action) Pending Approval
            </text>
            <text
              x="540"
              y="296"
              textAnchor="middle"
              fill="var(--text-faint)"
              fontSize="8"
              fontFamily="var(--font-geist-mono)"
            >
              OKF Wiki PRs · Issue Routing
            </text>
          </g>
        </svg>
      </div>

      <figcaption className="mt-4 pt-3 border-t hairline-t font-mono text-[11px] text-text-muted leading-relaxed">
        System pipeline: Structural links load deterministically without AI; LLM
        extraction and drift detection require verified verbatim quotes and
        cross-model agreement before mutating the FalkorDB graph.
      </figcaption>
    </figure>
  );
}
