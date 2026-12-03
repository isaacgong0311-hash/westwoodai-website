import { DISCORD_INVITE } from "@/lib/site";

export interface DiscordStats {
  name: string;
  members: number;
  online: number;
}

/**
 * Live member and online counts for the club Discord, from Discord's public
 * invite endpoint (the same data an invite link preview shows). Cached for an
 * hour. Returns null if Discord is down or the invite expired, and the page
 * just shows the plain link instead.
 */
export async function getDiscordStats(): Promise<DiscordStats | null> {
  try {
    const res = await fetch(`https://discord.com/api/v10/invites/${DISCORD_INVITE}?with_counts=true`, {
      next: { revalidate: 3600, tags: ["discord"] },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return null;
    const data = await res.json();
    const members = data.approximate_member_count;
    const online = data.approximate_presence_count;
    if (typeof members !== "number" || typeof online !== "number") return null;
    return { name: data.guild?.name ?? "Discord", members, online };
  } catch {
    return null;
  }
}
