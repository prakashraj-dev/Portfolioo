const stats = [["1+ year", "professional experience"], ["3", "search methods in my C++ database"], ["2", "work products contributed to"]];

export default function Hero() {
  return (
    <section className="pt-8">
      <h1 className="max-w-4xl font-display text-4xl font-bold leading-tight md:text-6xl">
        I build full stack products,{" "}
        <span className="bg-gradient-to-r from-[#8ea6ff] to-[#5eead4] bg-clip-text text-transparent">
          and the engines inside them.
        </span>
      </h1>
      <p className="mt-5 max-w-2xl text-lg">React, Node.js, PostgreSQL, AWS and a vector database in C++.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href="#projects" className="rounded-xl bg-brand px-6 py-3 font-bold">See my projects</a>
        <a href="/resume.pdf" download className="rounded-xl border border-brand px-6 py-3 font-bold text-brand">Download resume</a>
      </div>
      <dl className="mt-10 grid grid-cols-3 gap-3">
        {stats.map(([value, label]) => (
          <div key={label} className="rounded-2xl border border-brand/20 bg-soft p-4">
            <dt className="font-display text-2xl font-bold text-brand md:text-3xl">{value}</dt>
            <dd className="text-sm">{label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}