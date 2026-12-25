import "./About.css";
import {
  aboutProfile,
  education,
  experiences,
  languages,
  skills,
} from "../../../../data/about";

const skillGroups = [
  { label: "Strongest in", min: 85, max: 100 },
  { label: "Comfortable with", min: 75, max: 84 },
  { label: "Working knowledge", min: 0, max: 74 },
].map(({ label, min, max }) => ({
  label,
  names: skills
    .filter((s) => s.level >= min && s.level <= max)
    .map((s) => s.name),
}));

export function About() {
  return (
    <section id="about" className="about container">
      <h2>About me</h2>

      <div className="about__grid">
        <aside className="profile">
          <img
            className="profile__photo"
            src={aboutProfile.avatarUrl}
            alt={aboutProfile.name}
            width={720}
            height={864}
            loading="lazy"
          />
          <div>
            <p className="profile__name">{aboutProfile.name}</p>
            <p className="profile__role">{aboutProfile.role}</p>

            <dl className="profile__facts">
              <div>
                <dt>Location</dt>
                <dd>{aboutProfile.location}</dd>
              </div>
              <div>
                <dt>Experience</dt>
                <dd>{aboutProfile.experience}</dd>
              </div>
              {languages.map((l) => (
                <div key={l.name}>
                  <dt>{l.name}</dt>
                  <dd>{l.level}</dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>

        <div className="about__main">
          <section>
            <h3 className="about__heading">Experience</h3>
            <ul>
              {experiences.map((exp) => (
                <li key={exp.role + exp.period} className="entry">
                  <span className="entry__period">{exp.period}</span>
                  <div>
                    <h4 className="entry__title">{exp.role}</h4>
                    <p className="entry__place">{exp.company}</p>
                    <p className="entry__text">{exp.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="about__heading">Education</h3>
            <ul>
              {education.map((ed) => (
                <li key={ed.degree + ed.period} className="entry">
                  <span className="entry__period">{ed.period}</span>
                  <div>
                    <h4 className="entry__title">{ed.degree}</h4>
                    <p className="entry__place">{ed.school}</p>
                    {ed.description && (
                      <p className="entry__text">{ed.description}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="about__heading">Skills</h3>
            <dl>
              {skillGroups.map((group) => (
                <div key={group.label} className="entry">
                  <dt className="entry__period">{group.label}</dt>
                  <dd className="entry__skills">{group.names.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>
    </section>
  );
}
