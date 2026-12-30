import { profile } from "@/data/portfolio";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-soft bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-3">
        <a href="#" className="font-display text-lg font-bold">{profile.name}</a>
        <div className="flex gap-5 text-sm">
          {["Projects", "Experience", "Contact"].map((s) => (
            <a key={s} href={`#${s.toLowerCase()}`} className="py-2 transition hover:text-brand">{s}</a>
          ))}
        </div>
      </nav>
    </header>
  );
}