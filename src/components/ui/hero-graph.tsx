"use client";

import { useEffect, useRef } from "react";

type Palette = {
  node: string;
  edge: string;
  focus: string;
  hub: string;
  light: boolean;
};

type GraphNode = {
  cluster: number;
  x: number;
  y: number;
  size: number;
  alpha: number;
};

type GraphEdge = {
  a: number;
  b: number;
};

type ClusterDef = {
  label: string;
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  count: number;
  seed: number;
};

type PointerState = {
  x: number;
  y: number;
  active: boolean;
};

type Hub = {
  x: number;
  y: number;
};

const TAU = Math.PI * 2;

const CLUSTERS: ClusterDef[] = [
  {
    label: "agents",
    cx: 0.17,
    cy: 0.27,
    rx: 0.13,
    ry: 0.17,
    count: 13,
    seed: 11,
  },
  {
    label: "retrieval",
    cx: 0.69,
    cy: 0.22,
    rx: 0.22,
    ry: 0.16,
    count: 15,
    seed: 23,
  },
  {
    label: "fine-tuning",
    cx: 0.3,
    cy: 0.73,
    rx: 0.21,
    ry: 0.16,
    count: 15,
    seed: 37,
  },
  {
    label: "evaluation",
    cx: 0.71,
    cy: 0.74,
    rx: 0.2,
    ry: 0.19,
    count: 15,
    seed: 53,
  },
];

function mulberry32(seed: number) {
  let value = seed >>> 0;
  return () => {
    value |= 0;
    value = (value + 0x6d2b79f5) | 0;
    let result = Math.imul(value ^ (value >>> 15), 1 | value);
    result =
      (result + Math.imul(result ^ (result >>> 7), 61 | result)) ^ result;
    return ((result ^ (result >>> 14)) >>> 0) / 4294967296;
  };
}

function buildGraph() {
  const nodes: GraphNode[] = [];
  const edges: GraphEdge[] = [];
  const edgeKeys = new Set<string>();
  const clusterIndices: number[][] = [];

  const addEdge = (a: number, b: number) => {
    if (a === b) return;
    const key = a < b ? `${a}:${b}` : `${b}:${a}`;
    if (edgeKeys.has(key)) return;
    edgeKeys.add(key);
    edges.push({ a, b });
  };

  for (let clusterIndex = 0; clusterIndex < CLUSTERS.length; clusterIndex++) {
    const cluster = CLUSTERS[clusterIndex];
    const random = mulberry32(4200 + cluster.seed * 97);
    const indices: number[] = [];
    let attempts = 0;

    while (indices.length < cluster.count && attempts < 2500) {
      attempts++;
      const angle = random() * TAU;
      const radius = Math.sqrt(random());
      const distortion = 1 + Math.sin(angle * 3 + cluster.seed) * 0.08;
      const x = cluster.cx + Math.cos(angle) * radius * cluster.rx * distortion;
      const y =
        cluster.cy + Math.sin(angle) * radius * cluster.ry * (2 - distortion);

      if (x < 0.03 || x > 0.97 || y < 0.05 || y > 0.95) continue;

      const tooClose = indices.some((other) => {
        const dx = nodes[other].x - x;
        const dy = nodes[other].y - y;
        return dx * dx + dy * dy < 0.032 * 0.032;
      });
      if (tooClose) continue;

      const index = nodes.length;
      nodes.push({
        cluster: clusterIndex,
        x,
        y,
        size: 1.8 + random() * 1.15,
        alpha: 0.38 + random() * 0.24,
      });
      indices.push(index);
    }

    clusterIndices.push(indices);
  }

  for (let clusterIndex = 0; clusterIndex < CLUSTERS.length; clusterIndex++) {
    const indices = clusterIndices[clusterIndex] ?? [];
    const random = mulberry32(9000 + CLUSTERS[clusterIndex].seed * 53);

    for (let index = 0; index < indices.length; index++) {
      const nodeIndex = indices[index];
      const distances = indices
        .filter((other) => other !== nodeIndex)
        .map((other) => {
          const dx = nodes[nodeIndex].x - nodes[other].x;
          const dy = nodes[nodeIndex].y - nodes[other].y;
          return { other, distance: dx * dx + dy * dy };
        })
        .sort((a, b) => a.distance - b.distance);

      const linkCount = nodeIndex % 3 === 0 ? 3 : 2;
      for (let link = 0; link < Math.min(linkCount, distances.length); link++) {
        const target = distances[link];
        if (target) addEdge(nodeIndex, target.other);
      }

      if (distances.length > 4 && random() < 0.16) {
        const extra =
          distances[3 + Math.floor(random() * (distances.length - 3))];
        if (extra) addEdge(nodeIndex, extra.other);
      }
    }
  }

  return { nodes, edges };
}

const GRAPH = buildGraph();
const NODES = GRAPH.nodes;
const EDGES = GRAPH.edges;

function readPalette(): Palette {
  if (typeof window === "undefined") {
    return {
      node: "#8F9CAE",
      edge: "#5A677A",
      focus: "#00D2B4",
      hub: "#FF5C35",
      light: false,
    };
  }

  const root = document.documentElement;
  const styles = window.getComputedStyle(root);
  const read = (name: string, fallback: string) =>
    styles.getPropertyValue(name).trim() || fallback;
  const light = root.classList.contains("light");

  return {
    node: read("--text-muted", "#8F9CAE"),
    edge: light
      ? read("--text-muted", "#475569")
      : read("--text-faint", "#5A677A"),
    focus: read("--telemetry-cyan", "#00D2B4"),
    hub: read("--chart-3", "#FF5C35"),
    light,
  };
}

function drawGraph(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  palette: Palette,
  hub: Hub
) {
  ctx.clearRect(0, 0, width, height);
  if (width === 0 || height === 0) return;

  const hubX = hub.x * width;
  const hubY = hub.y * height;

  ctx.lineCap = "round";
  ctx.strokeStyle = palette.edge;
  ctx.lineWidth = palette.light ? 0.85 : 0.9;
  ctx.globalAlpha = palette.light ? 0.3 : 0.34;

  for (const edge of EDGES) {
    const a = NODES[edge.a];
    const b = NODES[edge.b];
    if (!a || !b) continue;
    ctx.beginPath();
    ctx.moveTo(a.x * width, a.y * height);
    ctx.lineTo(b.x * width, b.y * height);
    ctx.stroke();
  }

  ctx.fillStyle = palette.node;
  for (const node of NODES) {
    ctx.globalAlpha = palette.light ? node.alpha + 0.06 : node.alpha;
    ctx.beginPath();
    ctx.arc(node.x * width, node.y * height, node.size, 0, TAU);
    ctx.fill();
  }

  const ranked = NODES.map((node, index) => {
    const dx = node.x * width - hubX;
    const dy = node.y * height - hubY;
    return { index, distance: Math.hypot(dx, dy) };
  }).sort((a, b) => a.distance - b.distance);

  const selected = ranked.slice(0, 5);
  const farthest = selected[selected.length - 1]?.distance ?? 1;

  ctx.globalAlpha = 0.82;
  ctx.strokeStyle = palette.hub;
  ctx.shadowColor = palette.hub;
  ctx.shadowBlur = 5;
  ctx.lineWidth = 1.25;

  for (const item of selected) {
    const node = NODES[item.index];
    if (!node) continue;
    ctx.beginPath();
    ctx.moveTo(hubX, hubY);
    ctx.lineTo(node.x * width, node.y * height);
    ctx.stroke();
  }

  selected.forEach((item, rank) => {
    const node = NODES[item.index];
    if (!node) return;

    const x = node.x * width;
    const y = node.y * height;
    const proximity = 1 - Math.min(1, item.distance / (farthest + 1));
    const halo = 9 + proximity * 7;

    ctx.shadowBlur = 0;
    ctx.fillStyle = palette.focus;
    ctx.globalAlpha = 0.09;
    ctx.beginPath();
    ctx.arc(x, y, halo, 0, TAU);
    ctx.fill();

    ctx.globalAlpha = 0.32;
    ctx.strokeStyle = palette.focus;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(x, y, halo, 0, TAU);
    ctx.stroke();

    ctx.globalAlpha = 0.96;
    ctx.shadowColor = palette.focus;
    ctx.shadowBlur = 8;
    ctx.fillStyle = palette.focus;
    ctx.beginPath();
    ctx.arc(x, y, 3.2 + (1 - rank / selected.length) * 0.9, 0, TAU);
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.globalAlpha = 0.85;
    ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
    ctx.beginPath();
    ctx.arc(x, y, 1.05, 0, TAU);
    ctx.fill();
  });

  ctx.shadowBlur = 0;
  ctx.fillStyle = palette.hub;
  ctx.globalAlpha = 0.12;
  ctx.beginPath();
  ctx.arc(hubX, hubY, 19, 0, TAU);
  ctx.fill();

  ctx.globalAlpha = 0.22;
  ctx.strokeStyle = palette.hub;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(hubX, hubY, 13, 0, TAU);
  ctx.stroke();

  ctx.globalAlpha = 1;
  ctx.shadowColor = palette.hub;
  ctx.shadowBlur = 14;
  ctx.fillStyle = palette.hub;
  ctx.beginPath();
  ctx.arc(hubX, hubY, 5, 0, TAU);
  ctx.fill();

  ctx.shadowBlur = 0;
  ctx.globalAlpha = 0.9;
  ctx.fillStyle = "rgba(255, 236, 224, 0.9)";
  ctx.beginPath();
  ctx.arc(hubX, hubY, 1.6, 0, TAU);
  ctx.fill();

  ctx.globalAlpha = 1;
}

export function HeroGraph() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<PointerState>({
    x: 0.5,
    y: 0.52,
    active: false,
  });
  const hubRef = useRef<Hub>({ x: 0.5, y: 0.52 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const pointer = pointerRef.current;
    const hub = hubRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let palette = readPalette();
    let width = 0;
    let height = 0;
    let frame: number | null = null;
    let running = false;
    let disposed = false;
    let lastFrame = performance.now();
    const startedAt = performance.now();

    const sizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const render = () => {
      drawGraph(ctx, width, height, palette, hub);
    };

    const animate = (now: number) => {
      if (disposed) return;
      const elapsed = (now - startedAt) / 1000;
      const delta = Math.min(0.05, Math.max(0.001, (now - lastFrame) / 1000));
      lastFrame = now;

      let targetX: number;
      let targetY: number;

      if (pointer.active) {
        targetX = pointer.x;
        targetY = pointer.y;
      } else {
        targetX = 0.5 + Math.sin(elapsed * 0.45) * 0.034;
        targetY = 0.52 + Math.cos(elapsed * 0.36) * 0.04;
      }

      const followSpeed = pointer.active ? 55 : 10;
      const ease = 1 - Math.exp(-delta * followSpeed);
      hub.x += (targetX - hub.x) * ease;
      hub.y += (targetY - hub.y) * ease;

      render();
      frame = window.requestAnimationFrame(animate);
    };

    const start = () => {
      if (running || disposed) return;
      if (reduceMotion.matches) {
        render();
        return;
      }
      running = true;
      lastFrame = performance.now();
      frame = window.requestAnimationFrame(animate);
    };

    const stop = () => {
      running = false;
      if (frame !== null) {
        window.cancelAnimationFrame(frame);
        frame = null;
      }
    };

    sizeCanvas();
    render();
    start();

    const onResize = () => {
      sizeCanvas();
      render();
    };

    const updatePointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = (event.clientX - rect.left) / rect.width;
      pointer.y = (event.clientY - rect.top) / rect.height;
      pointer.active = true;
    };

    const onPointerMove = (event: PointerEvent) => {
      updatePointer(event);
    };

    const onPointerDown = (event: PointerEvent) => {
      updatePointer(event);
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onPointerEnd = (event: PointerEvent) => {
      if (event.pointerType === "mouse") return;
      pointer.active = false;
    };

    const onThemeChange = () => {
      palette = readPalette();
      if (reduceMotion.matches) render();
    };

    const onMotionChange = () => {
      stop();
      if (reduceMotion.matches) {
        hub.x = 0.5;
        hub.y = 0.52;
        render();
      } else {
        start();
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };

    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(onResize);
    resizeObserver?.observe(canvas);

    const themeObserver = new MutationObserver(onThemeChange);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const intersectionObserver =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(
            ([entry]) => {
              if (entry?.isIntersecting) start();
              else stop();
            },
            { threshold: 0.05 }
          );
    intersectionObserver?.observe(canvas);

    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointerleave", onPointerLeave);
    canvas.addEventListener("pointerup", onPointerEnd);
    canvas.addEventListener("pointercancel", onPointerEnd);
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibilityChange);
    reduceMotion.addEventListener("change", onMotionChange);

    return () => {
      disposed = true;
      stop();
      resizeObserver?.disconnect();
      themeObserver.disconnect();
      intersectionObserver?.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("pointerup", onPointerEnd);
      canvas.removeEventListener("pointercancel", onPointerEnd);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reduceMotion.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <figure className="relative mx-auto w-full min-w-0 max-w-[560px] select-none lg:mr-0">
      <div className="relative aspect-[6/5] w-full min-w-0 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-70 dark:opacity-100"
          style={{
            backgroundImage:
              "radial-gradient(42% 48% at 34% 49%, color-mix(in srgb, var(--chart-3) 14%, transparent), transparent 72%), radial-gradient(46% 52% at 66% 55%, color-mix(in srgb, var(--accent) 18%, transparent), transparent 74%)",
          }}
        />

        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Interactive network graph of four systems clusters: agents, retrieval, fine-tuning, and evaluation. An orange query hub follows the cursor and highlights the five nearest nodes in cyan."
          className="absolute inset-0 block h-full w-full max-w-full touch-pan-y"
        />

        <span className="pointer-events-none absolute left-[8%] top-[2%] font-mono text-[10px] text-text-faint sm:text-[11px]">
          agents
        </span>
        <span className="pointer-events-none absolute left-[66%] top-[2%] font-mono text-[10px] text-text-faint sm:text-[11px]">
          retrieval
        </span>
        <span className="pointer-events-none absolute bottom-[6%] left-[14%] font-mono text-[10px] text-text-faint sm:text-[11px]">
          fine-tuning
        </span>
        <span className="pointer-events-none absolute bottom-[6%] left-[66%] font-mono text-[10px] text-text-faint sm:text-[11px]">
          evaluation
        </span>
      </div>

      <figcaption className="mt-3 text-right font-mono text-[10px] text-text-faint">
        retrieve(q, k=5)
        <span aria-hidden="true" className="mx-1.5">
          ·
        </span>
        move your cursor
      </figcaption>
    </figure>
  );
}
