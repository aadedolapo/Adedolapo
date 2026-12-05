export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <li className="rounded-full border border-rule bg-paper px-2.5 py-1 font-mono text-[0.6875rem] leading-none text-ink">
      {children}
    </li>
  );
}

export function TagList({ items, label }: { items: string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <Tag key={t}>{t}</Tag>
      ))}
    </ul>
  );
}
