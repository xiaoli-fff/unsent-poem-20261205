import { mkdirSync, writeFileSync } from "node:fs";

// The title stands apart from the body: it is the heading the
// poem answers to, and the blank line after it is part of the
// layout, not part of either half.
const TITLE = "The Draft That Learned to Wait";

const BODY_LINES: string[] = [
  "I typed it at 2 a.m. — I miss you —",
  "then watched the cursor blink it back to nothing.",
  "It lives in my drafts now, rent-free,",
  "a small tenant who never knocks,",
  "who waters the silence every night",
  "and asks for nothing but the door.",
  "Some nights I open it just to hear",
  "the words breathe again, then close it,",
  "gentle as a nurse, gentle as a thief.",
  "It never asked to be sent.",
  "It only asked to be true.",
];

// The poem, reassembled in reading order: title, blank line, body.
const LINES: string[] = [TITLE, "", ...BODY_LINES];

// The newline separator between lines, named so the join
// rule is explicit and changeable in one place.
const JOIN_SEPARATOR = "\n";

// One pass over the lines: join them with newlines, keeping the
// blank line after the title exactly as written.
function buildPoem(lines: string[]): string {
  return lines.join(JOIN_SEPARATOR);
}

function entryPoem(): string {
  return buildPoem(LINES);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryPoem(), "utf8");
