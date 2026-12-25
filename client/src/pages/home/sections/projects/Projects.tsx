import "./Projects.css";
import { useId, useState } from "react";
import { projects, type Project } from "../../../../data/projects";

/** Splits "Payments & ledger — Integrated…" into its heading and its text. */
function splitNote(note: string) {
  const at = note.indexOf(" — ");
  if (at === -1 || at > 60) return { text: note };
  return { heading: note.slice(0, at), text: note.slice(at + 3) };
}

function siteName(url: string) {
  return new URL(url).hostname.replace(/^www\./, "");
}

function ProjectRow({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <article className="project">
      <div className="project__head">
        <h3 className="project__title">{project.title}</h3>
        <a
          className="project__site link"
          href={project.siteUrl}
          target="_blank"
          rel="noreferrer"
        >
          {siteName(project.siteUrl)}
        </a>
      </div>

      <div className="project__body">
        <p>{project.description}</p>
        <p className="project__stack">
          Built with {project.technologies.join(", ")}.
        </p>

        <button
          type="button"
          className="project__toggle"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="project__toggleIcon" aria-hidden="true" />
          What I worked on
        </button>

        <div
          id={panelId}
          className={`project__panel ${open ? "project__panel--open" : ""}`}
          inert={!open}
        >
          <ul className="project__notes">
            {project.responsibilities.map((note) => {
              const { heading, text } = splitNote(note);
              return (
                <li key={note}>
                  {heading && <h4>{heading}</h4>}
                  <p>{text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="projects container">
      <h2>Projects</h2>
      <div className="projects__list">
        {projects.map((project) => (
          <ProjectRow key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
