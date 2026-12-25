import { ReactNode, useEffect, useMemo, useRef } from "react";
import { Animated, Easing, Platform, StyleSheet, View } from "react-native";
import Svg, {
  Circle,
  Defs,
  Ellipse,
  G,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
} from "react-native-svg";

import { Growth, growthFor } from "../../lib/forest";

// ========================================
// GRID
// Everything is drawn on a 340 x 360 grid and scaled to the width.
// ========================================

const W = 340;
const H = 360;
const GROUND_Y = 292;
export const NATIVE = Platform.OS !== "web";

// Same numbers on every render, so leaves never jump around
export function seeded(seed: number) {
  let t = seed;
  return () => {
    t = (t + 0x6d2b79f5) | 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

// Blend two #RRGGBB colors: t = 0 gives a, t = 1 gives b
export function mix(a: string, b: string, t: number) {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return (
    "#" +
    pa
      .map((v, i) =>
        Math.round(v + (pb[i] - v) * t)
          .toString(16)
          .padStart(2, "0")
      )
      .join("")
  );
}

export const clamp01 = (v: number) => Math.min(Math.max(v, 0), 1);

// Each item starts growing at its own share of a stage
export const growOf = (stage: number, index: number, total: number) =>
  clamp01((stage - index / total) * 3);

// Point on the grid in whole pixels, for transformOrigin.
// No decimals here: React Native on phones misreads "81.11%" as "11%", which
// puts the pivot in the wrong place and makes the tree jump.
const origin = (x: number, y: number, k: number) =>
  `${Math.round(x * k)}px ${Math.round(y * k)}px`;

// ========================================
// ANIMATION HELPERS
// ========================================

// A value that runs 0 -> 1 forever (or 0 -> 1 -> 0 with pingPong)
export function useLoop(duration: number, pingPong = false, delay = 0) {
  const value = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const step = (toValue: number, easing: (t: number) => number) =>
      Animated.timing(value, {
        toValue,
        duration,
        easing,
        useNativeDriver: NATIVE,
      });

    const animation = pingPong
      ? Animated.loop(
          Animated.sequence([
            step(1, Easing.inOut(Easing.sin)),
            step(0, Easing.inOut(Easing.sin)),
          ])
        )
      : Animated.loop(step(1, Easing.linear));

    const timer = setTimeout(() => animation.start(), delay);
    return () => {
      clearTimeout(timer);
      animation.stop();
    };
  }, [value, duration, pingPong, delay]);

  return value;
}

// A full-size SVG layer on the grid
export function Layer({ children }: { children: ReactNode }) {
  return (
    <Svg
      style={StyleSheet.absoluteFill}
      width="100%"
      height="100%"
      viewBox={`0 0 ${W} ${H}`}
    >
      {children}
    </Svg>
  );
}

// ========================================
// BIG TREE SHAPES
// ========================================

// Trunk with a root flare at the bottom
const TRUNK_PATH =
  "M140,298 C152,294 158,286 159,262 L162,168 C165,160 175,160 178,168 " +
  "L181,262 C182,286 188,294 200,298 Z";

const BARK_LINES = [
  "M166,280 C165,250 167,220 166,190",
  "M173,286 C174,256 172,226 174,196",
  "M169,240 C170,228 169,214 170,204",
];

type Branch = { x: number; y: number; len: number; angle: number; width: number };

const MAIN_BRANCHES: Branch[] = [
  { x: 168, y: 222, len: 92, angle: -58, width: 12 },
  { x: 172, y: 210, len: 88, angle: 55, width: 12 },
  { x: 168, y: 180, len: 74, angle: -24, width: 9 },
  { x: 172, y: 180, len: 74, angle: 27, width: 9 },
  { x: 170, y: 170, len: 62, angle: 2, width: 8 },
];

const tipOf = (b: Branch) => {
  const rad = (b.angle * Math.PI) / 180;
  return { x: b.x + b.len * Math.sin(rad), y: b.y - b.len * Math.cos(rad) };
};

// Two thin twigs at the end of every main branch
const BRANCHES: Branch[] = [
  ...MAIN_BRANCHES,
  ...MAIN_BRANCHES.flatMap((b) => {
    const tip = tipOf(b);
    return [-30, 26].map((turn) => ({
      x: tip.x,
      y: tip.y,
      len: b.len * 0.45,
      angle: b.angle + turn,
      width: Math.max(b.width * 0.42, 2.5),
    }));
  }),
];

// A tapered branch that bows a little upward
function branchPath(b: Branch) {
  const rad = (b.angle * Math.PI) / 180;
  const dx = Math.sin(rad);
  const dy = -Math.cos(rad);
  // Side direction that points up
  let px = -dy;
  let py = dx;
  if (py > 0) {
    px = -px;
    py = -py;
  }
  const tip = tipOf(b);
  const w0 = b.width / 2;
  const w1 = Math.max(b.width * 0.12, 0.7);
  const bend = b.len * 0.1;
  const cx = b.x + dx * b.len * 0.5 + px * bend;
  const cy = b.y + dy * b.len * 0.5 + py * bend;
  // Edge offsets use the plain side direction
  const sx = -dy;
  const sy = dx;
  const f = (n: number) => n.toFixed(1);
  return (
    `M${f(b.x + sx * w0)},${f(b.y + sy * w0)} ` +
    `Q${f(cx + sx * w0 * 0.6)},${f(cy + sy * w0 * 0.6)} ${f(tip.x + sx * w1)},${f(tip.y + sy * w1)} ` +
    `L${f(tip.x - sx * w1)},${f(tip.y - sy * w1)} ` +
    `Q${f(cx - sx * w0 * 0.6)},${f(cy - sy * w0 * 0.6)} ${f(b.x - sx * w0)},${f(b.y - sy * w0)} Z`
  );
}

const BRANCH_PATHS = BRANCHES.map(branchPath);

// Leaf clusters of the crown
const CROWN = [
  { x: 170, y: 104, r: 60 },
  { x: 106, y: 134, r: 50 },
  { x: 234, y: 134, r: 50 },
  { x: 76, y: 170, r: 34 },
  { x: 264, y: 168, r: 34 },
  { x: 136, y: 76, r: 42 },
  { x: 206, y: 76, r: 42 },
  { x: 170, y: 150, r: 46 },
];

// Small puffs on the edge, so the crown is not a perfect circle
const PUFFS = (() => {
  const rand = seeded(5);
  return CROWN.flatMap((c) =>
    Array.from({ length: 5 }, () => {
      const a = Math.PI * (0.85 + rand() * 1.3);
      return {
        x: c.x + Math.cos(a) * c.r * 0.92,
        y: c.y + Math.sin(a) * c.r * 0.92,
        r: c.r * (0.26 + rand() * 0.16),
      };
    })
  );
})();

// Leaf spots inside the crown: one more shows every few books
const LEAF_COUNT = 240;
export const LEAF_PATH = "M0,-5.5 C3.4,-2.4 3.4,2.4 0,5.5 C-3.4,2.4 -3.4,-2.4 0,-5.5 Z";

const LEAVES = (() => {
  const rand = seeded(7);
  return Array.from({ length: LEAF_COUNT }, () => {
    const blob = CROWN[Math.floor(rand() * CROWN.length)];
    const a = rand() * Math.PI * 2;
    const d = Math.sqrt(rand()) * blob.r * 0.98;
    return {
      x: blob.x + Math.cos(a) * d,
      y: blob.y + Math.sin(a) * d,
      rotate: Math.round(rand() * 180),
      scale: 0.8 + rand() * 0.5,
      tone: rand(),
    };
  });
})();

// ========================================
// LANDSCAPE DETAILS
// ========================================

const TUFTS = (() => {
  const rand = seeded(11);
  return Array.from({ length: 30 }, (_, i) => ({
    x: 8 + rand() * 324,
    y: GROUND_Y + 8 + rand() * 56,
    h: 8 + rand() * 7,
    group: i % 3,
  }));
})();

const FLOWER_COLORS = ["#F783AC", "#FFD43B", "#FFFFFF", "#DA77F2", "#FF8787"];

const FLOWERS = (() => {
  const rand = seeded(23);
  return Array.from({ length: 40 }, (_, i) => ({
    x: 10 + rand() * 320,
    y: GROUND_Y + 12 + rand() * 52,
    color: FLOWER_COLORS[i % FLOWER_COLORS.length],
    size: 2.2 + rand() * 1.4,
  }));
})();

// Young trees around the big one (books 200 to 400)
const GROVE = [
  { x: 46, y: 316, size: 96 },
  { x: 294, y: 320, size: 102 },
  { x: 100, y: 334, size: 72 },
  { x: 244, y: 338, size: 76 },
  { x: 16, y: 346, size: 66 },
  { x: 326, y: 350, size: 68 },
];

// Trees far away, behind everything (books 400 to 1000)
const FAR_TREES = (() => {
  const rand = seeded(41);
  return Array.from({ length: 20 }, (_, i) => ({
    x: 6 + (i / 19) * 328 + (rand() * 12 - 6),
    y: GROUND_Y + 2 - rand() * 10,
    size: 54 + rand() * 42,
    pine: rand() > 0.45,
    tone: rand(),
  }));
})();

// ========================================
// SMALL TREES
// ========================================

export function RoundTree({
  x,
  baseY,
  size,
  fill,
  trunk,
}: {
  x: number;
  baseY: number;
  size: number;
  fill: string;
  trunk: string;
}) {
  const th = size * 0.42;
  const tw = Math.max(size * 0.09, 2.5);
  const r = size * 0.3;
  const top = baseY - th;

  return (
    <G>
      <Ellipse cx={x} cy={baseY} rx={r * 1.1} ry={r * 0.18} fill="#000" opacity={0.1} />
      <Path
        d={`M${x - tw},${baseY} L${x - tw * 0.5},${top} L${x + tw * 0.5},${top} L${x + tw},${baseY} Z`}
        fill={trunk}
      />
      <Circle cx={x - r * 0.72} cy={top - r * 0.6} r={r * 0.82} fill={fill} />
      <Circle cx={x + r * 0.72} cy={top - r * 0.6} r={r * 0.82} fill={fill} />
      <Circle cx={x} cy={top - r * 1.25} r={r} fill={fill} />
    </G>
  );
}

export function PineTree({
  x,
  baseY,
  size,
  fill,
}: {
  x: number;
  baseY: number;
  size: number;
  fill: string;
}) {
  const w = size * 0.36;
  const t = baseY - size;
  const tier = (top: number, half: number, bottom: number) =>
    `M${x},${top} L${x + half},${bottom} L${x - half},${bottom} Z`;

  return (
    <G>
      <Rect x={x - 2} y={baseY - size * 0.18} width={4} height={size * 0.18} fill="#5A3B24" />
      <Path d={tier(t + size * 0.38, w, baseY - size * 0.14)} fill={fill} />
      <Path d={tier(t + size * 0.18, w * 0.8, baseY - size * 0.4)} fill={fill} />
      <Path d={tier(t, w * 0.58, baseY - size * 0.64)} fill={fill} />
    </G>
  );
}

// ========================================
// MOVING THINGS
// ========================================

export function Cloud({
  y,
  scale,
  duration,
  offset,
  k,
  color,
}: {
  y: number;
  scale: number;
  duration: number;
  offset: number;
  k: number;
  color: string;
}) {
  const t = useLoop(duration);
  const at = Animated.modulo(Animated.add(t, offset), 1);
  const width = 90 * scale;

  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: "absolute",
        top: y * k,
        left: 0,
        width: width * k,
        height: 40 * scale * k,
        transform: [
          {
            translateX: at.interpolate({
              inputRange: [0, 1],
              outputRange: [-width * k, (W + 10) * k],
            }),
          },
        ],
      }}
    >
      <Svg width="100%" height="100%" viewBox="0 0 90 40">
        <Ellipse cx={30} cy={26} rx={22} ry={12} fill={color} />
        <Ellipse cx={52} cy={20} rx={24} ry={16} fill={color} />
        <Ellipse cx={70} cy={27} rx={17} ry={10} fill={color} />
        <Ellipse cx={46} cy={31} rx={34} ry={8} fill={color} />
      </Svg>
    </Animated.View>
  );
}

export function Bird({ y, delay, k }: { y: number; delay: number; k: number }) {
  const fly = useLoop(17000, false, delay);
  const flap = useLoop(260, true);

  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: "absolute",
        top: y * k,
        left: 0,
        width: 16 * k,
        height: 8 * k,
        transform: [
          {
            translateX: fly.interpolate({
              inputRange: [0, 1],
              outputRange: [-20 * k, (W + 20) * k],
            }),
          },
          {
            translateY: fly.interpolate({
              inputRange: [0, 0.3, 0.6, 1],
              outputRange: [0, -10 * k, 4 * k, -6 * k],
            }),
          },
          {
            scaleY: flap.interpolate({
              inputRange: [0, 1],
              outputRange: [1, -0.4],
            }),
          },
        ],
      }}
    >
      <Svg width="100%" height="100%" viewBox="0 0 16 8">
        <Path
          d="M1,5 Q4.5,0.5 8,5 Q11.5,0.5 15,5"
          stroke="#2E3A3F"
          strokeWidth={1.6}
          strokeLinecap="round"
          fill="none"
        />
      </Svg>
    </Animated.View>
  );
}

function FallingLeaf({
  x,
  y,
  delay,
  duration,
  color,
  k,
}: {
  x: number;
  y: number;
  delay: number;
  duration: number;
  color: string;
  k: number;
}) {
  const t = useLoop(duration, false, delay);
  const drop = GROUND_Y + 6 - y;

  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: "absolute",
        left: x * k,
        top: y * k,
        width: 9 * k,
        height: 9 * k,
        opacity: t.interpolate({
          inputRange: [0, 0.06, 0.82, 1],
          outputRange: [0, 1, 1, 0],
        }),
        transform: [
          {
            translateY: t.interpolate({
              inputRange: [0, 1],
              outputRange: [0, drop * k],
            }),
          },
          {
            translateX: t.interpolate({
              inputRange: [0, 0.25, 0.5, 0.75, 1],
              outputRange: [0, 14 * k, -4 * k, 16 * k, 8 * k],
            }),
          },
          {
            rotate: t.interpolate({
              inputRange: [0, 1],
              outputRange: ["0deg", "460deg"],
            }),
          },
        ],
      }}
    >
      <Svg width="100%" height="100%" viewBox="-6 -6 12 12">
        <Path d={LEAF_PATH} fill={color} />
      </Svg>
    </Animated.View>
  );
}

export function Butterfly({
  x,
  y,
  delay,
  colors,
  k,
}: {
  x: number;
  y: number;
  delay: number;
  colors: [string, string];
  k: number;
}) {
  const wander = useLoop(9000, false, delay);
  const flap = useLoop(170, true);

  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: "absolute",
        left: x * k,
        top: y * k,
        width: 14 * k,
        height: 12 * k,
        transform: [
          {
            translateX: wander.interpolate({
              inputRange: [0, 0.25, 0.5, 0.75, 1],
              outputRange: [0, 26 * k, 40 * k, 14 * k, 0],
            }),
          },
          {
            translateY: wander.interpolate({
              inputRange: [0, 0.25, 0.5, 0.75, 1],
              outputRange: [0, -14 * k, 6 * k, -8 * k, 0],
            }),
          },
          {
            scaleX: flap.interpolate({
              inputRange: [0, 1],
              outputRange: [1, 0.25],
            }),
          },
        ],
      }}
    >
      <Svg width="100%" height="100%" viewBox="-7 -6 14 12">
        <Ellipse cx={-3.4} cy={-1.6} rx={3.4} ry={4} fill={colors[0]} />
        <Ellipse cx={3.4} cy={-1.6} rx={3.4} ry={4} fill={colors[0]} />
        <Ellipse cx={-2.6} cy={3} rx={2.4} ry={2.6} fill={colors[1]} />
        <Ellipse cx={2.6} cy={3} rx={2.4} ry={2.6} fill={colors[1]} />
        <Rect x={-0.6} y={-4} width={1.2} height={8.5} rx={0.6} fill="#3B2F2F" />
      </Svg>
    </Animated.View>
  );
}

// A small sparkle that rises and fades once (new books since last visit)
export function Sparkle({ x, y, delay, k }: { x: number; y: number; delay: number; k: number }) {
  const t = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.timing(t, {
      toValue: 1,
      duration: 1600,
      delay,
      easing: Easing.out(Easing.quad),
      useNativeDriver: NATIVE,
    });
    animation.start();
    return () => animation.stop();
  }, [t, delay]);

  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: "absolute",
        left: x * k,
        top: y * k,
        width: 12 * k,
        height: 12 * k,
        opacity: t.interpolate({
          inputRange: [0, 0.2, 1],
          outputRange: [0, 1, 0],
        }),
        transform: [
          {
            translateY: t.interpolate({
              inputRange: [0, 1],
              outputRange: [0, -30 * k],
            }),
          },
          {
            scale: t.interpolate({
              inputRange: [0, 0.3, 1],
              outputRange: [0.3, 1.1, 0.7],
            }),
          },
        ],
      }}
    >
      <Svg width="100%" height="100%" viewBox="-6 -6 12 12">
        <Path
          d="M0,-6 L1.4,-1.4 L6,0 L1.4,1.4 L0,6 L-1.4,1.4 L-6,0 L-1.4,-1.4 Z"
          fill="#FFE066"
        />
      </Svg>
    </Animated.View>
  );
}

export const SPARKLES = [
  { x: 120, y: 120, delay: 0 },
  { x: 205, y: 95, delay: 180 },
  { x: 160, y: 70, delay: 360 },
  { x: 240, y: 140, delay: 540 },
  { x: 92, y: 160, delay: 720 },
  { x: 178, y: 128, delay: 900 },
];

// ========================================
// SCENE
// ========================================

type Props = {
  finished: number;
  // Measured width, used to place the moving things; the drawing fills its box
  width: number;
  // Books finished since the last visit: plays a short sparkle
  fresh?: number;
};

export function ForestScene({ finished, width, fresh = 0 }: Props) {
  const k = width / W;
  const g: Growth = growthFor(finished);
  const life = g.tree;

  // Wind: the whole tree sways, the crown rustles on its own rhythm
  const sway = useLoop(2800, true);
  const rustle = useLoop(1900, true, 300);
  const grass = [useLoop(1700, true), useLoop(2100, true, 200), useLoop(2500, true, 400)];

  // Crown grows in a little when the page opens
  const appear = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.spring(appear, {
      toValue: 1,
      friction: 5,
      tension: 40,
      useNativeDriver: NATIVE,
    }).start();
  }, [appear]);

  const c = useMemo(() => {
    const t = g.tree;
    const f = g.forest;
    return {
      skyTop: mix(mix("#B7B0A6", "#6DB6E2", t), "#4AA6E0", f),
      skyBottom: mix(mix("#E6DFD4", "#DDF1F8", t), "#EAF8FC", f),
      sun: mix("#EADBB0", "#FFD54F", t),
      hillFar: mix(mix("#BFB29C", "#93C98A", t), "#67B064", f),
      hillNear: mix(mix("#B1A189", "#79BC69", t), "#509F4C", f),
      groundTop: mix(mix("#B39978", "#73C25E", t), "#5DB64E", f),
      groundBottom: mix(mix("#8C7457", "#4E9A43", t), "#3E8B39", f),
      barkDark: mix("#5B544F", "#45291A", t),
      barkLight: mix("#9B928A", "#94633D", t),
      crownLight: mix("#BDB77A", "#8EDB78", t),
      crownMid: mix("#9C9A55", "#43A84C", t),
      crownDark: mix("#6E6D3C", "#1D6A2D", t),
      leafA: mix("#CDB466", "#5CC75C", t),
      leafB: mix("#A38D4C", "#2A8C3B", t),
      leafC: mix("#D8C27A", "#9BE07F", t),
      cloud: mix("#ECE8E2", "#FFFFFF", t),
      grass: mix("#8E9A4E", "#2F9E44", t),
      grassLight: mix("#A9AE62", "#51B85A", t),
    };
  }, [g.tree, g.forest]);

  // 1 book shows a first leaf, then one more every few books
  const leaves = finished <= 0 ? 0 : Math.max(1, Math.ceil(life * LEAF_COUNT));
  const tufts = finished <= 0 ? 3 : Math.max(3, Math.ceil(life * TUFTS.length));
  const flowers = Math.ceil(g.forest * FLOWERS.length);
  const crownOpacity = Math.pow(life, 1.3);

  const fallingCount = life <= 0 ? 0 : life < 0.25 ? 2 : 4;
  const fallColor = (i: number) =>
    life < 0.5 ? (i % 2 ? "#C9A24E" : "#B8863B") : i % 2 ? c.leafA : "#E0C34E";

  const box = (x: number, y: number, w: number, h: number) => ({
    position: "absolute" as const,
    left: x * k,
    top: y * k,
    width: w * k,
    height: h * k,
  });

  return (
    <View
      style={s.scene}
      accessible
      accessibilityLabel={`${finished}টি বই শেষ। আপনার বন।`}
    >
      {/* SKY AND SUN */}
      <Layer>
        <Defs>
          <LinearGradient id="fsSky" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={c.skyTop} />
            <Stop offset="1" stopColor={c.skyBottom} />
          </LinearGradient>
          <RadialGradient id="fsSun" cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor={c.sun} stopOpacity={0.9} />
            <Stop offset="0.45" stopColor={c.sun} stopOpacity={0.35} />
            <Stop offset="1" stopColor={c.sun} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Rect x={0} y={0} width={W} height={H} fill="url(#fsSky)" />
        <Circle cx={284} cy={54} r={56} fill="url(#fsSun)" opacity={0.4 + 0.6 * life} />
        <Circle cx={284} cy={54} r={20} fill={c.sun} opacity={0.5 + 0.5 * life} />
      </Layer>

      {/* CLOUDS */}
      <Cloud y={30} scale={1} duration={60000} offset={0.15} k={k} color={c.cloud} />
      <Cloud y={74} scale={0.7} duration={80000} offset={0.6} k={k} color={c.cloud} />
      <Cloud y={14} scale={0.55} duration={95000} offset={0.85} k={k} color={c.cloud} />

      {/* BIRDS once the tree is half alive */}
      {life >= 0.5 && (
        <>
          <Bird y={58} delay={0} k={k} />
          <Bird y={70} delay={1400} k={k} />
        </>
      )}

      {/* HILLS, FAR FOREST, GROUND */}
      <Layer>
        <Defs>
          <LinearGradient id="fsGround" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={c.groundTop} />
            <Stop offset="1" stopColor={c.groundBottom} />
          </LinearGradient>
        </Defs>

        <Path
          d={`M0,${GROUND_Y - 34} C60,${GROUND_Y - 70} 140,${GROUND_Y - 40} 200,${GROUND_Y - 58} C260,${GROUND_Y - 76} 310,${GROUND_Y - 44} 340,${GROUND_Y - 56} L340,${GROUND_Y + 4} L0,${GROUND_Y + 4} Z`}
          fill={c.hillFar}
          opacity={0.85}
        />
        <Path
          d={`M0,${GROUND_Y - 14} C70,${GROUND_Y - 40} 120,${GROUND_Y - 10} 190,${GROUND_Y - 26} C250,${GROUND_Y - 40} 300,${GROUND_Y - 18} 340,${GROUND_Y - 26} L340,${GROUND_Y + 4} L0,${GROUND_Y + 4} Z`}
          fill={c.hillNear}
        />

        {FAR_TREES.map((t, i) => {
          const grow = growOf(g.forest, i, FAR_TREES.length);
          if (grow <= 0) {
            return null;
          }
          const size = t.size * (0.3 + 0.7 * grow);
          const fill = mix("#2E7D45", "#1D5E33", t.tone);
          return t.pine ? (
            <PineTree key={`far${i}`} x={t.x} baseY={t.y} size={size} fill={fill} />
          ) : (
            <RoundTree key={`far${i}`} x={t.x} baseY={t.y} size={size} fill={fill} trunk="#5A3B24" />
          );
        })}

        <Path
          d={`M0,${GROUND_Y} C80,${GROUND_Y - 6} 250,${GROUND_Y + 4} 340,${GROUND_Y - 4} L340,${H} L0,${H} Z`}
          fill="url(#fsGround)"
        />

        {/* Shadow of the big tree */}
        <Ellipse
          cx={172}
          cy={GROUND_Y + 5}
          rx={34 + 56 * life}
          ry={7 + 3 * life}
          fill="#000"
          opacity={0.1 + 0.1 * life}
        />

        {/* Young trees behind the big one */}
        {GROVE.slice(0, 2).map((t, i) => {
          const grow = growOf(g.grove, i, GROVE.length);
          return grow > 0 ? (
            <RoundTree
              key={`grove${i}`}
              x={t.x}
              baseY={t.y}
              size={t.size * (0.22 + 0.78 * grow)}
              fill="#3A9C47"
              trunk="#6E4527"
            />
          ) : null;
        })}
      </Layer>

      {/* BIG TREE: sways from its roots */}
      <Animated.View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          {
            transformOrigin: origin(170, GROUND_Y, k),
            transform: [
              {
                rotate: sway.interpolate({
                  inputRange: [0, 1],
                  outputRange: [`${-0.6 - life * 0.5}deg`, `${0.6 + life * 0.5}deg`],
                }),
              },
            ],
          },
        ]}
      >
        <Layer>
          <Defs>
            <LinearGradient id="fsBark" x1="0" y1="0" x2="1" y2="0">
              <Stop offset="0" stopColor={c.barkDark} />
              <Stop offset="0.45" stopColor={c.barkLight} />
              <Stop offset="1" stopColor={c.barkDark} />
            </LinearGradient>
          </Defs>

          {BRANCH_PATHS.map((d, i) => (
            <Path key={`b${i}`} d={d} fill={c.barkDark} />
          ))}
          <Path d={TRUNK_PATH} fill="url(#fsBark)" />
          {BARK_LINES.map((d, i) => (
            <Path
              key={`bl${i}`}
              d={d}
              stroke={c.barkDark}
              strokeWidth={1.2}
              strokeLinecap="round"
              fill="none"
              opacity={0.45}
            />
          ))}
        </Layer>

        {/* Crown: rustles and grows in */}
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            {
              transformOrigin: origin(170, 190, k),
              transform: [
                {
                  rotate: rustle.interpolate({
                    inputRange: [0, 1],
                    outputRange: ["-0.9deg", "0.9deg"],
                  }),
                },
                {
                  scale: appear.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.94, 1],
                  }),
                },
              ],
            },
          ]}
        >
          <Layer>
            <Defs>
              <RadialGradient id="fsCrown" cx="38%" cy="32%" r="70%">
                <Stop offset="0" stopColor={c.crownLight} />
                <Stop offset="0.55" stopColor={c.crownMid} />
                <Stop offset="1" stopColor={c.crownDark} />
              </RadialGradient>
            </Defs>

            <G opacity={crownOpacity}>
              {/* Deep shade under the crown */}
              {CROWN.map((b, i) => (
                <Circle key={`cs${i}`} cx={b.x + 3} cy={b.y + 8} r={b.r} fill={c.crownDark} />
              ))}
              {PUFFS.map((p, i) => (
                <Circle key={`p${i}`} cx={p.x} cy={p.y} r={p.r} fill="url(#fsCrown)" />
              ))}
              {CROWN.map((b, i) => (
                <Circle key={`c${i}`} cx={b.x} cy={b.y} r={b.r} fill="url(#fsCrown)" />
              ))}
            </G>

            {LEAVES.slice(0, leaves).map((leaf, i) => (
              <Path
                key={`l${i}`}
                d={LEAF_PATH}
                transform={`translate(${leaf.x.toFixed(1)} ${leaf.y.toFixed(1)}) rotate(${leaf.rotate}) scale(${leaf.scale.toFixed(2)})`}
                fill={leaf.tone > 0.66 ? c.leafC : leaf.tone > 0.33 ? c.leafA : c.leafB}
              />
            ))}
          </Layer>
        </Animated.View>
      </Animated.View>

      {/* FALLING LEAVES */}
      {Array.from({ length: fallingCount }, (_, i) => (
        <FallingLeaf
          key={`fall${i}`}
          x={[104, 214, 150, 250][i]}
          y={[150, 140, 120, 170][i]}
          delay={i * 2300}
          duration={7600 + i * 1200}
          color={fallColor(i)}
          k={k}
        />
      ))}

      {/* YOUNG TREES IN FRONT, FLOWERS */}
      <Layer>
        {GROVE.slice(2).map((t, i) => {
          const grow = growOf(g.grove, i + 2, GROVE.length);
          return grow > 0 ? (
            <RoundTree
              key={`grove${i + 2}`}
              x={t.x}
              baseY={t.y}
              size={t.size * (0.22 + 0.78 * grow)}
              fill="#45AE50"
              trunk="#6E4527"
            />
          ) : null;
        })}

        {FLOWERS.slice(0, flowers).map((f, i) => (
          <G key={`f${i}`}>
            <Path
              d={`M${f.x},${f.y + 7} L${f.x},${f.y}`}
              stroke="#2F8A3E"
              strokeWidth={0.9}
            />
            {[0, 72, 144, 216, 288].map((a) => (
              <Circle
                key={a}
                cx={f.x + Math.cos((a * Math.PI) / 180) * f.size}
                cy={f.y + Math.sin((a * Math.PI) / 180) * f.size}
                r={f.size * 0.75}
                fill={f.color}
              />
            ))}
            <Circle cx={f.x} cy={f.y} r={f.size * 0.6} fill="#F59F00" />
          </G>
        ))}
      </Layer>

      {/* GRASS: three groups move on their own rhythm */}
      {TUFTS.slice(0, tufts).map((t, i) => (
        <Animated.View
          key={`t${i}`}
          pointerEvents="none"
          style={[
            box(t.x - 6, t.y - t.h, 12, t.h),
            {
              transformOrigin: "bottom",
              transform: [
                {
                  rotate: grass[t.group].interpolate({
                    inputRange: [0, 1],
                    outputRange: ["-7deg", "7deg"],
                  }),
                },
              ],
            },
          ]}
        >
          <Svg width="100%" height="100%" viewBox={`0 0 12 ${t.h.toFixed(1)}`}>
            <Path
              d={`M6,${t.h} Q4,${t.h * 0.5} 1.5,0.5 Q5,${t.h * 0.45} 7,${t.h} Z`}
              fill={c.grass}
            />
            <Path
              d={`M5.5,${t.h} Q6.5,${t.h * 0.4} 6.5,0 Q8,${t.h * 0.45} 7.2,${t.h} Z`}
              fill={c.grassLight}
            />
            <Path
              d={`M6.5,${t.h} Q8.5,${t.h * 0.5} 11,1.5 Q8.5,${t.h * 0.55} 7.6,${t.h} Z`}
              fill={c.grass}
            />
          </Svg>
        </Animated.View>
      ))}

      {/* BUTTERFLIES in the forest */}
      {g.forest >= 0.3 && (
        <Butterfly x={60} y={196} delay={0} colors={["#FF922B", "#FFD43B"]} k={k} />
      )}
      {g.forest >= 0.6 && (
        <Butterfly x={230} y={210} delay={1500} colors={["#BE4BDB", "#F783AC"]} k={k} />
      )}
      {g.forest >= 1 && (
        <Butterfly x={150} y={236} delay={3000} colors={["#4DABF7", "#E7F5FF"]} k={k} />
      )}

      {/* NEW BOOKS SINCE LAST VISIT */}
      {fresh > 0 &&
        SPARKLES.map((p, i) => (
          <Sparkle key={`sp${i}`} x={p.x} y={p.y} delay={p.delay} k={k} />
        ))}
    </View>
  );
}

const s = StyleSheet.create({
  scene: {
    width: "100%",
    aspectRatio: W / H,
    overflow: "hidden",
    borderRadius: 24,
  },
});
