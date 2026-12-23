import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

import { C } from "../../constants/theme";

type Props = {
  name: string | null;
  reading: number;
  finished: number;
  pagesRead: number;
};

const greeting = () => {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return "শুভ সকাল";
  if (hour >= 12 && hour < 17) return "শুভ বিকেল";
  if (hour >= 17 && hour < 21) return "শুভ সন্ধ্যা";
  return "শুভ রাত্রি";
};

const today = () =>
  new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

// Large pages count stays short: 12500 -> 12.5k
const compact = (n: number) =>
  n >= 10000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k` : String(n);

export function StatsCard({ name, reading, finished, pagesRead }: Props) {
  const firstName = name?.trim().split(/\s+/)[0];

  return (
    <View style={s.card}>
      {/* Decorative circles */}
      <View style={[s.circle, s.circleBig]} />
      <View style={[s.circle, s.circleSmall]} />

      <Text style={s.date}>{today()}</Text>
      <Text style={s.greeting} numberOfLines={1}>
        {greeting()}
        {firstName ? `, ${firstName}` : ""}
      </Text>

      <View style={s.stats}>
        <Stat icon="book-outline" value={String(reading)} label="পড়ছেন" />
        <View style={s.divider} />
        <Stat icon="trophy-outline" value={String(finished)} label="শেষ" />
        <View style={s.divider} />
        <Stat icon="layers-outline" value={compact(pagesRead)} label="পাতা পড়া" />
      </View>
    </View>
  );
}

function Stat({
  icon,
  value,
  label,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  value: string;
  label: string;
}) {
  return (
    <View style={s.stat}>
      <Ionicons name={icon} size={16} color={GOLD_LIGHT} />
      <Text style={s.value}>{value}</Text>
      <Text style={s.label}>{label}</Text>
    </View>
  );
}

// Gold that stays readable on the dark green card
const GOLD_LIGHT = "#E9C877";

const s = StyleSheet.create({
  card: {
    backgroundColor: C.accent,
    borderRadius: 24,
    padding: 20,
    marginBottom: 14,
    overflow: "hidden",
    boxShadow: "0px 10px 24px rgba(15, 92, 67, 0.28)",
  },

  circle: {
    position: "absolute",
    borderRadius: 999,
    backgroundColor: "rgba(233, 200, 119, 0.10)",
  },

  circleBig: {
    width: 180,
    height: 180,
    top: -70,
    right: -50,
  },

  circleSmall: {
    width: 90,
    height: 90,
    top: 40,
    right: 70,
  },

  date: {
    color: "rgba(255,255,255,0.75)",
    fontSize: 13,
    fontWeight: "500",
  },

  greeting: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "800",
    marginTop: 4,
    letterSpacing: -0.3,
  },

  stats: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    paddingVertical: 14,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.12)",
  },

  stat: {
    flex: 1,
    alignItems: "center",
    gap: 2,
  },

  value: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "800",
    marginTop: 2,
  },

  label: {
    color: "rgba(255,255,255,0.75)",
    fontSize: 12,
  },

  divider: {
    width: 1,
    height: 36,
    backgroundColor: "rgba(255,255,255,0.18)",
  },
});
