import "./Footer.css";
import { useEffect, useState } from "react";

const EMAIL = "kheirkheberli@gmail.com";

function CopyEmailButton() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      // Clipboard access can be denied; the address is a mailto link anyway.
    }
  };

  return (
    <button type="button" className="contact__copy" onClick={copy}>
      <span aria-live="polite">{copied ? "Copied" : "Copy address"}</span>
    </button>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <section id="contact" className="contact container">
        <h2>Let’s talk</h2>
        <p className="contact__text">
          I’m open to freelance projects and full-time roles, and I usually
          reply within 24 hours.
        </p>

        <div className="contact__email">
          <a className="link" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <CopyEmailButton />
        </div>

        <ul className="contact__other">
          <li>
            <a className="link" href="tel:+994553221121">
              +994 55 322 11 21
            </a>
          </li>
          <li>
            <a
              className="link"
              href="https://www.linkedin.com/in/ali-kheyirkhabarli-499b6b35b/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </li>
        </ul>
      </section>

      <div className="footer__bottom container">
        <span>© {year} Ali Kheyirkhabarli</span>
        <span>
          Coastline data ©{" "}
          <a
            className="link"
            href="https://www.openstreetmap.org/copyright"
            target="_blank"
            rel="noreferrer"
          >
            OpenStreetMap contributors
          </a>
        </span>
      </div>
    </footer>
  );
}
