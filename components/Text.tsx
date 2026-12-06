import { isTodo, type Line, type Todo } from "@/content/site";

const showTodos = process.env.NODE_ENV === "development";

/** Visible in `npm run dev`, removed from production builds. */
export function TodoBadge({ note }: { note: Todo }) {
  if (!showTodos) return null;
  return (
    <span className="my-1 inline-block rounded border border-dashed border-warn px-2 py-0.5 font-mono text-xs text-warn">
      TODO: {note.todo}
    </span>
  );
}

/** Renders a content line, which is either a real string or a TODO. */
export function Text({ line }: { line: Line }) {
  return isTodo(line) ? <TodoBadge note={line} /> : <>{line}</>;
}

/** Drops TODO lines in production so lists never render empty bullets. */
export function visibleLines(lines: Line[]): Line[] {
  return showTodos ? lines : lines.filter((l) => !isTodo(l));
}

/** False for a TODO in production: use it to hide a block that would be empty. */
export function isVisible(line: Line): boolean {
  return showTodos || !isTodo(line);
}