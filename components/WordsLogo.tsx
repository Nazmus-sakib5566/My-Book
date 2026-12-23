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

// Word meaning logo: a gold tile with an open book,
// "Aa" on the left page and "অ" on the right page
export function WordsLogo({ size = 48 }: { size?: number }) {
  const k = size / GRID;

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
          { color, fontSize: fontSize * k, lineHeight: fontSize * 1.25 * k },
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
      accessibilityLabel="শব্দার্থ"
      accessible
    >
      <Svg width={size} height={size} viewBox={`0 0 ${GRID} ${GRID}`}>
        <Defs>
          <LinearGradient id="wlTile" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor="#E3B14B" />
            <Stop offset="1" stopColor="#9C6A14" />
          </LinearGradient>
        </Defs>

        {/* Tile with a soft shine */}
        <Rect x={0} y={0} width={48} height={48} rx={14} fill="url(#wlTile)" />
        <Circle cx={10} cy={6} r={16} fill="#FFFFFF" opacity={0.12} />

        {/* Book cover peeking under the pages */}
        <Path d="M5,15 L24,18 L43,15 L43,38 L24,41 L5,38 Z" fill="#0F5C43" />

        {/* Two open pages */}
        <Path d="M7,12 Q16,11 23.4,15 L23.4,37 Q16,33.5 7,35 Z" fill="#FFFFFF" />
        <Path
          d="M41,12 Q32,11 24.6,15 L24.6,37 Q32,33.5 41,35 Z"
          fill="#FFF8E7"
        />

        {/* Bookmark ribbon */}
        <Path d="M33,11.6 L37,11.4 L37,20 L35,18.3 L33,20 Z" fill="#C2453F" />
      </Svg>

      {letter("Aa", 7, 14, 16, 19, "#0F5C43", 11)}
      {letter("অ", 25, 15, 16, 19, "#9C6A14", 13)}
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
