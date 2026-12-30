import Background from "@/components/Background";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import AskPortfolio from "@/components/AskPortfolio";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Background />
      <Navbar />
      <main className="mx-auto max-w-6xl space-y-20 px-5 py-10">
        <Hero />
        <About />
        <Projects />
        <section>
          <h2 className="mb-6 font-display text-3xl font-bold">Ask my portfolio</h2>
          <AskPortfolio />
        </section>
        <Experience />
        <Skills />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}