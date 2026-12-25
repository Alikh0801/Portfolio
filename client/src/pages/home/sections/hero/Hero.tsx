import "./Hero.css";
import { AbsheronChart } from "./AbsheronChart";

export function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero__map">
        <AbsheronChart />
      </div>

      <div className="hero__content container">
        <h1 className="hero__title">
          I build web and mobile products, from the database to the interface
        </h1>

        <p className="hero__text">
          Full-stack and mobile developer in Baku. Right now I’m building{" "}
          <a className="link" href="https://flareaz.app/">
            Flare
          </a>
          , a roadside assistance marketplace.
        </p>

        <div className="hero__actions">
          <a className="hero__primary" href="#contact">
            Let’s talk
          </a>
          <a className="link" href="#projects">
            See my projects
          </a>
        </div>
      </div>
    </section>
  );
}
