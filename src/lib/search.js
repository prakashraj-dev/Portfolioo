import { projects, experience } from "@/data/portfolio";

const items = [...projects, ...experience.work];
const skip = new Set(["has", "he", "used", "does", "know", "the", "with", "and", "any", "can", "you"]);

export function search(query) {
  const words = query.toLowerCase().split(/[^a-z0-9+.]+/)
    .map((w) => w.replace(/\.+$/, ""))
    .filter((w) => w && !skip.has(w));

  return items
    .map((item) => {
      const terms = [item.name, item.text, ...item.tags].join(" ").toLowerCase().split(/[^a-z0-9+.]+/)
        .map((t) => t.replace(/\.+$/, ""));
      const score = words.filter((w) => terms.some((t) => t === w || (w.length > 2 && t.startsWith(w)))).length;
      return { ...item, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}