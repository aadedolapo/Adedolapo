import { profile } from "@/content/profile";
import { isTodo } from "@/lib/todo";

// Inline SVG marks (no icon dependency). Simple, recognisable shapes at 18px.
const icons = {
  github: (
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  ),
  linkedin: (
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  ),
  // Medium's mark: two ellipses and a narrow bar.
  medium: (
    <path d="M6.77 5.5a6.77 6.77 0 1 1 0 13.54 6.77 6.77 0 0 1 0-13.54Zm10.81.4c1.87 0 3.39 2.85 3.39 6.37s-1.52 6.37-3.39 6.37c-1.87 0-3.39-2.85-3.39-6.37s1.52-6.37 3.39-6.37Zm5.23.66c.66 0 1.19 2.56 1.19 5.71s-.53 5.71-1.19 5.71-1.19-2.56-1.19-5.71.53-5.71 1.19-5.71Z" />
  ),
  email: (
    <path d="M2 4h20a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm0 2v.4l10 6.25L22 6.4V6H2Zm20 2.75-9.47 5.92a1 1 0 0 1-1.06 0L2 8.75V18h20V8.75Z" />
  ),
};

type Link = { key: keyof typeof icons; label: string; href: string; external: boolean };

/** Round outlined icon links for GitHub, LinkedIn and email. */
export function SocialLinks({ className = "" }: { className?: string }) {
  const links: Link[] = [
    { key: "github", label: "GitHub", href: profile.github, external: true },
    ...(!isTodo(profile.linkedin)
      ? [{ key: "linkedin" as const, label: "LinkedIn", href: profile.linkedin, external: true }]
      : []),
    { key: "medium", label: "Medium", href: profile.medium, external: true },
    { key: "email", label: "Email", href: `mailto:${profile.email}`, external: false },
  ];
  return (
    <ul className={`flex items-center gap-2.5 ${className}`} aria-label="Elsewhere">
      {links.map((l) => (
        <li key={l.key}>
          <a
            href={l.href}
            {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            aria-label={l.external ? `${l.label} (opens in a new tab)` : l.label}
            title={l.label}
            className="grid size-11 place-items-center rounded-full border-[1.5px] border-ink bg-card shadow-[3px_3px_0_var(--color-ink)] transition-[transform,box-shadow,background-color,color] duration-150 ease-calm hover:-translate-x-px hover:-translate-y-px hover:bg-ink hover:text-paper hover:shadow-[4px_4px_0_var(--color-ink)]"
          >
            <svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor" aria-hidden="true" focusable="false">
              {icons[l.key]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
