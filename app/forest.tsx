import { useRouter } from "expo-router";

import { ForestScene } from "../components/forest/ForestScene";
import { Milestone, WorldCard, WorldPage } from "../components/forest/WorldPage";
import {
  FOREST_FULL,
  GROVE_FULL,
  TREE_FULL,
  VALLEY_FULL,
  stageFor,
} from "../lib/forest";
import { useFinishedCount } from "../lib/useFinishedCount";

const MILESTONES: Milestone[] = [
  { at: TREE_FULL, icon: "leaf", text: "বড় গাছটা পুরো সতেজ" },
  { at: GROVE_FULL, icon: "flower", text: "চারপাশে ছোট গাছ" },
  { at: FOREST_FULL, icon: "earth", text: "পুরো সবুজ বন" },
];

export default function Forest() {
  const router = useRouter();
  const { count, fresh, loading, preview } = useFinishedCount("forest");
  const unlocked = count >= FOREST_FULL;

  const openValley = () =>
    router.push(
      preview === null
        ? "/valley"
        : { pathname: "/valley", params: { preview: String(preview) } }
    );

  return (
    <WorldPage
      title="আমার বন"
      subtitle="প্রতিটা শেষ করা বই গাছকে সতেজ করে"
      loading={loading}
      count={count}
      fresh={fresh}
      freshText={`🌱 নতুন ${fresh}টি বই শেষ, গাছ আরো সতেজ হলো!`}
      stage={stageFor(count)}
      milestones={MILESTONES}
      footnote="আবার পড়া বইও গোনা হয়। History থেকে বই মুছলে গাছও সেই অনুযায়ী আগের মতো হয়ে যায়।"
      scene={(width) => (
        <ForestScene finished={count} width={width} fresh={fresh} />
      )}
    >
      {unlocked ? (
        <WorldCard
          emoji="🏞️"
          title="নতুন জগৎ খুলেছে: নদীর উপত্যকা"
          line={`${FOREST_FULL} থেকে ${VALLEY_FULL}টি বই পর্যন্ত নতুন কিছু অপেক্ষা করছে`}
          onPress={openValley}
        />
      ) : (
        <WorldCard
          emoji="🔒"
          title="পরের জগৎ: নদীর উপত্যকা"
          line={`${FOREST_FULL}টি বই শেষ হলে খুলবে`}
          locked
        />
      )}
    </WorldPage>
  );
}
