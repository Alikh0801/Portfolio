import "./Header.css";
import { useEffect, useState } from "react";

const nav = [
  { label: "Projects", id: "projects" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

function currentSection() {
  const { scrollHeight } = document.documentElement;
  // The contact section is short, so it never reaches the reading line itself.
  if (window.innerHeight + window.scrollY >= scrollHeight - 4) return "contact";

  const line = window.innerHeight * 0.4;
  return nav.reduce((current, { id }) => {
    const top = document.getElementById(id)?.getBoundingClientRect().top;
    return top !== undefined && top <= line ? id : current;
  }, "");
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      setActive(currentSection());
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header className={`siteHeader ${scrolled ? "siteHeader--scrolled" : ""}`}>
      <div className="siteHeader__inner container">
        <a className="siteHeader__brand" href="#top">
          Ali Kheyirkhabarli
        </a>
        <nav className="siteHeader__nav" aria-label="Primary">
          {nav.map(({ label, id }) => (
            <a
              key={id}
              className="siteHeader__link"
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
