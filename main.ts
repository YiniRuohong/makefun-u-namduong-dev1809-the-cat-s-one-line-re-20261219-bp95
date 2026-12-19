import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { SENTENCE } from "./sentence.ts";

export const MIN_LENGTH = 1;
export const MAX_LENGTH = 199;

export function validate(text: string): string {
  if (typeof text !== "string") {
    throw new TypeError("entry must be a string");
  }
  if (text.length < MIN_LENGTH || text.length > MAX_LENGTH) {
    throw new RangeError(
      `entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${text.length}`,
    );
  }
  if (text !== text.trimEnd()) {
    throw new Error("entry must not end with whitespace");
  }
  return text;
}

export function run(
  outputPath: string = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt",
): string {
  const text = validate(SENTENCE);
  const target = resolve(outputPath);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, `${text}\n`, "utf8");
  console.log(`wrote ${target}`);
  console.log(`length: ${text.length}`);
  return text;
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  run();
}
