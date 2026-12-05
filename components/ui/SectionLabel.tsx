/** Outlined eyebrow pill, e.g. "01 · Selected work". */
export function SectionLabel({ index, children, id }: { index?: string; children: React.ReactNode; id?: string }) {
  return (
    <p id={id} className="pill">
      {index && <span className="text-cobalt">{index}</span>}
      <span>{children}</span>
    </p>
  );
}
