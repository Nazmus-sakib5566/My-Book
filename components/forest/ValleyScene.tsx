import { useMemo } from "react";
import { Animated, StyleSheet, View } from "react-native";
import Svg, {
  Circle,
  ClipPath,
  Defs,
  Ellipse,
  G,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
} from "react-native-svg";

import { ValleyGrowth, valleyGrowthFor } from "../../lib/forest";
import {
  Bird,
  Butterfly,
  Cloud,
  Layer,
  PineTree,
  RoundTree,
  SPARKLES,
  Sparkle,
  clamp01,
  growOf,
  mix,
  seeded,
  useLoop,
} from "./ForestScene";

// Same 340 x 360 grid as the forest
const W = 340;
const H = 360;
const MEADOW_Y = 266;

// ========================================
// RIVER: comes down from the hills and widens toward the front
// ========================================

const RIVER_TOP = 258;
const riverX = (y: number) => 176 - (y - 262) * 0.03;
const riverW = (y: number) => 8 + Math.max(y - 262, 0) * 1.5;
const inRiver = (x: number, y: number, margin = 6) =>
  y > RIVER_TOP && Math.abs(x - riverX(y)) < riverW(y) / 2 + margin;

const RIVER_PATH =
  "M172,258 C166,276 150,298 140,310 C128,326 110,345 96,360 " +
  "L250,360 C240,345 224,326 214,310 C204,296 190,276 181,258 Z";

const RIPPLES = [270, 288, 304, 320, 336].map((y, i) => ({
  y,
  x: riverX(y) + (i % 2 ? 10 : -12) * ((y - 250) / 80),
  size: 6 + (y - 262) * 0.2,
  delay: i * 700,
}));

// ========================================
// SCENERY
// ========================================

const MOUNTAINS =
  "M0,236 L60,170 L105,214 L160,138 L215,204 L262,160 L340,232 L340,280 L0,280 Z";
const PEAKS = [
  { x: 60, y: 170 },
  { x: 160, y: 138 },
  { x: 262, y: 160 },
];
const snowCap = (p: { x: number; y: number }) =>
  `M${p.x},${p.y} L${p.x - 14},${p.y + 18} L${p.x - 6},${p.y + 14} ` +
  `L${p.x},${p.y + 20} L${p.x + 7},${p.y + 13} L${p.x + 15},${p.y + 19} Z`;

// A belt of trees along the hills, leaving a gap for the river
const BELT = (() => {
  const rand = seeded(61);
  const trees = [];
  for (let i = 0; i < 26; i++) {
    const x = 4 + (i / 25) * 332 + (rand() * 8 - 4);
    if (x > 156 && x < 196) {
      continue;
    }
    trees.push({
      x,
      y: 262 + rand() * 8,
      size: 30 + rand() * 18,
      pine: rand() > 0.4,
      tone: rand(),
    });
  }
  return trees;
})();

// Two big trees at the sides, where fruit grows (books 1200 to 1400)
const SIDE_TREES = [
  { x: 48, y: 322, size: 138 },
  { x: 306, y: 318, size: 122 },
];

// Fruit spots inside the crowns of the side trees (same shape as RoundTree)
const FRUITS = (() => {
  const rand = seeded(73);
  return Array.from({ length: 36 }, (_, i) => {
    const t = SIDE_TREES[i % 2];
    const r = t.size * 0.3;
    const top = t.y - t.size * 0.42;
    const blobs = [
      { x: t.x - r * 0.72, y: top - r * 0.6, r: r * 0.82 },
      { x: t.x + r * 0.72, y: top - r * 0.6, r: r * 0.82 },
      { x: t.x, y: top - r * 1.25, r },
    ];
    const b = blobs[Math.floor(rand() * blobs.length)];
    const a = rand() * Math.PI * 2;
    const d = Math.sqrt(rand()) * b.r * 0.8;
    return {
      x: b.x + Math.cos(a) * d,
      y: b.y + Math.sin(a) * d,
      color: rand() > 0.4 ? "#E03131" : "#F08C00",
    };
  });
})();

const FLOWER_COLORS = ["#F783AC", "#FFD43B", "#FFFFFF", "#DA77F2", "#FF8787"];

const FLOWERS = (() => {
  const rand = seeded(29);
  const list = [];
  while (list.length < 34) {
    const x = 6 + rand() * 328;
    const y = MEADOW_Y + 30 + rand() * 62;
    if (!inRiver(x, y, 8)) {
      list.push({ x, y, color: FLOWER_COLORS[list.length % 5], size: 2 + rand() * 1.3 });
    }
  }
  return list;
})();

const TUFTS = (() => {
  const rand = seeded(31);
  const list = [];
  while (list.length < 26) {
    const x = 6 + rand() * 328;
    const y = MEADOW_Y + 14 + rand() * 78;
    if (!inRiver(x, y, 6)) {
      list.push({ x, y, h: 6 + rand() * 6 });
    }
  }
  return list;
})();

const RAINBOW = ["#FF6B6B", "#FFA94D", "#FFE066", "#69DB7C", "#4DABF7", "#9775FA"];

const FIREFLIES = (() => {
  const rand = seeded(83);
  return Array.from({ length: 14 }, () => ({
    x: 10 + rand() * 320,
    y: 180 + rand() * 150,
    duration: 900 + Math.round(rand() * 900),
    delay: Math.round(rand() * 1500),
  }));
})();

// ========================================
// MOVING THINGS
// ========================================

type Place = { x: number; y: number; k: number };

const placed = ({ x, y, k }: Place, w: number, h: number) => ({
  position: "absolute" as const,
  left: (x - w / 2) * k,
  top: (y - h) * k,
  width: w * k,
  height: h * k,
});

// A small wave mark that drifts down the river and fades
function Ripple({ x, y, size, delay, k }: Place & { size: number; delay: number }) {
  const t = useLoop(2600, false, delay);
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        placed({ x, y, k }, size, size * 0.4),
        {
          opacity: t.interpolate({
            inputRange: [0, 0.2, 0.8, 1],
            outputRange: [0, 0.9, 0.9, 0],
          }),
          transform: [
            {
              translateY: t.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 18 * k],
              }),
            },
          ],
        },
      ]}
    >
      <Svg width="100%" height="100%" viewBox="0 0 10 4">
        <Path
          d="M0.5,3 Q2.5,0.5 5,2.5 Q7.5,0.5 9.5,3"
          stroke="#FFFFFF"
          strokeWidth={0.9}
          strokeLinecap="round"
          fill="none"
        />
      </Svg>
    </Animated.View>
  );
}

function Smoke({ k, delay }: { k: number; delay: number }) {
  const t = useLoop(3200, false, delay);
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        placed({ x: 265, y: 270, k }, 10, 10),
        {
          opacity: t.interpolate({
            inputRange: [0, 0.15, 1],
            outputRange: [0, 0.7, 0],
          }),
          transform: [
            {
              translateY: t.interpolate({
                inputRange: [0, 1],
                outputRange: [0, -30 * k],
              }),
            },
            {
              translateX: t.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 8 * k],
              }),
            },
            {
              scale: t.interpolate({
                inputRange: [0, 1],
                outputRange: [0.6, 1.8],
              }),
            },
          ],
        },
      ]}
    >
      <Svg width="100%" height="100%" viewBox="0 0 10 10">
        <Circle cx={5} cy={5} r={4.5} fill="#E9ECEF" />
      </Svg>
    </Animated.View>
  );
}

function Deer({ x, y, k, grow }: Place & { grow: number }) {
  const t = useLoop(1800, true);
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        placed({ x, y, k }, 40, 34),
        {
          transformOrigin: "bottom",
          transform: [
            { scale: 0.4 + 0.6 * grow },
            {
              scaleY: t.interpolate({
                inputRange: [0, 1],
                outputRange: [1, 1.03],
              }),
            },
          ],
        },
      ]}
    >
      <Svg width="100%" height="100%" viewBox="0 0 40 34">
        <Ellipse cx={20} cy={33} rx={13} ry={1.6} fill="#000" opacity={0.12} />
        {[10, 14, 23, 27].map((lx) => (
          <Rect key={lx} x={lx} y={21} width={2.2} height={12} rx={1} fill="#8A5529" />
        ))}
        <Ellipse cx={19} cy={18} rx={12} ry={6.5} fill="#B9773E" />
        <Ellipse cx={19} cy={20.5} rx={8} ry={3} fill="#D9A066" />
        <Circle cx={14} cy={16} r={0.9} fill="#F3E0C4" />
        <Circle cx={18} cy={14.5} r={0.9} fill="#F3E0C4" />
        <Circle cx={22} cy={16} r={0.9} fill="#F3E0C4" />
        <Path d="M25,15 L29,5 L33,6 L30,17 Z" fill="#B9773E" />
        <Ellipse cx={33} cy={6} rx={5} ry={3.4} fill="#B9773E" />
        <Circle cx={37.5} cy={6.5} r={0.9} fill="#3B2A1E" />
        <Circle cx={34} cy={5} r={0.7} fill="#1F1611" />
        <Ellipse cx={30} cy={2.8} rx={1.4} ry={2.2} fill="#9C6232" />
        <Path
          d="M32,3 L30,-2 M30.8,0 L28.5,-0.8 M34,3 L35,-2 M34.6,-0.2 L37,-1"
          stroke="#6B4426"
          strokeWidth={0.9}
          strokeLinecap="round"
        />
        <Ellipse cx={7} cy={14} rx={2} ry={1.4} fill="#F3E0C4" />
      </Svg>
    </Animated.View>
  );
}

function Rabbit({ x, y, k, grow, delay }: Place & { grow: number; delay: number }) {
  const t = useLoop(2400, false, delay);
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        placed({ x, y, k }, 20, 18),
        {
          transform: [
            { scale: 0.4 + 0.6 * grow },
            {
              translateY: t.interpolate({
                inputRange: [0, 0.08, 0.16, 0.24, 0.32, 1],
                outputRange: [0, -6 * k, 0, -4 * k, 0, 0],
              }),
            },
          ],
        },
      ]}
    >
      <Svg width="100%" height="100%" viewBox="0 0 20 18">
        <Ellipse cx={10} cy={17.3} rx={7} ry={1} fill="#000" opacity={0.12} />
        <Ellipse cx={9} cy={12.5} rx={6.5} ry={4.6} fill="#CFC6BA" />
        <Circle cx={2.6} cy={11.5} r={2} fill="#FFFFFF" />
        <Circle cx={14.6} cy={8.6} r={3.4} fill="#CFC6BA" />
        <Ellipse cx={13.6} cy={3.6} rx={1.1} ry={3.4} fill="#CFC6BA" />
        <Ellipse cx={15.8} cy={3.8} rx={1.1} ry={3.2} fill="#CFC6BA" />
        <Ellipse cx={15.8} cy={4} rx={0.5} ry={2.2} fill="#F3C4C4" />
        <Circle cx={16} cy={8.2} r={0.7} fill="#2B2B2B" />
        <Circle cx={17.9} cy={9.4} r={0.5} fill="#E599A0" />
      </Svg>
    </Animated.View>
  );
}

function Duck({ x, y, k, grow }: Place & { grow: number }) {
  const swim = useLoop(4200, true);
  const bob = useLoop(900, true);
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        placed({ x, y, k }, 24, 16),
        {
          transform: [
            { scale: 0.4 + 0.6 * grow },
            {
              translateX: swim.interpolate({
                inputRange: [0, 1],
                outputRange: [-8 * k, 8 * k],
              }),
            },
            {
              translateY: bob.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 1.2 * k],
              }),
            },
          ],
        },
      ]}
    >
      <Svg width="100%" height="100%" viewBox="0 0 24 16">
        <Ellipse cx={11} cy={14.5} rx={11} ry={1.6} fill="#FFFFFF" opacity={0.45} />
        <Ellipse cx={11} cy={11} rx={8.6} ry={4.4} fill="#FFFFFF" />
        <Ellipse cx={9} cy={10.4} rx={4.6} ry={2.4} fill="#CED4DA" />
        <Path d="M2.4,10 L0.4,7.6 L3.6,8.8 Z" fill="#FFFFFF" />
        <Rect x={16.2} y={5} width={2.6} height={5} fill="#FFFFFF" />
        <Circle cx={18.4} cy={4.6} r={3.2} fill="#2B8A3E" />
        <Path d="M21.2,4.4 L24,5.2 L21.2,6.2 Z" fill="#F59F00" />
        <Circle cx={19.2} cy={3.8} r={0.6} fill="#111" />
      </Svg>
    </Animated.View>
  );
}

function Firefly({ x, y, k, duration, delay }: Place & { duration: number; delay: number }) {
  const blink = useLoop(duration, true, delay);
  const drift = useLoop(duration * 3, true, delay);
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        placed({ x, y, k }, 10, 10),
        {
          opacity: blink.interpolate({
            inputRange: [0, 1],
            outputRange: [0.15, 1],
          }),
          transform: [
            {
              translateX: drift.interpolate({
                inputRange: [0, 1],
                outputRange: [-5 * k, 5 * k],
              }),
            },
            {
              translateY: drift.interpolate({
                inputRange: [0, 0.5, 1],
                outputRange: [0, -6 * k, 0],
              }),
            },
          ],
        },
      ]}
    >
      <Svg width="100%" height="100%" viewBox="0 0 10 10">
        <Defs>
          <RadialGradient id="vGlow" cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor="#FFF3BF" stopOpacity={1} />
            <Stop offset="0.4" stopColor="#FFE066" stopOpacity={0.6} />
            <Stop offset="1" stopColor="#FFE066" stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Circle cx={5} cy={5} r={5} fill="url(#vGlow)" />
        <Circle cx={5} cy={5} r={1.2} fill="#FFFBE6" />
      </Svg>
    </Animated.View>
  );
}

// ========================================
// READING HOUSE: built step by step (books 8000 to 9000)
// ========================================

function House({ p }: { p: number }) {
  const step = (from: number, to: number) => clamp01((p - from) / (to - from));
  const wall = step(0.1, 0.4);
  const wallH = 20 * wall;
  const roof = step(0.4, 0.6);
  const door = step(0.6, 0.8);
  const chimney = step(0.8, 0.9);
  const light = step(0.9, 1);

  return (
    <G>
      {/* Foundation stones */}
      <Rect x={220} y={309} width={58} height={6} rx={1.5} fill="#9AA0A6" opacity={step(0, 0.1)} />
      <Path d="M232,309 L232,315 M246,309 L246,315 M260,309 L260,315" stroke="#7D838A" strokeWidth={0.8} opacity={step(0, 0.1)} />

      {/* Wooden walls grow upward */}
      {wall > 0 && (
        <G>
          <Rect x={224} y={309 - wallH} width={50} height={wallH} fill="#C98B55" />
          {Array.from({ length: Math.floor(wallH / 4) }, (_, i) => (
            <Path
              key={i}
              d={`M224,${305 - i * 4} L274,${305 - i * 4}`}
              stroke="#A86F3E"
              strokeWidth={0.7}
            />
          ))}
        </G>
      )}

      {/* Chimney */}
      <Rect x={261} y={270} width={7} height={16} fill="#8D5A3B" opacity={chimney} />

      {/* Roof */}
      <Path d="M216,291 L249,264 L282,291 Z" fill="#A33B2B" opacity={roof} />
      <Path d="M216,291 L249,264 L282,291" stroke="#7F2A1E" strokeWidth={1.6} fill="none" opacity={roof} />

      {/* Door and window */}
      <G opacity={door}>
        <Rect x={244} y={296} width={11} height={13} rx={1.5} fill="#6B3F22" />
        <Circle cx={252.5} cy={303} r={0.8} fill="#E9C877" />
        <Rect x={228} y={293} width={11} height={9} fill="#6B3F22" />
        <Rect x={229.2} y={294.2} width={8.6} height={6.6} fill={light > 0 ? mix("#9BC4D9", "#FFE8A3", light) : "#9BC4D9"} />
        <Path d="M233.5,294 L233.5,301 M229,297.5 L238,297.5" stroke="#6B3F22" strokeWidth={0.8} />
      </G>

      {/* Little sign with an open book, and stepping stones to the river */}
      <G opacity={light}>
        <Rect x={285} y={298} width={1.6} height={16} fill="#6B3F22" />
        <Rect x={279} y={293} width={14} height={8} rx={1.5} fill="#E9C877" />
        <Path d="M281.5,298.5 Q283.5,296 286,297.8 Q288.5,296 290.5,298.5" stroke="#6B3F22" strokeWidth={0.9} fill="none" />
        <Ellipse cx={240} cy={320} rx={4} ry={1.6} fill="#ADB5BD" />
        <Ellipse cx={232} cy={327} rx={4.4} ry={1.7} fill="#ADB5BD" />
        <Ellipse cx={226} cy={335} rx={4.8} ry={1.8} fill="#ADB5BD" />
      </G>
    </G>
  );
}

// ========================================
// SCENE
// ========================================

type Props = {
  finished: number;
  // Measured width, used to place the moving things
  width: number;
  fresh?: number;
};

export function ValleyScene({ finished, width, fresh = 0 }: Props) {
  const k = width / W;
  const v: ValleyGrowth = valleyGrowthFor(finished);
  const fruits = Math.ceil(v.fruit * FRUITS.length);
  const complete = v.rainbow >= 1;

  const c = useMemo(
    () => ({
      skyTop: mix("#4AA6E0", "#3D8FD6", v.rainbow),
      skyBottom: mix("#EAF8FC", "#FFF4E0", v.rainbow),
    }),
    [v.rainbow]
  );

  const animals = [0, 1, 2, 3, 4].map((i) => growOf(v.animals, i, 5));

  return (
    <View
      style={s.scene}
      accessible
      accessibilityLabel={`${finished}টি বই শেষ। নদীর উপত্যকা।`}
    >
      {/* SKY, SUN, RAINBOW */}
      <Layer>
        <Defs>
          <LinearGradient id="vSky" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={c.skyTop} />
            <Stop offset="1" stopColor={c.skyBottom} />
          </LinearGradient>
          <RadialGradient id="vSun" cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor="#FFD54F" stopOpacity={0.9} />
            <Stop offset="0.45" stopColor="#FFD54F" stopOpacity={0.35} />
            <Stop offset="1" stopColor="#FFD54F" stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Rect x={0} y={0} width={W} height={H} fill="url(#vSky)" />
        <Circle cx={60} cy={56} r={54} fill="url(#vSun)" />
        <Circle cx={60} cy={56} r={19} fill="#FFD54F" />

        {v.rainbow > 0 &&
          RAINBOW.map((color, i) => {
            const r = 150 - i * 9;
            const len = Math.PI * r;
            return (
              <Path
                key={color}
                d={`M${170 - r},${MEADOW_Y} A${r},${r} 0 0 1 ${170 + r},${MEADOW_Y}`}
                stroke={color}
                strokeWidth={9.5}
                fill="none"
                opacity={0.7}
                strokeDasharray={[len, len]}
                strokeDashoffset={len * (1 - v.rainbow)}
              />
            );
          })}
      </Layer>

      {/* CLOUDS AND BIRDS */}
      <Cloud y={26} scale={1} duration={65000} offset={0.4} k={k} color="#FFFFFF" />
      <Cloud y={70} scale={0.65} duration={85000} offset={0.8} k={k} color="#FFFFFF" />
      <Bird y={52} delay={0} k={k} />
      <Bird y={64} delay={1600} k={k} />

      {/* MOUNTAINS, HILLS, TREE BELT, MEADOW, RIVER */}
      <Layer>
        <Defs>
          <LinearGradient id="vMountain" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#9DB4CC" />
            <Stop offset="1" stopColor="#7891AE" />
          </LinearGradient>
          <LinearGradient id="vMeadow" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#7DCB66" />
            <Stop offset="1" stopColor="#4E9E45" />
          </LinearGradient>
          <LinearGradient id="vWater" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#8DDAF2" />
            <Stop offset="1" stopColor="#3A9AD9" />
          </LinearGradient>
          <ClipPath id="vRiverClip">
            <Rect x={0} y={RIVER_TOP - 2} width={W} height={(H - RIVER_TOP + 4) * v.river} />
          </ClipPath>
        </Defs>

        <Path d={MOUNTAINS} fill="url(#vMountain)" />
        {PEAKS.map((p) => (
          <Path key={p.x} d={snowCap(p)} fill="#FFFFFF" opacity={0.95} />
        ))}
        <Path
          d="M0,250 C60,232 120,256 170,246 C230,234 290,252 340,240 L340,280 L0,280 Z"
          fill="#6FBF6A"
        />

        {BELT.map((t, i) => {
          const fill = mix("#2E7D45", "#1D5E33", t.tone);
          return t.pine ? (
            <PineTree key={`belt${i}`} x={t.x} baseY={t.y} size={t.size} fill={fill} />
          ) : (
            <RoundTree key={`belt${i}`} x={t.x} baseY={t.y} size={t.size} fill={fill} trunk="#5A3B24" />
          );
        })}

        <Path
          d={`M0,${MEADOW_Y} C80,${MEADOW_Y - 8} 250,${MEADOW_Y + 4} 340,${MEADOW_Y - 4} L340,${H} L0,${H} Z`}
          fill="url(#vMeadow)"
        />

        {/* Dry river bed, then water that flows down from the hills */}
        <Path d={RIVER_PATH} fill="#D8C7A0" opacity={0.75} />
        <G clipPath="url(#vRiverClip)">
          <Path d={RIVER_PATH} fill="#CDBB8E" stroke="#CDBB8E" strokeWidth={5} />
          <Path d={RIVER_PATH} fill="url(#vWater)" />
        </G>
      </Layer>

      {/* WAVES on the water that has arrived */}
      {RIPPLES.filter((r) => v.river >= (r.y - RIVER_TOP) / (H - RIVER_TOP) + 0.08).map((r, i) => (
        <Ripple key={`r${i}`} x={r.x} y={r.y} size={r.size} delay={r.delay} k={k} />
      ))}

      {/* SIDE TREES WITH FRUIT, THE HOUSE */}
      <Layer>
        {SIDE_TREES.map((t, i) => (
          <RoundTree key={`side${i}`} x={t.x} baseY={t.y} size={t.size} fill="#3FA24A" trunk="#7A4A2B" />
        ))}
        {FRUITS.slice(0, fruits).map((f, i) => (
          <G key={`fr${i}`}>
            <Path d={`M${f.x},${f.y - 3} L${f.x + 0.8},${f.y - 5}`} stroke="#5C3A1E" strokeWidth={0.8} />
            <Circle cx={f.x} cy={f.y} r={3.3} fill={f.color} />
            <Circle cx={f.x - 1.1} cy={f.y - 1.1} r={0.9} fill="#FFFFFF" opacity={0.7} />
          </G>
        ))}
        {v.house > 0 && <House p={v.house} />}
      </Layer>

      {/* CHIMNEY SMOKE once the house is done */}
      {v.house >= 1 && (
        <>
          <Smoke k={k} delay={0} />
          <Smoke k={k} delay={1100} />
          <Smoke k={k} delay={2200} />
        </>
      )}

      {/* ANIMALS arrive one by one */}
      {animals[0] > 0 && <Deer x={62} y={334} k={k} grow={animals[0]} />}
      {animals[1] > 0 && <Duck x={178} y={322} k={k} grow={animals[1]} />}
      {animals[2] > 0 && <Rabbit x={262} y={344} k={k} grow={animals[2]} delay={0} />}
      {animals[3] > 0 && <Deer x={22} y={350} k={k} grow={animals[3]} />}
      {animals[4] > 0 && <Rabbit x={312} y={350} k={k} grow={animals[4]} delay={900} />}

      {/* FLOWERS AND GRASS in front */}
      <Layer>
        {TUFTS.map((t, i) => (
          <Path
            key={`t${i}`}
            d={`M${t.x - 3},${t.y} Q${t.x - 2},${t.y - t.h * 0.6} ${t.x - 4},${t.y - t.h} Q${t.x},${t.y - t.h * 0.5} ${t.x},${t.y} Q${t.x + 1},${t.y - t.h * 0.7} ${t.x + 3.5},${t.y - t.h * 0.9} Q${t.x + 2},${t.y - t.h * 0.4} ${t.x + 3},${t.y} Z`}
            fill="#3C9A45"
          />
        ))}
        {FLOWERS.map((f, i) => (
          <G key={`f${i}`}>
            <Path d={`M${f.x},${f.y + 6} L${f.x},${f.y}`} stroke="#2F8A3E" strokeWidth={0.9} />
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

      <Butterfly x={90} y={250} delay={0} colors={["#FF922B", "#FFD43B"]} k={k} />
      <Butterfly x={236} y={262} delay={1800} colors={["#BE4BDB", "#F783AC"]} k={k} />

      {/* FIREFLIES when the valley is complete */}
      {complete &&
        FIREFLIES.map((f, i) => (
          <Firefly key={`ff${i}`} x={f.x} y={f.y} k={k} duration={f.duration} delay={f.delay} />
        ))}

      {fresh > 0 &&
        SPARKLES.map((p, i) => (
          <Sparkle key={`sp${i}`} x={p.x} y={p.y + 120} delay={p.delay} k={k} />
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
