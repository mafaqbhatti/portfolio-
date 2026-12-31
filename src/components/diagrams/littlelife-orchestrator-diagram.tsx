import React from "react";

export function LittleLifeOrchestratorDiagram() {
  return (
    <figure className="my-8 border hairline-border rounded bg-surface p-4 sm:p-6">
      <div className="flex items-center justify-between pb-3 mb-4 border-b hairline-b font-mono text-[11px] text-text-muted">
        <span className="font-semibold text-text">
          LittleLife System Architecture
        </span>
        <span className="text-text-faint">
          Python orchestrator · Go operational core
        </span>
      </div>

      <div className="w-full aspect-[760/400] flex items-center justify-center">
        <svg
          viewBox="0 0 760 400"
          className="w-full h-full"
          role="img"
          aria-label="LittleLife architecture: AI flood zones, verified reports, shelter strain, and population data are read by a Python orchestrator containing a 60-second supervisor, surveillance risk state machine, signal handoff, and chat/IVR APIs. The orchestrator sends escalate or stand_down signals to the Go operational core, which performs polygon audience selection, alert outbox delivery, staff notification, escalation, navigation, and transactional audit writes."
        >
          <defs>
            <marker
              id="ll-arrow"
              viewBox="0 0 8 8"
              refX="7"
              refY="4"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 0 0 L 8 4 L 0 8 z" fill="var(--text-faint)" />
            </marker>
          </defs>

          {/* Evidence inputs */}
          <g>
            <rect
              x="10"
              y="30"
              width="160"
              height="250"
              rx="2"
              fill="var(--surface-2)"
              stroke="var(--text-muted)"
              strokeWidth="1"
            />
            <text
              x="90"
              y="52"
              textAnchor="middle"
              fill="var(--text)"
              fontSize="11"
              fontFamily="var(--font-geist-mono)"
              fontWeight="600"
            >
              FLOOD EVIDENCE
            </text>

            {[
              { y: 72, label: "AI flood zones" },
              { y: 112, label: "Verified reports" },
              { y: 152, label: "Shelter strain" },
              { y: 192, label: "Population + terrain" },
            ].map((item) => (
              <g key={item.label}>
                <rect
                  x="25"
                  y={item.y}
                  width="130"
                  height="30"
                  rx="2"
                  fill="var(--surface)"
                  stroke="var(--text-muted)"
                  strokeWidth="1"
                />
                <text
                  x="90"
                  y={item.y + 19}
                  textAnchor="middle"
                  fill="var(--text-muted)"
                  fontSize="10"
                  fontFamily="var(--font-geist-mono)"
                >
                  {item.label}
                </text>
              </g>
            ))}

            <text
              x="90"
              y="258"
              textAnchor="middle"
              fill="var(--text-faint)"
              fontSize="9"
              fontFamily="var(--font-geist-mono)"
            >
              Shared PostGIS schema
            </text>
          </g>

          {/* Orchestrator */}
          <g>
            <rect
              x="210"
              y="30"
              width="220"
              height="250"
              rx="2"
              fill="var(--surface-2)"
              stroke="#1A56DB"
              strokeWidth="1"
            />
            <text
              x="320"
              y="52"
              textAnchor="middle"
              fill="var(--text)"
              fontSize="11"
              fontFamily="var(--font-geist-mono)"
              fontWeight="600"
            >
              PYTHON ORCHESTRATOR
            </text>

            {[
              { y: 72, label: "Supervisor · 60s cycle", color: "#1A56DB" },
              {
                y: 112,
                label: "Surveillance · risk state",
                color: "var(--telemetry-cyan)",
              },
              { y: 152, label: "Signal handoff + retries", color: "#1A56DB" },
              {
                y: 192,
                label: "Chat / IVR / admin APIs",
                color: "var(--telemetry-cyan)",
              },
            ].map((item) => (
              <g key={item.label}>
                <rect
                  x="226"
                  y={item.y}
                  width="188"
                  height="30"
                  rx="2"
                  fill="var(--surface)"
                  stroke={item.color}
                  strokeWidth="1"
                />
                <text
                  x="320"
                  y={item.y + 19}
                  textAnchor="middle"
                  fill={item.color}
                  fontSize="10"
                  fontFamily="var(--font-geist-mono)"
                  fontWeight="600"
                >
                  {item.label}
                </text>
              </g>
            ))}

            <text
              x="320"
              y="258"
              textAnchor="middle"
              fill="var(--text-faint)"
              fontSize="9"
              fontFamily="var(--font-geist-mono)"
            >
              Reads, scores, signals
            </text>
          </g>

          {/* Go operational core */}
          <g>
            <rect
              x="470"
              y="30"
              width="280"
              height="250"
              rx="2"
              fill="var(--surface-2)"
              stroke="var(--text-muted)"
              strokeWidth="1"
            />
            <text
              x="610"
              y="52"
              textAnchor="middle"
              fill="var(--text)"
              fontSize="11"
              fontFamily="var(--font-geist-mono)"
              fontWeight="600"
            >
              GO OPERATIONAL CORE
            </text>

            {[
              { y: 72, label: "Polygon audience query" },
              { y: 112, label: "Alert outbox + staff notice" },
              { y: 152, label: "Escalation + navigation" },
              { y: 192, label: "Transactional writes / audit" },
            ].map((item) => (
              <g key={item.label}>
                <rect
                  x="486"
                  y={item.y}
                  width="248"
                  height="30"
                  rx="2"
                  fill="var(--surface)"
                  stroke="var(--text-muted)"
                  strokeWidth="1"
                />
                <text
                  x="610"
                  y={item.y + 19}
                  textAnchor="middle"
                  fill="var(--text-muted)"
                  fontSize="10"
                  fontFamily="var(--font-geist-mono)"
                >
                  {item.label}
                </text>
              </g>
            ))}

            <text
              x="610"
              y="258"
              textAnchor="middle"
              fill="var(--text-faint)"
              fontSize="9"
              fontFamily="var(--font-geist-mono)"
            >
              Owns citizen-facing action
            </text>
          </g>

          {/* Evidence to orchestrator */}
          <path
            d="M 170 155 L 204 155"
            stroke="var(--text-faint)"
            strokeWidth="1.5"
            markerEnd="url(#ll-arrow)"
          />

          {/* Signal handoff */}
          <path
            d="M 430 155 L 464 155"
            stroke="var(--text-faint)"
            strokeWidth="1.5"
            markerEnd="url(#ll-arrow)"
          />
          <text
            x="447"
            y="145"
            textAnchor="middle"
            fill="var(--text-faint)"
            fontSize="8"
            fontFamily="var(--font-geist-mono)"
          >
            signals
          </text>

          {/* Orchestrator to interfaces */}
          <path
            d="M 320 280 L 320 308"
            stroke="var(--text-faint)"
            strokeWidth="1.5"
            markerEnd="url(#ll-arrow)"
          />

          {/* Citizen interfaces */}
          <g>
            <rect
              x="210"
              y="314"
              width="220"
              height="62"
              rx="2"
              fill="var(--surface-2)"
              stroke="var(--text-muted)"
              strokeWidth="1"
            />
            <text
              x="320"
              y="331"
              textAnchor="middle"
              fill="var(--text-faint)"
              fontSize="9"
              fontFamily="var(--font-geist-mono)"
            >
              CITIZEN INTERFACES
            </text>
            <rect
              x="224"
              y="339"
              width="94"
              height="25"
              rx="2"
              fill="var(--surface)"
              stroke="#1A56DB"
              strokeWidth="1"
            />
            <text
              x="271"
              y="355"
              textAnchor="middle"
              fill="#1A56DB"
              fontSize="9"
              fontFamily="var(--font-geist-mono)"
              fontWeight="600"
            >
              Gemini chat
            </text>
            <rect
              x="326"
              y="339"
              width="90"
              height="25"
              rx="2"
              fill="var(--surface)"
              stroke="var(--telemetry-cyan)"
              strokeWidth="1"
            />
            <text
              x="371"
              y="355"
              textAnchor="middle"
              fill="var(--telemetry-cyan)"
              fontSize="9"
              fontFamily="var(--font-geist-mono)"
              fontWeight="600"
            >
              Twilio IVR
            </text>
          </g>
        </svg>
      </div>

      <figcaption className="mt-3 pt-2.5 border-t hairline-t font-mono text-[11px] text-text-faint">
        Figure 2: LittleLife separates prediction from action. The Python
        orchestrator reads the shared schema and emits boundary-crossing
        signals; the Go core owns polygon audience selection, alert delivery,
        staff notification, escalation, routing, and transactional writes.
      </figcaption>
    </figure>
  );
}
