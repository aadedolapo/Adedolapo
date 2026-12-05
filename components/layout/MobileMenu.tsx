"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

export function MobileMenu({ items }: { items: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="flex min-h-11 items-center gap-2 rounded-full border-[1.5px] border-ink bg-card px-4 font-mono text-xs tracking-[0.08em] text-ink uppercase"
      >
        {open ? "Close" : "Menu"}
        <span aria-hidden="true" className="relative block h-2.5 w-4">
          <span className={`absolute inset-x-0 top-0 h-px bg-current transition-transform ${open ? "translate-y-[5px] rotate-45" : ""}`} />
          <span className={`absolute inset-x-0 bottom-0 h-px bg-current transition-transform ${open ? "-translate-y-[4px] -rotate-45" : ""}`} />
        </span>
      </button>
      <nav
        id={id}
        aria-label="Primary"
        hidden={!open}
        className="fixed inset-x-0 top-(--nav-h) border-y-[1.5px] border-ink bg-paper"
      >
        <ul className="shell flex flex-col py-4">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center border-b border-rule font-display text-xl font-bold last:border-0"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
