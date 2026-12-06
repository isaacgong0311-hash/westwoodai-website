import { DISCORD_INVITE } from "@/lib/site";

export interface DiscordStats {
  name: string;
  members: number;
  online: number;
}

/** The code in a discord.gg or discord.com/invite link, or null for any other link (a tinyurl, say). */
export function inviteCode(url: string): string | null {
  return url.match(/^https:\/\/(?:www\.)?(?:discord\.gg|discord\.com\/invite)\/([\w-]+)\/?$/)?.[1] ?? null;
}

/**
 * Live member and online counts for a Discord server (the club's unless
 * another invite code is given), from Discord's public invite endpoint (the
 * same data an invite link preview shows). Cached for an hour. Returns null
 * if Discord is down or the invite expired, and the page just shows the
 * plain link instead.
 */
export async function getDiscordStats(invite: string = DISCORD_INVITE): Promise<DiscordStats | null> {
  try {
    const res = await fetch(`https://discord.com/api/v10/invites/${encodeURIComponent(invite)}?with_counts=true`, {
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
