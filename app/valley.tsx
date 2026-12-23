import { useRouter } from "expo-router";

import { ValleyScene } from "../components/forest/ValleyScene";
import { Milestone, WorldCard, WorldPage } from "../components/forest/WorldPage";
import {
  ANIMALS_FULL,
  FOREST_FULL,
  FRUIT_FULL,
  HOUSE_FULL,
  RIVER_FULL,
  VALLEY_FULL,
  valleyStageFor,
} from "../lib/forest";
import { useFinishedCount } from "../lib/useFinishedCount";

const MILESTONES: Milestone[] = [
  { at: RIVER_FULL, icon: "water", text: "পাহাড় থেকে নদী" },
  { at: FRUIT_FULL, icon: "nutrition", text: "গাছ ভরা ফল" },
  { at: ANIMALS_FULL, icon: "paw", text: "হরিণ, খরগোশ আর হাঁস" },
  { at: HOUSE_FULL, icon: "home", text: "নদীর পাড়ে বই পড়ার ঘর" },
  { at: VALLEY_FULL, icon: "sparkles", text: "রংধনু আর জোনাকি" },
];

// Second world, after the forest (books 1000 to 2000)
export default function Valley() {
  const router = useRouter();
  const { count, fresh, loading } = useFinishedCount("valley");
  const locked = count < FOREST_FULL;

  return (
    <WorldPage
      title="নদীর উপত্যকা"
      subtitle={`${FOREST_FULL} বইয়ের পরের জগৎ`}
      loading={loading}
      count={count}
      fresh={locked ? 0 : fresh}
      freshText={`🌊 নতুন ${fresh}টি বই শেষ, উপত্যকা আরো সুন্দর হলো!`}
      stage={
        locked
          ? {
              title: "এখনো বন্ধ 🔒",
              line: `আগে ${FOREST_FULL}টি বই শেষ করে বন পুরো সবুজ করুন।`,
              from: 0,
              to: FOREST_FULL,
              goal: "নদীর উপত্যকা খুলবে",
            }
          : valleyStageFor(count)
      }
      milestones={MILESTONES}
      footnote="আবার পড়া বইও গোনা হয়। History থেকে বই মুছলে উপত্যকাও সেই অনুযায়ী আগের মতো হয়ে যায়।"
      scene={(width) => (
        <ValleyScene
          finished={Math.max(count, FOREST_FULL)}
          width={width}
          fresh={locked ? 0 : fresh}
        />
      )}
    >
      <WorldCard
        emoji="🌳"
        title="আমার বন"
        line="প্রথম জগৎ, যেখান থেকে শুরু"
        onPress={() => router.back()}
      />
    </WorldPage>
  );
}
