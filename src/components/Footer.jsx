import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="bg-ink px-5 py-8 text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap gap-6">
        <a href={`mailto:${profile.email}`}>Email</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </footer>
  );
}