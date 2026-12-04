"use client";

import { useEffect, useRef } from "react";

type Palette = {
  node: string;
  edge: string;
  focus: string;
  hub: string;
};

type GraphNode = {
  cluster: number;
  x: number;
  y: number;
  z: number;
  size: number;
  phase: number;
};

type GraphEdge = {
  a: number;
  b: number;
};

type Cluster = {
  label: string;
  cx: number;
  cy: number;
  radius: number;
  phase: number;
};

type Projected = {
  x: number;
  y: number;
  z: number;
  r: number;
  alpha: number;
};

type Pointer = {
  x: number;
  y: number;
  tx: number;
  ty: number;
};

const TAU = Math.PI * 2;

const CLUSTERS: Cluster[] = [
  { label: "agents", cx: 0.235, cy: 0.265, radius: 0.16, phase: 0 },
  { label: "retrieval", cx: 0.765, cy: 0.25, radius: 0.155, phase: 1.6 },
  { label: "fine-tuning", cx: 0.24, cy: 0.735, radius: 0.16, phase: 3 },
  { label: "evaluation", cx: 0.77, cy: 0.72, radius: 0.155, phase: 4.4 },
];

const FOCUS_NODES: GraphNode[] = [
  { cluster: -1, x: 0, y: 0, z: 0, size: 5.2, phase: 0 },
  ...Array.from({ length: 6 }, (_, index) => {
    const angle = (index / 6) * TAU + 0.35;
    const distance = 0.8 + (index % 2) * 0.28;
    return {
      cluster: -1,
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance * 0.82,
      z: Math.sin(angle * 1.7) * 0.55,
      size: 1.9 + (index % 3) * 0.32,
      phase: index * 1.1,
    };
  }),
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

function buildBaseGraph() {
  const nodes: GraphNode[] = [];
  const edges: GraphEdge[] = [];
  const edgeKeys = new Set<string>();

  const addEdge = (a: number, b: number) => {
    const key = a < b ? `${a}:${b}` : `${b}:${a}`;
    if (edgeKeys.has(key)) return;
    edgeKeys.add(key);
    edges.push({ a, b });
  };

  for (let clusterIndex = 0; clusterIndex < CLUSTERS.length; clusterIndex++) {
    const random = mulberry32(9173 + clusterIndex * 131);
    const count = 10 + Math.floor(random() * 3);
    const start = nodes.length;

    for (let index = 0; index < count; index++) {
      const theta = random() * TAU;
      const phi = Math.acos(2 * random() - 1);
      const distance = Math.cbrt(random()) * 0.88 + 0.12;

      nodes.push({
        cluster: clusterIndex,
        x: distance * Math.sin(phi) * Math.cos(theta),
        y: distance * Math.sin(phi) * Math.sin(theta) * 0.82,
        z: distance * Math.cos(phi) * 0.9,
        size: 1.35 + random() * 1.5,
        phase: random() * TAU,
      });
    }

    for (let index = start; index < nodes.length; index++) {
      const distances: { index: number; distance: number }[] = [];

      for (let other = start; other < nodes.length; other++) {
        if (other === index) continue;
        const dx = nodes[index].x - nodes[other].x;
        const dy = nodes[index].y - nodes[other].y;
        const dz = nodes[index].z - nodes[other].z;
        distances.push({
          index: other,
          distance: dx * dx + dy * dy + dz * dz,
        });
      }

      distances.sort((a, b) => a.distance - b.distance);
      const linkCount = index % 2 === 0 ? 2 : 1;
      for (let link = 0; link < linkCount; link++) {
        const target = distances[link];
        if (target) addEdge(index, target.index);
      }
    }
  }

  return { nodes, edges };
}

const BASE_GRAPH = buildBaseGraph();
const NODES = BASE_GRAPH.nodes;
const EDGES = BASE_GRAPH.edges;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function readPalette(): Palette {
  if (typeof window === "undefined") {
    return {
      node: "#8F9CAE",
      edge: "#5A677A",
      focus: "#00D2B4",
      hub: "#FF5C35",
    };
  }

  const styles = window.getComputedStyle(document.documentElement);
  const read = (name: string, fallback: string) =>
    styles.getPropertyValue(name).trim() || fallback;

  return {
    node: read("--text-muted", "#8F9CAE"),
    edge: read("--text-faint", "#5A677A"),
    focus: read("--telemetry-cyan", "#00D2B4"),
    hub: read("--chart-3", "#FF5C35"),
  };
}

function rotate(
  x: number,
  y: number,
  z: number,
  rotationX: number,
  rotationY: number
) {
  const cosY = Math.cos(rotationY);
  const sinY = Math.sin(rotationY);
  const x1 = x * cosY + z * sinY;
  const z1 = -x * sinY + z * cosY;

  const cosX = Math.cos(rotationX);
  const sinX = Math.sin(rotationX);
  const y1 = y * cosX - z1 * sinX;
  const z2 = y * sinX + z1 * cosX;

  return { x: x1, y: y1, z: z2 };
}

function projectBaseNode(
  node: GraphNode,
  time: number,
  pointer: Pointer,
  width: number,
  height: number,
  minDimension: number
): Projected {
  const cluster = CLUSTERS[node.cluster];
  const wobble = Math.sin(time * 0.16 + cluster.phase) * 0.32;
  const rotationY = time * 0.09 + cluster.phase + wobble;
  const rotationX = Math.cos(time * 0.11 + cluster.phase * 1.3) * 0.28;
  const rotated = rotate(node.x, node.y, node.z, rotationX, rotationY);

  const bob = Math.sin(time * 0.55 + node.phase) * 0.04;
  const perspective = 1 / (1 - rotated.z * 0.34);
  const centerX =
    cluster.cx * width + Math.sin(time * 0.21 + cluster.phase) * 6;
  const centerY =
    cluster.cy * height + Math.cos(time * 0.17 + cluster.phase) * 5;
  const spread = cluster.radius * minDimension;

  return {
    x:
      centerX +
      (rotated.x + bob) * spread * perspective +
      pointer.x * (4 + perspective * 5),
    y:
      centerY +
      rotated.y * spread * perspective +
      pointer.y * (3 + perspective * 4),
    z: rotated.z,
    r: Math.max(0.8, node.size * (0.65 + perspective * 0.5)),
    alpha: clamp(0.2 + ((rotated.z + 1) / 2) * 0.6, 0.14, 0.82),
  };
}

function projectFocusNode(
  node: GraphNode,
  time: number,
  pointer: Pointer,
  width: number,
  height: number,
  minDimension: number
): Projected {
  const rotationY = time * 0.32 + 0.5;
  const rotationX = Math.sin(time * 0.22) * 0.38 + 0.2;
  const rotated = rotate(node.x, node.y, node.z, rotationX, rotationY);
  const perspective = 1 / (1 - rotated.z * 0.4);
  const spread = minDimension * 0.115;
  const centerX = width * 0.505;
  const centerY = height * 0.605;

  return {
    x: centerX + rotated.x * spread * perspective + pointer.x * 3,
    y: centerY + rotated.y * spread * perspective + pointer.y * 2,
    z: rotated.z,
    r: Math.max(1, node.size * (0.8 + perspective * 0.35)),
    alpha: 0.45 + ((rotated.z + 1) / 2) * 0.5,
  };
}

function renderGraph(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  pointer: Pointer,
  palette: Palette,
  animateMotion: boolean
) {
  ctx.clearRect(0, 0, width, height);
  if (width === 0 || height === 0) return;

  const minDimension = Math.min(width, height);
  const projected = NODES.map((node) =>
    projectBaseNode(node, time, pointer, width, height, minDimension)
  );

  ctx.lineCap = "round";
  ctx.strokeStyle = palette.edge;

  for (const edge of EDGES) {
    const a = projected[edge.a];
    const b = projected[edge.b];
    if (!a || !b) continue;

    const depth = clamp(((a.z + b.z) / 2 + 1) / 2, 0, 1);
    ctx.globalAlpha = 0.09 + depth * 0.2;
    ctx.lineWidth = 0.7 + depth * 0.55;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }

  const orderedNodes = projected
    .map((_, index) => index)
    .sort((a, b) => projected[a].z - projected[b].z);

  ctx.fillStyle = palette.node;
  for (const index of orderedNodes) {
    const node = projected[index];
    ctx.globalAlpha = node.alpha;
    ctx.beginPath();
    ctx.arc(node.x, node.y, node.r, 0, TAU);
    ctx.fill();
  }

  const focus = FOCUS_NODES.map((node) =>
    projectFocusNode(node, time, pointer, width, height, minDimension)
  );
  const hub = focus[0];
  if (!hub) return;

  ctx.strokeStyle = palette.focus;
  ctx.lineWidth = 0.8;
  ctx.globalAlpha = 0.18;
  for (let index = 1; index < focus.length; index++) {
    const next = index === focus.length - 1 ? 1 : index + 1;
    const a = focus[index];
    const b = focus[next];
    if (!a || !b) continue;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }

  ctx.strokeStyle = palette.hub;
  ctx.shadowColor = palette.hub;
  ctx.shadowBlur = 6;
  ctx.globalAlpha = 0.5;
  ctx.lineWidth = 1.1;
  for (let index = 1; index < focus.length; index++) {
    const node = focus[index];
    if (!node) continue;
    ctx.beginPath();
    ctx.moveTo(hub.x, hub.y);
    ctx.lineTo(node.x, node.y);
    ctx.stroke();
  }

  if (animateMotion) {
    ctx.fillStyle = palette.focus;
    ctx.shadowColor = palette.focus;
    ctx.shadowBlur = 8;
    for (let index = 1; index < focus.length; index++) {
      const node = focus[index];
      if (!node) continue;
      const progress = (time * 0.45 + index * 0.19) % 1;
      ctx.globalAlpha = 0.15 + (1 - progress) * 0.85;
      ctx.beginPath();
      ctx.arc(
        hub.x + (node.x - hub.x) * progress,
        hub.y + (node.y - hub.y) * progress,
        1.5,
        0,
        TAU
      );
      ctx.fill();
    }
  }

  ctx.shadowColor = palette.focus;
  ctx.shadowBlur = 10;
  ctx.fillStyle = palette.focus;
  for (let index = 1; index < focus.length; index++) {
    const node = focus[index];
    if (!node) continue;
    ctx.globalAlpha = clamp(node.alpha + 0.15, 0, 1);
    ctx.beginPath();
    ctx.arc(node.x, node.y, node.r, 0, TAU);
    ctx.fill();

    ctx.globalAlpha = 0.85;
    ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
    ctx.beginPath();
    ctx.arc(node.x, node.y, Math.max(0.5, node.r * 0.38), 0, TAU);
    ctx.fill();
    ctx.fillStyle = palette.focus;
  }

  ctx.shadowColor = palette.hub;
  ctx.shadowBlur = 16;
  ctx.globalAlpha = 1;
  ctx.fillStyle = palette.hub;
  ctx.beginPath();
  ctx.arc(hub.x, hub.y, hub.r, 0, TAU);
  ctx.fill();

  ctx.shadowBlur = 0;
  ctx.globalAlpha = 0.2;
  ctx.strokeStyle = palette.hub;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(hub.x, hub.y, hub.r + 5, 0, TAU);
  ctx.stroke();

  ctx.globalAlpha = 1;
}

export function HeroGraph() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<Pointer>({ x: 0, y: 0, tx: 0, ty: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const pointer = pointerRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let palette = readPalette();
    let width = 0;
    let height = 0;
    let frame: number | null = null;
    let running = false;
    let disposed = false;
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

    const render = (elapsed: number) => {
      renderGraph(
        ctx,
        width,
        height,
        elapsed,
        pointer,
        palette,
        !reduceMotion.matches
      );
    };

    const animate = (now: number) => {
      if (disposed) return;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      render((now - startedAt) / 1000);
      frame = window.requestAnimationFrame(animate);
    };

    const start = () => {
      if (running || disposed) return;
      if (reduceMotion.matches) {
        render(2.4);
        return;
      }
      running = true;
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
    render(2.4);
    start();

    const onResize = () => {
      sizeCanvas();
      if (reduceMotion.matches) render(2.4);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.ty = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const onPointerLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
    };

    const onThemeChange = () => {
      palette = readPalette();
      if (reduceMotion.matches) render(2.4);
    };

    const onMotionChange = () => {
      stop();
      if (reduceMotion.matches) {
        render(2.4);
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
    canvas.addEventListener("pointerleave", onPointerLeave);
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
      canvas.removeEventListener("pointerleave", onPointerLeave);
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
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(55% 55% at 51% 61%, var(--accent-subtle), transparent 72%)",
          }}
        />

        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Animated three-dimensional network graph with four node clusters labelled agents, retrieval, fine-tuning, and evaluation, plus a highlighted retrieval subgraph connected to a central hub."
          className="absolute inset-0 block h-full w-full max-w-full"
        />

        <span className="pointer-events-none absolute left-[7%] top-[1%] font-mono text-[10px] text-text-faint sm:text-[11px]">
          agents
        </span>
        <span className="pointer-events-none absolute right-[7%] top-0 font-mono text-[10px] text-text-faint sm:text-[11px]">
          retrieval
        </span>
        <span className="pointer-events-none absolute bottom-[5%] left-[5%] font-mono text-[10px] text-text-faint sm:text-[11px]">
          fine-tuning
        </span>
        <span className="pointer-events-none absolute bottom-[4%] right-[6%] font-mono text-[10px] text-text-faint sm:text-[11px]">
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
