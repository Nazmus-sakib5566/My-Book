import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { ReactNode, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { C, MAX_WIDTH } from "../../constants/theme";
import { goBack } from "../../lib/feedback";

export type Milestone = {
  at: number;
  icon: keyof typeof Ionicons.glyphMap;
  text: string;
};

type Stage = {
  title: string;
  line: string;
  from: number;
  to: number;
  goal: string;
};

type Props = {
  title: string;
  subtitle: string;
  loading: boolean;
  count: number;
  fresh: number;
  freshText: string;
  stage: Stage;
  milestones: Milestone[];
  footnote: string;
  // Draws the picture at the measured width
  scene: (width: number) => ReactNode;
  // Extra cards under the stage card
  children?: ReactNode;
};

// Shared screen for the forest and the valley: picture, count, progress
// to the next milestone and the list of milestones
export function WorldPage({
  title,
  subtitle,
  loading,
  count,
  fresh,
  freshText,
  stage,
  milestones,
  footnote,
  scene,
  children,
}: Props) {
  // The scene fills the column it sits in
  const [sceneWidth, setSceneWidth] = useState(0);

  const done = stage.goal === "";
  const progress = done ? 1 : (count - stage.from) / (stage.to - stage.from);
  const left = stage.to - count;

  return (
    <SafeAreaView style={s.safe} edges={["top", "left", "right"]}>
      <StatusBar style="dark" />

      {/* HEADER */}
      <View style={s.header}>
        <Pressable
          style={s.headerButton}
          onPress={goBack}
          hitSlop={4}
          accessibilityLabel="Back"
        >
          <Ionicons name="arrow-back" size={21} color={C.ink} />
        </Pressable>

        <View style={s.flex}>
          <Text style={s.title}>{title}</Text>
          <Text style={s.subtitle}>{subtitle}</Text>
        </View>
      </View>

      {loading ? (
        <View style={s.center}>
          <ActivityIndicator size="large" color={C.accent} />
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={s.content}
          showsVerticalScrollIndicator={false}
        >
          <View
            style={s.sceneCard}
            onLayout={(e) =>
              setSceneWidth(Math.floor(e.nativeEvent.layout.width))
            }
          >
            {sceneWidth > 0 && scene(sceneWidth)}
          </View>

          {fresh > 0 && (
            <View style={s.fresh}>
              <Text style={s.freshText}>{freshText}</Text>
            </View>
          )}

          {/* COUNT + STAGE */}
          <View style={s.card}>
            <View style={s.countRow}>
              <Text style={s.count}>{count}</Text>
              <Text style={s.countLabel}>টি বই শেষ</Text>
            </View>

            <Text style={s.stageTitle}>{stage.title}</Text>
            <Text style={s.stageLine}>{stage.line}</Text>

            {!done && (
              <>
                <View style={s.track}>
                  <View
                    style={[
                      s.fill,
                      {
                        width: `${Math.max(progress * 100, count > stage.from ? 1.5 : 0)}%`,
                      },
                    ]}
                  />
                </View>
                <Text style={s.next}>
                  আর {left}টি বই → {stage.goal}
                </Text>
              </>
            )}
          </View>

          {children}

          {/* MILESTONES */}
          <View style={s.card}>
            {milestones.map((m, i) => {
              const reached = count >= m.at;
              return (
                <View
                  key={m.at}
                  style={[s.milestone, i > 0 && s.milestoneBorder]}
                >
                  <View style={[s.mIcon, reached && s.mIconDone]}>
                    <Ionicons
                      name={reached ? "checkmark" : m.icon}
                      size={18}
                      color={reached ? "#FFFFFF" : C.accent}
                    />
                  </View>
                  <View style={s.flex}>
                    <Text style={s.mText}>{m.text}</Text>
                    <Text style={s.mAt}>{m.at}টি বই</Text>
                  </View>
                  {reached && <Text style={s.mDone}>হয়েছে</Text>}
                </View>
              );
            })}
          </View>

          <Text style={s.footnote}>{footnote}</Text>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

// A wide card button, e.g. the door to the next world
export function WorldCard({
  emoji,
  title,
  line,
  onPress,
  locked,
}: {
  emoji: string;
  title: string;
  line: string;
  onPress?: () => void;
  locked?: boolean;
}) {
  return (
    <Pressable
      style={({ pressed }) => [
        s.door,
        locked && s.doorLocked,
        pressed && !locked && s.doorPressed,
      ]}
      onPress={onPress}
      disabled={locked || !onPress}
      accessibilityRole={locked ? undefined : "button"}
    >
      <Text style={s.doorEmoji}>{emoji}</Text>
      <View style={s.flex}>
        <Text style={[s.doorTitle, locked && s.doorTitleLocked]}>{title}</Text>
        <Text style={[s.doorLine, locked && s.doorLineLocked]}>{line}</Text>
      </View>
      {!locked && <Ionicons name="chevron-forward" size={22} color="#FFFFFF" />}
    </Pressable>
  );
}

const s = StyleSheet.create({
  safe: {
    flex: 1,
    width: "100%",
    maxWidth: MAX_WIDTH,
    alignSelf: "center",
    backgroundColor: C.bg,
  },

  flex: {
    flex: 1,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 16,
  },

  headerButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: C.surface,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    color: C.ink,
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: -0.5,
  },

  subtitle: {
    color: C.muted,
    fontSize: 14,
    marginTop: 2,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  content: {
    paddingHorizontal: 20,
    paddingBottom: 36,
    gap: 14,
  },

  sceneCard: {
    borderRadius: 24,
    boxShadow: "0px 10px 24px rgba(15, 92, 67, 0.18)",
  },

  fresh: {
    backgroundColor: C.goldSoft,
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 14,
  },

  freshText: {
    color: C.ink,
    fontSize: 14,
    fontWeight: "700",
    textAlign: "center",
  },

  card: {
    backgroundColor: C.surface,
    borderRadius: 20,
    padding: 18,
    boxShadow: "0px 3px 12px rgba(19, 41, 31, 0.06)",
  },

  countRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 8,
  },

  count: {
    color: C.accent,
    fontSize: 40,
    fontWeight: "800",
    letterSpacing: -1,
  },

  countLabel: {
    color: C.ink,
    fontSize: 16,
    fontWeight: "600",
  },

  stageTitle: {
    color: C.ink,
    fontSize: 18,
    fontWeight: "800",
    marginTop: 6,
  },

  stageLine: {
    color: C.muted,
    fontSize: 14,
    marginTop: 4,
    lineHeight: 20,
  },

  track: {
    height: 10,
    borderRadius: 5,
    backgroundColor: C.accentSoft,
    marginTop: 16,
    overflow: "hidden",
  },

  fill: {
    height: "100%",
    borderRadius: 5,
    backgroundColor: C.accent,
  },

  next: {
    color: C.gold,
    fontSize: 13,
    fontWeight: "700",
    marginTop: 8,
  },

  door: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: C.accent,
    borderRadius: 20,
    padding: 16,
    boxShadow: "0px 8px 20px rgba(15, 92, 67, 0.28)",
  },

  doorLocked: {
    backgroundColor: C.surface,
    borderWidth: 1.5,
    borderColor: C.border,
    borderStyle: "dashed",
    boxShadow: "none",
  },

  doorPressed: {
    opacity: 0.85,
  },

  doorEmoji: {
    fontSize: 30,
  },

  doorTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },

  doorTitleLocked: {
    color: C.ink,
  },

  doorLine: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 13,
    marginTop: 2,
  },

  doorLineLocked: {
    color: C.muted,
  },

  milestone: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 10,
  },

  milestoneBorder: {
    borderTopWidth: 1,
    borderTopColor: C.border,
  },

  mIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: C.accentSoft,
    justifyContent: "center",
    alignItems: "center",
  },

  mIconDone: {
    backgroundColor: C.accent,
  },

  mText: {
    color: C.ink,
    fontSize: 15,
    fontWeight: "700",
  },

  mAt: {
    color: C.muted,
    fontSize: 13,
    marginTop: 1,
  },

  mDone: {
    color: C.gold,
    fontSize: 13,
    fontWeight: "700",
  },

  footnote: {
    color: C.muted,
    fontSize: 12,
    textAlign: "center",
    lineHeight: 18,
    paddingHorizontal: 10,
  },
});
