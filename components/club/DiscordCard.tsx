import NewTabNote from "@/components/ui/NewTabNote";
import { getDiscordStats, inviteCode } from "@/lib/discord";
import { DISCORD_INVITE, LINKS } from "@/lib/site";

interface DiscordCardProps {
  className?: string;
  /** Another server's invite link, like the hackathon's. Defaults to the club Discord. */
  href?: string;
  /** Shown when the live counts can't load. */
  name?: string;
  blurb?: string;
}

/**
 * A Discord server with live counts pulled from Discord's public invite info
 * (refreshed hourly). Falls back to a plain invite if the counts can't load,
 * or if the link isn't a discord.gg invite.
 */
export default async function DiscordCard({
  className = "",
  href = LINKS.discord,
  name = "Club Discord",
  blurb = "Meeting reminders and help between meetings.",
}: DiscordCardProps) {
  const invite = href === LINKS.discord ? DISCORD_INVITE : inviteCode(href);
  const stats = invite ? await getDiscordStats(invite) : null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`lift group flex items-center gap-4 rounded-lg bg-white p-5 shadow-card ${className}`}
    >
      <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#5865f2]">
        {/* Discord's mark, simplified. */}
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-[#fff]">
          <path d="M19.6 5.3A16.7 16.7 0 0 0 15.4 4l-.5 1a15.4 15.4 0 0 0-5.8 0l-.5-1a16.6 16.6 0 0 0-4.2 1.3C1.8 9.3 1.1 13.2 1.4 17a16.8 16.8 0 0 0 5.1 2.6l1.1-1.8a10.8 10.8 0 0 1-1.7-.8l.4-.3a12 12 0 0 0 11.4 0l.4.3a10.9 10.9 0 0 1-1.7.8l1.1 1.8a16.7 16.7 0 0 0 5.1-2.6c.4-4.4-.7-8.3-2.9-11.7ZM8.5 14.7c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Zm7 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Z" />
        </svg>
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-display text-lg font-semibold tracking-tight text-ink group-hover:text-accent">
          {stats ? stats.name : name}
        </span>
        <span className="mt-0.5 block text-sm text-ink-muted">
          {stats ? (
            <>
              {stats.members} members
              <span aria-hidden="true"> · </span>
              <span className="inline-flex items-center gap-1.5">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#2f9e62]" />
                {stats.online} online now
              </span>
            </>
          ) : (
            blurb
          )}
        </span>
      </span>
      <span aria-hidden="true" className="text-xl text-ink-muted transition-transform group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
        →
      </span>
      <NewTabNote />
    </a>
  );
}
