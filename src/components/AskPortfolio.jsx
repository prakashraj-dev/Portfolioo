"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { search } from "@/lib/search";
import SkillMap from "./SkillMap";

export default function AskPortfolio() {
  const [query, setQuery] = useState("Has he used Docker?");
  const [asked, setAsked] = useState(query);
  const results = search(asked);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div>
        <form onSubmit={(e) => { e.preventDefault(); setAsked(query); }} className="flex gap-2">
          <input aria-label="Ask my portfolio" value={query} onChange={(e) => setQuery(e.target.value)}
            className="h-12 min-w-0 flex-1 rounded-xl border-2 border-ink px-4" />
          <button className="h-12 rounded-xl bg-brand px-5 font-bold text-white transition hover:-translate-y-0.5 hover:shadow-lg">Search</button>
        </form>
        <p className="mt-2 text-sm">A small keyword search over my work.</p>
        <div aria-live="polite" className="mt-4 space-y-3">
          {results.length === 0 && <p>No match. Try React, Docker or Flutter.</p>}
          {results.map((r) => (
            <motion.div key={r.name} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl bg-soft p-4">
              <h3 className="font-display font-bold">{r.name}</h3>
              <p className="text-sm">{r.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
      <SkillMap matches={results} />
    </div>
  );
}