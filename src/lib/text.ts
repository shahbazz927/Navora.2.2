export function normalise(value: string): string {
  return value
    .toLowerCase()
    .replace(/[–—]/g, "-")
    .replace(/[^a-z0-9+.#\s/-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const STOPWORDS = new Set(["or", "and", "the", "a", "an", "of", "in", "to", "for", "with", "at", "on"]);

function tokenise(value: string): string[] {
  return value
    .split(/[\s/]+/)
    .map((token) => token.replace(/[^a-z0-9+.#-]/g, ""))
    .filter((token) => token.length > 1 && !STOPWORDS.has(token))
    .map((token) => (token.length > 3 && token.endsWith("s") ? token.slice(0, -1) : token));
}

export function matches(a: string, b: string): boolean {
  const left = normalise(a);
  const right = normalise(b);
  if (!left || !right) return false;
  if (left === right) return true;

  const leftTokens = tokenise(left);
  const rightTokens = tokenise(right);
  if (!leftTokens.length || !rightTokens.length) return false;

  const [small, large] =
    leftTokens.length <= rightTokens.length ? [leftTokens, rightTokens] : [rightTokens, leftTokens];
  return small.every((token) => large.includes(token));
}

export function anyMatch(selected: string[], tags: string[]): string[] {
  const found: string[] = [];
  for (const s of selected) {
    for (const t of tags) {
      if (matches(s, t) && !found.includes(s)) found.push(s);
    }
  }
  return found;
}

export function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

export function unique<T>(items: T[]): T[] {
  return Array.from(new Set(items));
}

export function uid(prefix = "id"): string {
  const random = Math.random().toString(36).slice(2, 10);
  return `${prefix}_${Date.now().toString(36)}_${random}`;
}

export function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function formatSalary(value: string): string {
  return /^[\d.–-]+$/.test(value) ? `₹${value} LPA` : value;
}

export function percent(score: number, max = 100): string {
  return `${Math.round((score / max) * 100)}%`;
}

export function titleCase(value: string): string {
  return value
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function firstDefined<T>(...values: (T | undefined | null)[]): T | undefined {
  return values.find((v) => v !== undefined && v !== null) as T | undefined;
}

export function readingTime(text: string): string {
  const words = text.trim().split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

export function safeExternalUrl(url?: string | null): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.toString() : null;
  } catch {
    return null;
  }
}
