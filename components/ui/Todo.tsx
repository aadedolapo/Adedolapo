import { isTodo, type Maybe } from "@/lib/todo";

const strict = process.env.STRICT_CONTENT === "1";
const dev = process.env.NODE_ENV !== "production";

/** Visible placeholder for owner-supplied content. See lib/todo.ts. */
export function Todo({ note, className = "" }: { note: string; className?: string }) {
  if (strict) throw new Error(`Unresolved content TODO: ${note}`);
  if (!dev) return null;
  return (
    <span
      data-todo=""
      className={`inline-block rounded-sm border border-dashed border-todo/70 px-1.5 py-0.5 align-middle font-mono text-[0.6875rem] leading-snug tracking-normal text-todo normal-case ${className}`}
    >
      TODO · {note}
    </span>
  );
}

/** Renders a confirmed string, or a <Todo> for an unconfirmed one. */
export function TodoText({ value, className }: { value: Maybe<string>; className?: string }) {
  if (isTodo(value)) return <Todo note={value.todo} className={className} />;
  return <>{value}</>;
}
