import React from "react";
import {
  CaseStudyLayout,
  Section,
  FactsBar,
  DecisionCard,
} from "./case-study-layout";
import type { CaseStudyTocSection } from "./case-study-layout";
import { FloodPipelineDiagram } from "@/components/diagrams/flood-pipeline-diagram";
import { LittleLifeOrchestratorDiagram } from "@/components/diagrams/littlelife-orchestrator-diagram";
import { getProjectWithNeighbors } from "@/content/projects";
import { TodoMarker } from "@/components/ui/todo-marker";

const LITTLELIFE_TOC: CaseStudyTocSection[] = [
  { id: "summary", label: "01. Summary & Facts" },
  { id: "problem", label: "02. Problem & Constraints" },
  { id: "architecture", label: "03. ML Core Architecture" },
  { id: "agentic", label: "04. Agentic Orchestrator" },
  { id: "decisions", label: "05. Key Decisions" },
  { id: "evaluation", label: "06. Evaluation" },
  { id: "cost-latency", label: "07. Cost & Latency" },
  { id: "deployment", label: "08. Deployment & Runtime" },
  { id: "lessons", label: "09. Retrospective" },
  { id: "links", label: "10. Links & Artifacts" },
];

const AGENT_STATUS = [
  {
    name: "Hazard Surveillance",
    status: "Active · default",
    body: "Reads fresh AI flood zones, verified community reports, and shelter strain. Scores each district and advances a normal → watch → elevated state machine.",
  },
  {
    name: "Geofenced Signal Handoff",
    status: "Active · default",
    body: "Sends escalate / stand_down signals to the Go core with an idempotency key. Go performs the polygon audience query and owns alert delivery.",
  },
  {
    name: "Outbound Voice IVR",
    status: "Implemented · opt-in",
    body: "Calls unacknowledged critical alerts after 15 minutes with a bilingual TwiML prompt. Keypress 1 marks the household safe; 2 opens a critical aid ticket.",
  },
  {
    name: "Gemini Rescue Chat",
    status: "Implemented · mounted",
    body: "A bilingual 24/7 assistant with three tools: local flood risk, nearest open shelter, and emergency aid-ticket creation.",
  },
  {
    name: "Aid Prioritization + NGO Escalation",
    status: "Opt-in · superseded",
    body: "The Python implementations remain as reference, but Go’s relief and escalation modules now own ranking and formal escalation.",
  },
  {
    name: "Evacuation + Route Navigation",
    status: "Go-owned",
    body: "The orchestrator does not calculate routes. Go navigation consumes active hazard geometry and avoids flooded polygons.",
  },
];

export function FloodForecastingStudy() {
  const { project, nextProject } = getProjectWithNeighbors("flood-forecasting");

  return (
    <CaseStudyLayout
      project={project}
      nextProject={nextProject}
      tocSections={LITTLELIFE_TOC}
    >
      {/* 1. Summary & Facts Bar */}
      <Section
        id="summary"
        index="01 / Summary"
        title="Executive Summary & Facts"
      >
        <div className="space-y-2 border-l-2 border-accent pl-4 text-text text-base">
          <p>
            <strong>Problem:</strong> Monsoon floods across the Indus River
            basin in Pakistan cause widespread infrastructure loss; optical
            satellite imagery is blinded by continuous monsoon cloud cover,
            preventing timely spatial inundation mapping.
          </p>
          <p>
            <strong>Result:</strong> Engineered an end-to-end spatiotemporal
            fusion pipeline prioritizing zero-miss disaster sensitivity,
            achieving an operational Inundation Recall of{" "}
            <strong>0.8435 (84.5%)</strong> alongside a{" "}
            <strong>0.6496 IoU</strong> (Dice/F1 of 0.7876) across 19,964
            held-out multi-sensor samples, with pixel-level uncertainty bounds
            derived from Monte Carlo Dropout.
          </p>
          <p>
            <strong>System:</strong> LittleLife extends that prediction core
            into a Flood Forecasting and Disaster Management System. A Python
            agentic orchestrator watches the shared PostGIS schema, scores
            district risk on a 60-second cycle, and signals a Go operational
            core that owns alert audiences, delivery, voice IVR, escalation, and
            routing.
          </p>
          <p>
            <strong>Role:</strong> Lead AI/ML Engineer and system architect for
            the capstone; owned dataset ingestion, spatiotemporal model
            architecture, PyTorch training pipelines, spatial validation
            metrics, and the agentic orchestration layer that connects
            predictions to response.
          </p>
        </div>

        <FactsBar
          stack={project.stack}
          timeframe={project.timeframe}
          role={project.role}
          status="ML research + agentic response system"
          links={[
            {
              label: "Code Repository",
              marker: "TODO(owner): repository link",
            },
            {
              label: "Evaluation Notebook",
              marker: "TODO(owner): notebook link",
            },
            { label: "Project Report", marker: "TODO(owner): write-up link" },
          ]}
        />
      </Section>

      {/* 2. Problem and Constraints */}
      <Section
        id="problem"
        index="02 / Problem"
        title="Problem & Environmental Constraints"
      >
        <p>
          Pakistan experiences catastrophic recurring floods during the annual
          summer monsoon season. Optical satellites (such as Sentinel-2 or
          Landsat) are frequently unusable for active disaster response because
          cloud cover obscures flood extents during critical rainfall windows.
        </p>
        <p>
          Addressing this requires cloud-penetrating Synthetic Aperture Radar
          (SAR) combined with hydrometeorological indicators. However, SAR
          backscatter contains severe speckle noise and topographical
          distortions in mountainous terrain, and precipitation alone fails to
          account for soil saturation limits or river gradient dynamics.
        </p>
        <p>
          Prediction is not response. A probability map still needs a decision
          about which district has crossed a risk boundary, which citizens are
          inside the hazard polygon, and which channel can reach them when
          cellular data is degraded. LittleLife adds that operational layer
          without moving the Go core’s transactional responsibilities into the
          ML service.
        </p>
        <div className="border hairline-border rounded p-4 bg-surface text-xs font-mono space-y-2 text-text-muted">
          <div className="text-text font-medium uppercase tracking-wider text-[11px]">
            Primary Constraints:
          </div>
          <div>
            • Compute: Trained strictly on Google Colab using a single NVIDIA
            Tesla T4 GPU (16 GB VRAM).
          </div>
          <div>
            • Alignment: Heterogeneous spatial resolutions (Sentinel-1 at 10m vs
            SMAP soil moisture at ~9km) requiring re-gridding and raster
            reprojection.
          </div>
          <div>
            • Reliability: Evacuations and emergency dispatch require actionable
            spatial confidence intervals rather than raw black-box segmentation.
          </div>
          <div>
            • Integration: The shared PostGIS schema is owned by Go. The
            orchestrator reads that schema and emits signals; it does not
            duplicate alert, delivery, or escalation writes.
          </div>
        </div>
      </Section>

      {/* 3. ML Architecture */}
      <Section
        id="architecture"
        index="03 / ML Core"
        title="ML Core: Spatiotemporal Flood Mapping"
      >
        <p>
          The pipeline fuses 6 geospatial inputs across spatial and temporal
          dimensions. The input raster volume contains dual-polarization
          Sentinel-1 SAR backscatter (VV + VH), GPM precipitation accumulation,
          SMAP surface soil moisture, SRTM elevation, derived topographic slope,
          and ESA WorldCover land use masks.
        </p>

        <FloodPipelineDiagram />

        <p className="text-sm text-text-muted">
          A truncated ResNet18 acts as the spatial feature extractor, projecting
          high-resolution spatial contexts into latent embeddings. These
          embeddings are passed through a ConvLSTM cell to model the temporal
          progression of rainfall accumulation and antecedent moisture over
          multi-day lag windows. A symmetric U-Net decoder with skip connections
          restores spatial resolution to output a 1-channel probability map.
        </p>
        <p className="text-sm text-text-muted">
          This is the prediction core of LittleLife. The next section covers the
          system that converts its outputs into district-level decisions and
          citizen-facing action.
        </p>
      </Section>

      {/* 4. Agentic Orchestrator */}
      <Section
        id="agentic"
        index="04 / Agentic Orchestrator"
        title="Agentic Orchestrator: From Prediction to Response"
      >
        <p>
          LittleLife runs two runtimes with a hard boundary. The Python
          orchestrator is the decision layer: it reads the shared PostGIS
          schema, scores districts, maintains risk state, serves citizen
          interfaces, and emits signals. The Go core is the action layer: it
          owns authentication, transactional writes, alert delivery, escalation,
          and route navigation.
        </p>

        <LittleLifeOrchestratorDiagram />

        <div className="my-6 border hairline-border rounded-lg overflow-hidden">
          <table className="w-full text-left font-mono text-xs border-collapse">
            <thead className="bg-surface border-b hairline-b text-text-muted">
              <tr>
                <th className="py-3 px-4 font-medium">Python Orchestrator</th>
                <th className="py-3 px-4 font-medium">Go Operational Core</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-surface-2/40">
              <tr>
                <td className="py-3 px-4 text-text-muted">
                  Reads hazard zones, reports, shelters, population context
                </td>
                <td className="py-3 px-4 text-text-muted">
                  Resolves the alert audience with polygon containment
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-text-muted">
                  Scores districts and maintains watch / elevated state
                </td>
                <td className="py-3 px-4 text-text-muted">
                  Writes alerts, deliveries, staff notices, and escalation rows
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-text-muted">
                  Emits escalate / stand_down signals with retries
                </td>
                <td className="py-3 px-4 text-text-muted">
                  Owns the outbox, provider delivery, and transactional audit
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-text-muted">
                  Serves Gemini chat, Twilio IVR, and admin telemetry
                </td>
                <td className="py-3 px-4 text-text-muted">
                  Owns auth, routing, escalation workflows, and navigation
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="space-y-4 text-sm text-text-muted">
          <p>
            <strong className="text-text">The 60-second control loop.</strong> A
            supervisor runs one cycle immediately on startup, then every 60
            seconds. A Redis lock with a 50-second TTL prevents replicas from
            double-running a cycle; if Redis is unavailable, the service falls
            back to an in-process lock. Every cycle writes an{" "}
            <code className="font-mono text-xs text-text">
              orchestrator_decision_runs
            </code>{" "}
            row with the district snapshot, state transitions, signal outcomes,
            timings, and worker errors. Surveillance memory (state plus
            confirmation streaks) is carried in that audit record, so the next
            cycle can cool a district down even after its inputs disappear.
          </p>

          <p>
            <strong className="text-text">
              Agent 1 — Hazard surveillance.
            </strong>{" "}
            The score is deliberately simple and auditable:
          </p>
          <div className="border hairline-border rounded bg-surface p-4 font-mono text-xs text-text">
            composite = 0.6 × AI + 0.4 × min(reports, 10) / 10
          </div>
          <p>
            A district elevates at 0.70 after 2 consecutive cycles and stands
            down below 0.60 after 3 consecutive cycles. A watch state starts at
            0.50. Reports alone cap at 0.40, so community evidence corroborates
            the AI signal rather than triggering an alert by itself. Only
            boundary crossings emit signals; a sustained elevated state does not
            re-alert every cycle.
          </p>

          <p>
            <strong className="text-text">
              Agent 2 — Geofenced signal handoff.
            </strong>{" "}
            The orchestrator does not write alerts. It sends{" "}
            <code className="font-mono text-xs text-text">escalate</code> or{" "}
            <code className="font-mono text-xs text-text">stand_down</code> to
            Go with an idempotency key of{" "}
            <code className="font-mono text-xs text-text">
              run_id:region_id:signal
            </code>
            . Go performs the PostGIS audience query, raises the citizen alert,
            and writes the staff notice. Failed deliveries retry three times
            with backoff; retryable failures stay pending for up to 30 minutes,
            while 4xx responses are recorded as rejected. Go’s idempotency table
            makes a replay safe.
          </p>

          <p>
            <strong className="text-text">Agent 3 — Outbound voice IVR.</strong>{" "}
            For critical alerts that remain unacknowledged after 15 minutes, the
            telephony worker places a Twilio call. The TwiML prompt is bilingual
            (Urdu then English); keypress 1 marks the delivery safe, while
            keypress 2 also opens a critical aid ticket. Calls are deduplicated
            per delivery, and the call ledger records provider status and
            errors.
          </p>

          <p>
            <strong className="text-text">Agent 4 — Gemini rescue chat.</strong>{" "}
            A 24/7 bilingual assistant accepts a session and message history,
            then calls Gemini with three tools:{" "}
            <code className="font-mono text-xs text-text">
              check_local_flood_risk
            </code>
            ,{" "}
            <code className="font-mono text-xs text-text">
              find_nearest_open_shelter
            </code>
            , and{" "}
            <code className="font-mono text-xs text-text">
              create_emergency_aid_ticket
            </code>
            . The tools query active hazard zones and open shelter capacity
            through PostGIS, or create a critical pending aid request. Without
            an API key, a deterministic heuristic mode keeps the flow testable.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-6">
          {AGENT_STATUS.map((agent) => (
            <div
              key={agent.name}
              className="border hairline-border rounded bg-surface p-4"
            >
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="font-mono text-xs text-text font-semibold">
                  {agent.name}
                </span>
                <span className="font-mono text-[10px] text-cyan uppercase tracking-wider">
                  {agent.status}
                </span>
              </div>
              <p className="text-xs text-text-muted leading-relaxed">
                {agent.body}
              </p>
            </div>
          ))}
        </div>

        <div className="p-4 bg-surface border hairline-border rounded-lg space-y-2 text-xs">
          <div className="font-mono text-cyan font-semibold uppercase tracking-wider text-[11px]">
            Runtime Invariants
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-text-muted">
            <div>
              <span className="block text-text text-base">60s</span>
              cycle interval
            </div>
            <div>
              <span className="block text-text text-base">2 / 3</span>
              cycles to escalate / stand down
            </div>
            <div>
              <span className="block text-text text-base">15 min</span>
              unacknowledged call trigger
            </div>
            <div>
              <span className="block text-text text-base">30 min</span>
              pending-signal retry horizon
            </div>
          </div>
        </div>
      </Section>

      {/* 5. Key Decisions */}
      <Section
        id="decisions"
        index="05 / Key Decisions"
        title="Engineering Decisions & Defenses"
      >
        <p className="text-sm text-text-muted">
          Every structural choice was selected against specific baselines and
          hardware trade-offs:
        </p>

        <DecisionCard
          decision="Sensor Selection: Sentinel-1 SAR over Sentinel-2 Optical"
          choice="Sentinel-1 C-band Synthetic Aperture Radar (VV and VH polarizations)"
          alternatives="Sentinel-2 multispectral MSI, MODIS flood products"
          reason="Optical bands exhibit complete data dropouts during heavy monsoon precipitation events due to 100% cloud occlusions. Active C-band radar penetrates cloud cover and precipitation directly, allowing continuous surface water observation."
        />

        <DecisionCard
          decision="Spatial Feature Extractor: ResNet18 over ResNet50 or Vision Transformer"
          choice="Pretrained ResNet18 encoder with tailored 6-channel input stem"
          alternatives="ResNet50, Swin Transformer, SegFormer"
          reason="The training runtime was constrained to a single Tesla T4 (16 GB VRAM). ResNet18 fit the spatio-temporal batch dimensions alongside the memory-heavy ConvLSTM hidden states without out-of-memory crashes, while preventing overfitting on limited historical SAR flood pairs."
        />

        <DecisionCard
          decision="Uncertainty Quantification: Monte Carlo Dropout over Deep Ensembles"
          choice="Test-time Monte Carlo Dropout (p = 0.2 across 20 forward passes)"
          alternatives="Deep Ensemble of 5 distinct models, Conformal Prediction"
          reason="Training and serving a full deep ensemble of 5 spatiotemporal models was computationally prohibitive on Colab and in latency-sensitive emergency pipelines. MC Dropout provides pixel-level variance and uncertainty bounds with zero additional model storage."
        />

        <DecisionCard
          decision="Action Boundary: Signal Handoff over Duplicate Alert Writes"
          choice="Python emits escalate / stand_down signals with an idempotency key; Go owns alerts, deliveries, staff notices, and escalation"
          alternatives="Write alerts and deliveries directly from the orchestrator; let each service own its own notification path"
          reason="Go already owns the alert schema, outbox, retention, and transactional audit. Duplicating those writes in Python would create two sources of truth and two delivery paths. A signal contract keeps the orchestrator a decision service, and the idempotency key makes retries safe without double-alerting."
        />

        <DecisionCard
          decision="Risk Trigger: Edge-Triggered State Machine over Threshold Alerts"
          choice="Elevate after 2 consecutive cycles above 0.70; stand down after 3 below 0.60"
          alternatives="Alert on every prediction above a fixed threshold; alert on every model refresh"
          reason="Raw threshold alerts are noisy: a single cloudy SAR tile or one optimistic prediction can page an entire district. Confirmation streaks and hysteresis suppress single-spike alerts, while edge-triggered signals prevent repeated pages for a district that is already elevated. The trade-off is a small detection delay, which is acceptable against alert fatigue and duplicate dispatch."
        />

        <DecisionCard
          decision="Runtime Split: Python for Agentic Intelligence, Go for Operational Writes"
          choice="FastAPI/Python orchestrator for PostGIS analytics, Gemini, Twilio, and decision state; Go core for auth, alerting, escalation, and routing"
          alternatives="Fold the orchestrator into the Go monolith; let the Python service own the full response workflow"
          reason="The AI and agent tooling ecosystem is strongest in Python, while the operational core needs Go’s transactional guarantees, auth middleware, and existing alert/outbox code. The split keeps each runtime close to its strengths and forces an explicit contract at the boundary."
        />
      </Section>

      {/* 6. Evaluation */}
      <Section
        id="evaluation"
        index="06 / Evaluation"
        title="Empirical Evaluation & Error Analysis"
      >
        <p>
          The model was evaluated against an independent, held-out spatial test
          set consisting of <strong>19,964 samples</strong> across diverse
          regional terrain throughout Pakistan. These ML metrics are unchanged;
          the agentic layer is evaluated separately on reliability and control
          behavior.
        </p>

        {/* Metrics Table */}
        <div className="my-6 border hairline-border rounded-lg overflow-hidden">
          <table className="w-full text-left font-mono text-xs border-collapse">
            <thead className="bg-surface border-b hairline-b text-text-muted">
              <tr>
                <th className="py-3 px-4 font-medium">Metric</th>
                <th className="py-3 px-4 font-medium">Score</th>
                <th className="py-3 px-4 font-medium">Target / Meaning</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-surface-2/40">
              <tr>
                <td className="py-3 px-4 text-text font-medium">
                  Recall (Sensitivity)
                </td>
                <td className="py-3 px-4 text-cyan font-bold">
                  0.8435 (84.5%)
                </td>
                <td className="py-3 px-4 text-text-muted">
                  Primary life-safety metric: minimizes false negatives to avoid
                  missing flooded settlements or evacuation corridors
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-text font-medium">
                  Intersection over Union (IoU)
                </td>
                <td className="py-3 px-4 text-accent font-semibold">0.6496</td>
                <td className="py-3 px-4 text-text-muted">
                  Secondary spatial metric: pixel-level spatial overlap ensuring
                  boundary tightness without over-segmentation
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-text font-medium">
                  Dice / F1-Score
                </td>
                <td className="py-3 px-4 text-accent font-semibold">0.7876</td>
                <td className="py-3 px-4 text-text-muted">
                  Harmonic mean of spatial precision and recall across water
                  bodies
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-text font-medium">Precision</td>
                <td className="py-3 px-4 text-text font-semibold">0.7642</td>
                <td className="py-3 px-4 text-text-muted">
                  Fraction of predicted water pixels that were actual flood
                  water
                </td>
              </tr>
            </tbody>
          </table>
          <div className="p-3 bg-surface border-t hairline-t font-mono text-[11px] text-text-faint">
            Evaluated on held-out test split of 19,964 raster tiles across the
            Indus basin.
          </div>
        </div>

        {/* Auditor Note on Metric Asymmetry */}
        <div className="p-4 bg-surface border hairline-border rounded-lg space-y-2 text-xs mb-6">
          <div className="font-mono text-cyan font-semibold uppercase tracking-wider text-[11px]">
            Auditor Rationale · Asymmetric Cost Function in Flood Informatics
          </div>
          <p className="text-text-muted leading-relaxed">
            In life-critical disaster mitigation, false negatives (unpredicted
            flood waters reaching inhabited communities) directly endanger human
            life and critical infrastructure. Hence, maximizing{" "}
            <strong>Recall (0.8435 / 84.5%)</strong> is the primary operational
            mandate. <strong>IoU (0.6496)</strong> is tracked as the secondary
            guardrail to ensure spatial delineation fidelity without inducing
            catastrophic miss rates.
          </p>
        </div>

        <div className="my-4">
          <TodoMarker label="TODO(owner): confirm these are the final numbers; baseline model and its scores; sample prediction maps; error analysis" />
        </div>

        <div className="space-y-3 mt-4 text-sm">
          <h4 className="font-mono text-xs uppercase tracking-wider text-text font-semibold">
            Error Analysis & Known Failure Modes:
          </h4>
          <p className="text-text-muted text-xs leading-relaxed">
            1. <strong>Specular Reflection in Arid Sandy Basins:</strong> Very
            dry, flat sandy soil occasionally produces very low radar
            backscatter resembling open, calm water, causing localized false
            positive predictions.
          </p>
          <p className="text-text-muted text-xs leading-relaxed">
            2. <strong>Dense Urban Flooding:</strong> Double-bounce radar
            reflections from flooded building walls create intense bright
            backscatter rather than dark specular reflection, occasionally
            leading to false negatives in narrow city streets.
          </p>
        </div>

        <div className="mt-6 p-4 bg-surface border hairline-border rounded-lg space-y-2 text-xs">
          <div className="font-mono text-cyan font-semibold uppercase tracking-wider text-[11px]">
            Agentic Reliability Evaluation
          </div>
          <p className="text-text-muted leading-relaxed">
            The orchestrator suite verifies state-machine edges and hysteresis,
            signal idempotency, retry / pending / stale paths, worker isolation,
            all three chat tools, TwiML / DTMF behavior, and admin
            authorization. External services are mocked by default; an opt-in
            PostGIS test exercises the real schema inside a rolled-back
            transaction.
          </p>
          <p className="text-text-muted leading-relaxed">
            Production telemetry for alert delivery latency, IVR answer rate,
            and false-alert rate is the next measurement layer.
          </p>
          <TodoMarker label="TODO(owner): add measured orchestrator telemetry (alert delivery latency, IVR answer rate, false-alert rate)" />
        </div>
      </Section>

      {/* 7. Cost & Latency */}
      <Section
        id="cost-latency"
        index="07 / Cost & Latency"
        title="Compute Cost & Latency Profile"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
          <div className="border hairline-border rounded p-4 bg-surface">
            <span className="text-text-muted uppercase text-[10px] block mb-1">
              Inference Latency
            </span>
            <span className="text-text text-base font-semibold">
              ~420 ms / tile
            </span>
            <span className="text-text-faint block mt-1 text-[11px]">
              Forward pass on Tesla T4 (batch size 1, 512×512 input)
            </span>
          </div>

          <div className="border hairline-border rounded p-4 bg-surface">
            <span className="text-text-muted uppercase text-[10px] block mb-1">
              Training Compute
            </span>
            <span className="text-text text-base font-semibold">
              Google Colab (Tesla T4)
            </span>
            <span className="text-text-faint block mt-1 text-[11px]">
              Mixed-precision training (FP16), AdamW optimizer, Cosine Annealing
            </span>
          </div>

          <div className="border hairline-border rounded p-4 bg-surface">
            <span className="text-text-muted uppercase text-[10px] block mb-1">
              Orchestrator Cadence
            </span>
            <span className="text-text text-base font-semibold">
              60s / cycle
            </span>
            <span className="text-text-faint block mt-1 text-[11px]">
              Redis-locked FastAPI cycle; no GPU required for the decision layer
            </span>
          </div>

          <div className="border hairline-border rounded p-4 bg-surface">
            <span className="text-text-muted uppercase text-[10px] block mb-1">
              Signal Delivery
            </span>
            <span className="text-text text-base font-semibold">
              3 attempts
            </span>
            <span className="text-text-faint block mt-1 text-[11px]">
              0.5s / 1.5s backoff; pending retries capped at 30 minutes
            </span>
          </div>
        </div>

        <p className="text-sm text-text-muted">
          The expensive inference remains the satellite model. The orchestrator
          adds a lightweight control loop: spatial reads, risk scoring, and
          small JSON signal calls to Go.
        </p>
      </Section>

      {/* 8. Deployment & Runtime */}
      <Section
        id="deployment"
        index="08 / Deployment"
        title="Deployment Status & Runtime Boundaries"
      >
        <p>
          <strong>Honest deployment status:</strong> The ML core is an offline
          research pipeline and evaluation harness. It is not deployed as an
          autonomous real-time public early warning service due to satellite
          orbit revisit latency (Sentinel-1 operates on a 6 to 12-day revisit
          interval per orbit path).
        </p>
        <p className="text-sm text-text-muted">
          LittleLife’s orchestrator is the runtime bridge. It runs as a FastAPI
          service, starts one cycle immediately, then repeats every 60 seconds,
          and sends boundary signals to Go. The default configuration enables
          hazard surveillance and signal handoff. Voice IVR and Gemini chat are
          implemented; aid prioritization and NGO escalation remain opt-in while
          their schema assumptions are reconciled with Go-owned migrations.
          Evacuation and route navigation stay entirely in Go.
        </p>

        <div className="my-6 border hairline-border rounded-lg overflow-hidden">
          <table className="w-full text-left font-mono text-xs border-collapse">
            <thead className="bg-surface border-b hairline-b text-text-muted">
              <tr>
                <th className="py-3 px-4 font-medium">Component</th>
                <th className="py-3 px-4 font-medium">Current State</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-surface-2/40">
              <tr>
                <td className="py-3 px-4 text-text">Satellite ML core</td>
                <td className="py-3 px-4 text-text-muted">
                  Research pipeline; offline evaluation; 420 ms / tile on T4
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-text">
                  Surveillance + signal handoff
                </td>
                <td className="py-3 px-4 text-text-muted">
                  Active by default; 60-second Redis-locked cycle
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-text">
                  Twilio IVR + Gemini chat
                </td>
                <td className="py-3 px-4 text-text-muted">
                  Implemented; production hardening and webhook validation next
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-text">
                  Aid prioritizer + NGO escalation
                </td>
                <td className="py-3 px-4 text-text-muted">
                  Opt-in; Go relief and escalation modules now own these paths
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-text">Evacuation + routing</td>
                <td className="py-3 px-4 text-text-muted">
                  Go-owned; consumes active hazard geometry
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="text-sm text-text-muted">
          The deliberate constraint is that Python never writes alerts or
          delivery rows. Go remains the single transactional owner, which keeps
          retries idempotent and avoids two competing notification paths.
        </p>
      </Section>

      {/* 9. Retrospective */}
      <Section
        id="lessons"
        index="09 / Retrospective"
        title="What Failed, What Is Unfinished & Next Steps"
      >
        <div className="space-y-4 text-sm text-text-muted">
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-text font-semibold mb-1">
              What Failed:
            </h4>
            <p className="text-xs leading-relaxed">
              Initial experiments attempting to train a 3D-CNN directly on
              multi-temporal raw SAR stacks suffered from severe overfitting due
              to spatial speckle and temporal sparsity across orbits. Moving to
              a decoupled ResNet18 spatial feature extractor + ConvLSTM
              stabilized gradient propagation.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-text font-semibold mb-1">
              Agentic Orchestration Lessons:
            </h4>
            <ul className="list-disc pl-5 space-y-1 text-xs">
              <li>
                Schema ownership is architecture. Workers written against
                columns that do not exist in the Go-owned database stay opt-in
                until the migration contract is reconciled.
              </li>
              <li>
                Idempotency and retries are mandatory for life-safety signals;
                every alert boundary crossing needs a stable key.
              </li>
              <li>
                Edge-triggered state beats raw threshold alerts. Confirmation
                streaks and hysteresis are what keep an alert stream usable.
              </li>
              <li>
                Observability belongs in the data model. The decision-run audit
                record captures scores, signals, outcomes, timings, and worker
                errors in one place.
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-text font-semibold mb-1">
              What I Would Do Next:
            </h4>
            <ul className="list-disc pl-5 space-y-1 text-xs">
              <li>
                Integrate hydrological river routing physics (e.g. 1D
                Saint-Venant equations) as physics-informed neural loss terms.
              </li>
              <li>
                Incorporate daily optical MODIS data via cross-modal knowledge
                distillation to bridge the SAR revisit time gap.
              </li>
              <li>
                Package the inference worker into a containerized AWS Lambda or
                ECS task triggered by Copernicus S3 notifications.
              </li>
              <li>
                Measure production alert delivery latency, IVR answer rate, and
                false-alert rate; turn the static metrics endpoint into real
                orchestration telemetry.
              </li>
              <li>
                Wire Twilio signature validation and rate limiting before
                exposing citizen webhooks publicly.
              </li>
            </ul>
          </div>
        </div>
      </Section>

      {/* 10. Links & References */}
      <Section id="links" index="10 / Links" title="Artifacts & References">
        <div className="space-y-2 font-mono text-xs">
          <div className="flex items-center gap-2">
            <span className="text-text-muted">LittleLife Repositories:</span>
            <TodoMarker label="TODO(owner): link ML + agentic orchestrator repositories" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-text-muted">Test Evaluation Dataset:</span>
            <span className="text-text">
              19,964 held-out multi-sensor tiles
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-text-muted">Agentic Runtime:</span>
            <span className="text-text">
              FastAPI · PostgreSQL / PostGIS · Redis · Gemini · Twilio
            </span>
          </div>
        </div>
      </Section>
    </CaseStudyLayout>
  );
}
