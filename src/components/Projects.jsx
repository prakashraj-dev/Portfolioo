import { projects } from "@/data/portfolio";

export default function Projects() {
  return (
    <section id="projects">
      <h2 className="mb-6 font-display text-3xl font-bold">Projects</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article key={p.name} className="flex flex-col rounded-2xl bg-soft p-6">
            <h3 className="font-display text-xl font-bold">{p.name}</h3>
            <p className="my-3">{p.text}</p>
            <p className="mb-4 border-l-2 border-brand pl-3 text-sm">{p.highlight}</p>
            <p className="mb-4 text-sm text-brand">{p.tags.join(" · ")}</p>
            <div className="mt-auto flex gap-4 font-semibold underline">
              <a href={p.link} target="_blank" rel="noreferrer">GitHub</a>
              {p.demo && <a href={p.demo} target="_blank" rel="noreferrer">Live demo</a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}