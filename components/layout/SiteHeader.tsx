import Link from "next/link";
import { profile } from "@/content/profile";
import { MobileMenu } from "./MobileMenu";

// Homepage sections plus built routes. Links to unbuilt routes stay hidden rather than dead (ARCHITECTURE §3).
// next/link adds the GitHub Pages basePath; a plain <a href="/…"> would not.
export const navItems = [
  { href: "/#about", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#education", label: "Education" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 h-(--nav-h) bg-paper/90 backdrop-blur-sm">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-10 focus:rounded-full focus:bg-amber focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <div className="shell flex h-full items-center justify-between gap-6">
        <Link href="/" className="font-display text-[1.375rem] font-extrabold tracking-[-0.03em]" aria-label={`${profile.name}, home`}>
          {profile.name}
          <span className="text-cobalt">.</span>
        </Link>
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-0.5 rounded-full border-[1.5px] border-ink bg-card p-1 text-[0.9375rem] font-medium">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded-full px-4 py-2 transition-colors duration-200 hover:bg-ink hover:text-paper"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <MobileMenu items={navItems} />
      </div>
    </header>
  );
}
