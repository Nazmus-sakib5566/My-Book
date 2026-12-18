import { Ionicons } from "@expo/vector-icons";

// [question, answer]
// bnToEn: [বাংলা, English]   enToBn: [English, বাংলা]
export type Pair = [string, string];

export type TopicData = {
  key: string;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  bnToEn: Pair[];
  enToBn: Pair[];
};
