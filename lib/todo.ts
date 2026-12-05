/**
 * Owner-supplied facts that are not confirmed yet. Never fill these with guesses.
 * Rendered by <TodoText>/<Todo>: visible amber badge in dev, omitted in production,
 * and a hard build failure when STRICT_CONTENT=1 (use for the launch build).
 */
export type Todo = { readonly todo: string };

export const todo = (note: string): Todo => ({ todo: note });

export const isTodo = (value: unknown): value is Todo =>
  typeof value === "object" && value !== null && "todo" in value;

export type Maybe<T> = T | Todo;
