import { About } from "./sections/about";
import { Hero } from "./sections/hero";
import { Projects } from "./sections/projects";

export function Home() {
  return (
    <main>
      <Hero />
      <Projects />
      <About />
    </main>
  );
}
