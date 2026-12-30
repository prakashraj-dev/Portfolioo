import { experience as e } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience">
      <h2 className="font-display text-3xl font-bold">Experience</h2>
      <p className="mt-2 mb-6">{e.role}, {e.company}</p>
      <div className="grid gap-4 md:grid-cols-2">
        {e.work.map((w) => (
          <article key={w.name} className="flex flex-col rounded-2xl border border-soft p-6">
            <h3 className="font-display text-xl font-bold">{w.name}</h3>
            <p className="my-3">{w.text}</p>
            {w.details.map(([label, info]) => (
              <div key={label} className="mb-4">
                <h4 className="font-semibold text-brand">{label}</h4>
                <p className="text-sm leading-relaxed">{info}</p>
              </div>
            ))}
            <p className="mt-auto text-sm">{w.tags.join(" · ")}</p>
          </article>
        ))}
      </div>
    </section>
  );
}