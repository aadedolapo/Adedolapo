import { profile } from "@/content/profile";
import { isTodo } from "@/lib/todo";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t-[1.5px] border-ink py-10">
      <div className="shell flex flex-col gap-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>
          <span className="font-semibold text-ink">{profile.name}</span> · {profile.title}
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <a className="link" href={`mailto:${profile.email}`}>
              Email
            </a>
          </li>
          <li>
            <a className="link" href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a className="link" href={profile.medium} target="_blank" rel="noopener noreferrer">
              Medium<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          {!isTodo(profile.linkedin) && (
            <li>
              <a className="link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          )}
        </ul>
        <p className="font-mono text-xs">
          © {year} · Hero artwork is procedural, not research data.
        </p>
      </div>
    </footer>
  );
}
