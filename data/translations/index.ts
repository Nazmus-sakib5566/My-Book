import { PARAGRAPHS } from "./paragraphs";
import { bangladesh } from "./topics/bangladesh";
import { daily } from "./topics/daily";
import { economy } from "./topics/economy";
import { education } from "./topics/education";
import { environment } from "./topics/environment";
import { health } from "./topics/health";
import { international } from "./topics/international";
import { proverbs } from "./topics/proverbs";
import { science } from "./topics/science";
import { society } from "./topics/society";
import { TopicData } from "./types";

export type Direction = "bnToEn" | "enToBn";

export type Sentence = {
  id: string;
  no: number;
  topic: string;
  // Only paragraphs have a title
  title?: string;
  question: string;
  answer: string;
};

export const TOPICS: TopicData[] = [
  daily,
  education,
  health,
  environment,
  science,
  economy,
  bangladesh,
  society,
  international,
  proverbs,
];

// Flat, numbered list for one direction. Ids stay stable as long as
// sentences are only added at the end of a topic.
function build(direction: Direction): Sentence[] {
  const list: Sentence[] = [];

  for (const topic of TOPICS) {
    topic[direction].forEach(([question, answer], index) => {
      list.push({
        id: `${direction}:${topic.key}:${index}`,
        no: list.length + 1,
        topic: topic.key,
        question,
        answer,
      });
    });
  }

  return list;
}

export const SENTENCES: Record<Direction, Sentence[]> = {
  bnToEn: build("bnToEn"),
  enToBn: build("enToBn"),
};

export const TOTAL_SENTENCES =
  SENTENCES.bnToEn.length + SENTENCES.enToBn.length;

// Paragraphs, kept in topic order. Ids use the index within the topic,
// so they stay stable when a paragraph is added at the end of a topic.
function buildParagraphs(direction: Direction): Sentence[] {
  const items = PARAGRAPHS[direction];
  const list: Sentence[] = [];

  for (const topic of TOPICS) {
    items
      .filter((p) => p.topic === topic.key)
      .forEach((p, index) => {
        list.push({
          id: `para:${direction}:${topic.key}:${index}`,
          no: list.length + 1,
          topic: topic.key,
          title: p.title,
          question: p.text,
          answer: p.translation,
        });
      });
  }

  return list;
}

export const PARAGRAPH_LIST: Record<Direction, Sentence[]> = {
  bnToEn: buildParagraphs("bnToEn"),
  enToBn: buildParagraphs("enToBn"),
};

export const TOTAL_PARAGRAPHS =
  PARAGRAPH_LIST.bnToEn.length + PARAGRAPH_LIST.enToBn.length;

export function getTopic(key: string): TopicData | undefined {
  return TOPICS.find((t) => t.key === key);
}
