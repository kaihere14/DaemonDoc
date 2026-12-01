"use client";

import { useReducedMotion } from "framer-motion";
import { type PointerEvent, useEffect, useRef, useState } from "react";
import styles from "./Steps.module.css";

/* Isometric line drawings for the "How it works" columns. Every shape is a
   rounded block on the same projection: u runs down to the right, v down to the
   left, z straight up. */

const WIDTH = 300;
const HEIGHT = 280;

type Point = [number, number];

/** Screen position of a point in the isometric space. */
const iso = (u: number, v: number, z: number): Point => [
  u - v,
  (u + v) / 2 - z,
];

// Rounded so the server and browser print identical path data.
const line = (points: Point[]) =>
  points.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join("L");

/**
 * A block with rounded vertical corners. `body` is its filled silhouette, which
 * also hides whatever is behind it; `edge` is the near edge of the top face.
 */
function block(
  u: number,
  v: number,
  z: number,
  su: number,
  sv: number,
  h: number,
  r = 5,
) {
  const arc = (cu: number, cv: number, from: number, to: number) =>
    Array.from({ length: 6 }, (_, i): [number, number] => {
      const angle = ((from + ((to - from) * i) / 5) * Math.PI) / 180;
      return [cu + r * Math.cos(angle), cv + r * Math.sin(angle)];
    });
  const left = [u + r, v + sv - r] as const;
  const back = [u + r, v + r] as const;
  const right = [u + su - r, v + r] as const;
  const front = [u + su - r, v + sv - r] as const;

  // The outline splits at the leftmost and rightmost points on screen.
  const far = [
    ...arc(...left, 135, 180),
    ...arc(...back, 180, 270),
    ...arc(...right, 270, 315),
  ];
  const near = [
    ...arc(...right, 315, 360),
    ...arc(...front, 0, 90),
    ...arc(...left, 90, 135),
  ];
  const at = (points: [number, number][], height: number) =>
    points.map(([pu, pv]) => iso(pu, pv, height));

  return {
    body: `M${line([...at(far, z + h), ...at(near, z)])}Z`,
    edge: `M${line(at(near, z + h))}`,
  };
}

/** Pointer position in the drawing's own coordinates. */
function pointerAt(event: PointerEvent<SVGSVGElement>): Point {
  const box = event.currentTarget.getBoundingClientRect();
  return [
    ((event.clientX - box.left) / box.width) * WIDTH,
    ((event.clientY - box.top) / box.height) * HEIGHT,
  ];
}

const svgProps = {
  viewBox: `0 0 ${WIDTH} ${HEIGHT}`,
  className: styles.drawing,
  "aria-hidden": true,
};

/* ── 0.1  A stack of repository layers, DaemonDoc on top ─────────────────── */

const PLATES = 5;
const SIDE = 116;
const THICK = 11;
const PITCH = 16;
const LIFT = 30;
const STACK_Y = 135;

/** Hovering a layer opens the gap there: it and everything above it rise. */
export function RepoStack() {
  const top = PLATES - 1;
  const [lifted, setLifted] = useState(top);

  const follow = (event: PointerEvent<SVGSVGElement>) => {
    const [, y] = pointerAt(event);
    const index = Math.round((STACK_Y + SIDE * 0.75 - y) / PITCH);
    setLifted(Math.min(top, Math.max(1, index)));
  };

  return (
    <svg
      {...svgProps}
      onPointerMove={follow}
      onPointerDown={follow}
      onPointerLeave={() => setLifted(top)}
    >
      <g transform={`translate(150 ${STACK_Y})`}>
        {Array.from({ length: PLATES }, (_, i) => {
          const z = i * PITCH;
          const { body, edge } = block(0, 0, z, SIDE, SIDE, THICK);
          const bright = i === 0 || i === lifted || i === top;
          const guides = [
            iso(2, SIDE - 2, z),
            iso(SIDE - 2, SIDE - 2, z),
            iso(SIDE - 2, 2, z),
          ];
          const [cx, cy] = iso(SIDE / 2, SIDE / 2, z + THICK);

          return (
            <g
              key={i}
              className={styles.layer}
              style={{ transform: `translateY(${i >= lifted ? -LIFT : 0}px)` }}
            >
              {/* Dotted guides spanning the open gap */}
              {i > 0 && (
                <path
                  className={styles.guide}
                  style={{ opacity: i === lifted ? 1 : 0 }}
                  d={guides
                    .map(([x, y]) => `M${x} ${y}v${LIFT + PITCH - THICK}`)
                    .join("")}
                />
              )}
              <path d={body} className={bright ? styles.solid : styles.faded} />
              <path d={edge} className={styles.detail} />

              {/* The DaemonDoc mascot, laid flat on the top face */}
              {i === top && (
                <g
                  className={styles.mark}
                  transform={`translate(${cx} ${cy}) scale(1 0.5)`}
                >
                  <circle cy="4" r="36" />
                  <path d="M-29-17C-37-28-35-40-27-45C-24-35-19-30-14-28" />
                  <path d="M29-17C37-28 35-40 27-45C24-35 19-30 14-28" />
                  <circle cx="-14" cy="7" r="5" />
                  <circle cx="15" cy="3" r="5" />
                  <path d="M-3 15q5 6 10-1" />
                </g>
              )}
            </g>
          );
        })}
      </g>
    </svg>
  );
}

/* ── 0.2  A cluster of blocks at work ────────────────────────────────────── */

const CUBE = 58;

/** Order in which each busy block's nine dots light up. */
const PATTERNS = {
  rows: [0, 0, 0, 1, 1, 1, 2, 2, 2],
  sweep: [0, 1, 2, 1, 2, 3, 2, 3, 4],
  scatter: [0, 5, 2, 7, 4, 1, 6, 3, 8],
};

// Listed back to front, so nearer blocks cover farther ones.
const CUBES: {
  u: number;
  v: number;
  z: number;
  h: number;
  busy?: keyof typeof PATTERNS;
}[] = [
  { u: 0, v: 0, z: 0, h: 76, busy: "rows" },
  { u: 70, v: 0, z: 0, h: 44 },
  { u: 70, v: 0, z: 60, h: 17 },
  { u: 0, v: 70, z: 0, h: 78, busy: "sweep" },
  { u: 70, v: 70, z: 0, h: 44, busy: "scatter" },
];

export function PushBlocks() {
  return (
    <svg {...svgProps}>
      <g transform="translate(150 115)">
        {CUBES.map(({ u, v, z, h, busy }) => {
          const { body, edge } = block(u, v, z, CUBE, CUBE, h);
          // The loose lid on the short block drifts; the others stay put.
          return (
            <g key={`${u}-${v}-${z}`} className={z ? styles.lid : undefined}>
              <path d={body} className={busy ? styles.solid : styles.faded} />
              <path d={edge} className={styles.detail} />
              {busy &&
                PATTERNS[busy].map((order, i) => {
                  const [x, y] = iso(
                    u + 13 + (i % 3) * 5,
                    v + 13 + Math.floor(i / 3) * 5,
                    z + h,
                  );
                  return (
                    <ellipse
                      key={i}
                      cx={x}
                      cy={y}
                      rx="1.8"
                      ry="0.9"
                      className={styles.dot}
                      style={{ animationDelay: `${order * 0.16}s` }}
                    />
                  );
                })}
            </g>
          );
        })}
      </g>
    </svg>
  );
}

/* ── 0.3  A run of pages that rises wherever you point ───────────────────── */

const FIN_LENGTH = 110;
const FIN_PITCH = 9;
/** Screen x of the farthest fin's middle; each nearer one sits a pitch left. */
const FIN_ORIGIN = 213;
/** Heights at rest, back to front. */
const REST = [20, 33, 53, 80, 128, 80, 53, 33, 20, 13, 9, 8, 7, 7, 7];
/** Stiffness of each fin's critically damped spring, per second. */
const SPRING = 11;

/**
 * Height of fin `i` when the pointer is over fin `peak` (a fraction is fine).
 * A pointed crest: steep for three fins either side, then a long low skirt.
 */
function waveHeight(i: number, peak: number) {
  const distance = Math.abs(i - peak);
  if (distance <= 3) return 128 - 29.8 * distance;
  return Math.max(11, 38.6 - 6.75 * (distance - 3));
}

const fin = (i: number, height: number) =>
  block(0, i * FIN_PITCH, 0, FIN_LENGTH, 3.5, height, 1.5);

export function ReadmePages() {
  const reduceMotion = useReducedMotion();
  const groups = useRef<(SVGGElement | null)[]>([]);
  const fins = useRef(
    REST.map((height) => ({ height, velocity: 0, target: height })),
  );
  const frame = useRef(0);

  useEffect(
    () => () => {
      cancelAnimationFrame(frame.current);
      frame.current = 0;
    },
    [],
  );

  /**
   * Retargets the springs. One loop runs until they settle, and moving the
   * pointer only changes where it is heading, so speed carries through. Path
   * data is written directly: re-rendering every frame would be wasted work.
   */
  const aim = (targets: number[]) => {
    fins.current.forEach((state, i) => (state.target = targets[i]));
    if (frame.current) return;
    let last: number | null = null;

    const step = (now: number) => {
      // Capped so that returning to a background tab does not jump.
      const dt = last === null ? 1 / 60 : Math.min((now - last) / 1000, 0.05);
      last = now;
      const decay = Math.exp(-SPRING * dt);
      let moving = false;

      fins.current.forEach((state, i) => {
        const offset = state.height - state.target;
        const drive = (state.velocity + SPRING * offset) * dt;
        state.velocity = (state.velocity - SPRING * drive) * decay;
        state.height = state.target + (offset + drive) * decay;

        const settled =
          reduceMotion ||
          (Math.abs(state.height - state.target) < 0.05 &&
            Math.abs(state.velocity) < 0.5);
        if (settled) {
          state.height = state.target;
          state.velocity = 0;
        } else {
          moving = true;
        }

        const group = groups.current[i];
        if (!group) return;
        const { body, edge } = fin(i, state.height);
        group.children[0].setAttribute("d", body);
        group.children[1].setAttribute("d", edge);
      });

      frame.current = moving ? requestAnimationFrame(step) : 0;
    };
    frame.current = requestAnimationFrame(step);
  };

  const follow = (event: PointerEvent<SVGSVGElement>) => {
    const [x] = pointerAt(event);
    // Left unclamped: past either end the wave runs off and the fins lie flat.
    const peak = (FIN_ORIGIN - x) / FIN_PITCH;
    aim(REST.map((_, i) => waveHeight(i, peak)));
  };

  return (
    <svg
      {...svgProps}
      onPointerMove={follow}
      onPointerDown={follow}
      onPointerLeave={() => aim(REST)}
    >
      <g transform="translate(160 145)">
        {REST.map((height, i) => {
          const { body, edge } = fin(i, height);
          return (
            <g
              key={i}
              ref={(node) => {
                groups.current[i] = node;
              }}
            >
              <path d={body} className={styles.solid} />
              <path d={edge} className={styles.detail} />
            </g>
          );
        })}
      </g>
    </svg>
  );
}
