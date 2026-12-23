import { Platform, StyleSheet, Text, View } from "react-native";
import Svg, {
  Circle,
  Defs,
  LinearGradient,
  Path,
  Rect,
  Stop,
} from "react-native-svg";

// Drawn on a 48 x 48 grid
const GRID = 48;

// Translation practice logo: an emerald tile with two speech bubbles,
// a white one saying "অ" and a gold one behind it saying "A"
export function TranslateLogo({ size = 48 }: { size?: number }) {
  const k = size / GRID;

  // A letter centered in a bubble (grid units)
  const letter = (
    text: string,
    x: number,
    y: number,
    w: number,
    h: number,
    color: string,
    fontSize: number
  ) => (
    <View
      style={[
        s.letterBox,
        { left: x * k, top: y * k, width: w * k, height: h * k },
      ]}
    >
      <Text
        style={[
          s.letter,
          {
            color,
            fontSize: fontSize * k,
            lineHeight: fontSize * 1.25 * k,
          },
        ]}
        allowFontScaling={false}
      >
        {text}
      </Text>
    </View>
  );

  return (
    <View
      style={{ width: size, height: size }}
      accessibilityLabel="অনুবাদ"
      accessible
    >
      <Svg width={size} height={size} viewBox={`0 0 ${GRID} ${GRID}`}>
        <Defs>
          <LinearGradient id="tlTile" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor="#1E9A6C" />
            <Stop offset="1" stopColor="#0B4D37" />
          </LinearGradient>
          <LinearGradient id="tlGold" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor="#F7D774" />
            <Stop offset="1" stopColor="#C8932A" />
          </LinearGradient>
        </Defs>

        {/* Tile with a soft shine */}
        <Rect x={0} y={0} width={48} height={48} rx={14} fill="url(#tlTile)" />
        <Circle cx={10} cy={6} r={16} fill="#FFFFFF" opacity={0.1} />

        {/* Gold bubble behind, tail on the right */}
        <Rect x={20} y={18} width={22} height={18} rx={6} fill="url(#tlGold)" />
        <Path d="M34,35 L40,41 L29,35 Z" fill="#C8932A" />

        {/* White bubble in front, tail on the left */}
        <Rect x={6} y={8} width={23} height={19} rx={6} fill="#FFFFFF" />
        <Path d="M11,26 L7,32 L17,26 Z" fill="#FFFFFF" />

        {/* Two small arrows: one language to the other */}
        <Path
          d="M31,9 Q37,9 38,14"
          stroke="#F7D774"
          strokeWidth={1.8}
          strokeLinecap="round"
          fill="none"
        />
        <Path d="M36.2,13.2 L38.2,15.6 L39.6,12.6 Z" fill="#F7D774" />
        <Path
          d="M17,40 Q11,40 10,35"
          stroke="#FFFFFF"
          strokeWidth={1.8}
          strokeLinecap="round"
          fill="none"
          opacity={0.85}
        />
        <Path d="M11.8,35.8 L9.8,33.4 L8.4,36.4 Z" fill="#FFFFFF" opacity={0.85} />
      </Svg>

      {letter("অ", 6, 8, 23, 19, "#0F5C43", 13)}
      {letter("A", 20, 18, 22, 18, "#4A3206", 12)}
    </View>
  );
}

const s = StyleSheet.create({
  letterBox: {
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
  },

  letter: {
    fontWeight: "800",
    textAlign: "center",
    // Android adds extra space above text; drop it to keep letters centered
    ...(Platform.OS === "android" ? { includeFontPadding: false } : null),
  },
});
