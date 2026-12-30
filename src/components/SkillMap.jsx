const dots = [
  ["React", 10, 18], ["C++17", 36, 56], ["Docker", 66, 20], ["Node.js", 46, 36],
  ["AWS EC2", 60, 68], ["Flutter", 14, 82], ["PostgreSQL", 28, 30], ["RAG", 68, 46],
  ["MongoDB", 12, 54], ["Firebase", 44, 84],
];

export default function SkillMap({ matches }) {
  const lit = new Set(matches.flatMap((m) => m.tags));

  return (
    <div className="relative h-72 rounded-2xl bg-soft lg:h-auto lg:min-h-80">
      {dots.map(([name, x, y]) => (
        <span key={name} style={{ left: `${x}%`, top: `${y}%` }}
          className={`absolute flex items-center gap-1.5 text-xs sm:text-sm ${lit.has(name) ? "font-bold text-brand" : ""}`}>
          <span className={`rounded-full transition-all duration-500 ${lit.has(name) ? "size-4 bg-brand" : "size-2.5 bg-ink/30"}`} />
          {name}
        </span>
      ))}
    </div>
  );
}