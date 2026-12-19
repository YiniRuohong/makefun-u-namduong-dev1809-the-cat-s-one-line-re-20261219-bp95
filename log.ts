const home = process.env.HOME ?? "";

export function charCount(text: string): string {
  return `${text.length} ${text.length === 1 ? "char" : "chars"}`;
}

export function shortPath(path: string): string {
  if (home.length === 0) return path;
  return path.startsWith(home) ? `~${path.slice(home.length)}` : path;
}

export function label(name: string, value: string): string {
  return `${name}: ${value}`;
}
