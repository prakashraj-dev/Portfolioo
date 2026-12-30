import { skills, education } from "@/data/portfolio";

export default function Skills() {
  return (
    <section>
      <h2 className="mb-6 font-display text-3xl font-bold">Skills and education</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {Object.entries(skills).map(([group, list]) => (
          <div key={group}>
            <h3 className="mb-2 font-semibold text-brand">{group}</h3>
            <ul className="flex flex-wrap gap-2">
              {list.map((s) => (
                <li key={s} className="rounded-full border border-brand/30 bg-soft px-3 py-1 text-sm">{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-8">{education}</p>
    </section>
  );
}