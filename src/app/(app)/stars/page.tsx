import { StarsView } from "@/components/stars/stars-view";
import { auth } from "@/lib/auth";
import { hasGithubToken } from "@/lib/oauth-tokens";
import { getStarFindFields } from "@/lib/star-claude-eli5";
import { rowToGithubStar } from "@/lib/star-mapper";
import { store } from "@/lib/store";

export const runtime = "nodejs";

export default async function StarsPage() {
  const session = await auth();
  const userId = session!.user!.id;
  const hasGithub =
    Boolean(session?.hasGithub) || (await hasGithubToken(userId));

  const rows = await store.listStars(userId);
  const list = rows.map((row) => ({
    ...rowToGithubStar(row),
    ...getStarFindFields(row.repoFullName),
  }));

  const lastSynced =
    list.reduce<string | null>((acc, s) => {
      if (!acc) return s.lastSynced;
      return Date.parse(s.lastSynced) > Date.parse(acc) ? s.lastSynced : acc;
    }, null) ?? null;

  return (
    <StarsView
      initialStars={list}
      hasGithub={hasGithub}
      lastSynced={lastSynced}
      autoSyncOnEmpty
    />
  );
}
