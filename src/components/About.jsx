import { profile } from "@/data/portfolio";

export default function About() {
  return (
    <section>
      <h2 className="mb-4 font-display text-3xl font-bold">About me</h2>
      <p className="max-w-2xl text-lg">{profile.about}</p>
      {profile.joining && <p className="mt-3 font-semibold text-brand">{profile.joining}</p>}
    </section>
  );
}