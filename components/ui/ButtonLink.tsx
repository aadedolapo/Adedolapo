import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
};

const base =
  "group inline-flex min-h-11 items-center gap-2 rounded-full border-[1.5px] border-ink px-5 text-[0.9375rem] font-semibold text-ink shadow-[3px_3px_0_var(--color-ink)] transition-[transform,box-shadow] duration-150 ease-calm hover:-translate-x-px hover:-translate-y-px hover:shadow-[4px_4px_0_var(--color-ink)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none";
const styles = {
  primary: "bg-amber",
  secondary: "bg-card",
};

export function ButtonLink({ href, children, variant = "primary", external }: Props) {
  const cls = `${base} ${styles[variant]}`;
  const arrow = (
    <span aria-hidden="true" className="transition-transform duration-200 ease-calm group-hover:translate-x-0.5">
      {external ? "↗" : "→"}
    </span>
  );
  if (external || href.startsWith("#") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
        {arrow}
        {external && <span className="sr-only">(opens in a new tab)</span>}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
      {arrow}
    </Link>
  );
}
