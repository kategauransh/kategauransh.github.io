import Layout from "@/components/Layout";
import { DownloadIcon } from "@/components/Icons";
import { education, experience, person, resume, skills } from "@/data/content";

const PDF_HREF = "/Gauransh_Kate_Resume.pdf";

export default function Resume() {
  return (
    <Layout
      title={`Resume — ${person.name}`}
      description="Resume of Gauransh Kate, Product Associate candidate and full-stack builder in Pune. Read it here or download the PDF."
    >
      <div className="resumeTop no-print">
        <div>
          <span className="sectionKicker">Resume</span>
          <h1>My resume, on one page.</h1>
          <p className="lead">
            Product Associate candidate and full-stack builder in Pune. Read it here, or download
            the PDF to share with a hiring team.
          </p>
        </div>
        <div className="btnRow">
          <a href={PDF_HREF} download className="btn btnPrimary">
            Download PDF <DownloadIcon />
          </a>
          <button type="button" className="btn btnGhost" onClick={() => window.print()}>
            Print this page
          </button>
        </div>
      </div>

      <article className="resumeSheet" aria-label={`Resume of ${person.name}`}>
        <header className="resumeHead">
          <h2 className="resumeName">{person.name}</h2>
          <p className="resumeRole">{resume.role}</p>
          <p className="resumeContact">
            <span>{person.location}</span>
            <span>{person.phone}</span>
            <a href={`mailto:${person.email}`}>{person.email}</a>
            <a href="https://kategauransh.github.io">kategauransh.github.io</a>
            <a href={person.linkedin}>linkedin.com/in/gauranshkate26</a>
            <a href={person.github}>github.com/kategauransh</a>
          </p>
        </header>

        <section className="resumeSection">
          <h3 className="resumeHeading">Profile</h3>
          <p>{resume.summary}</p>
        </section>

        <section className="resumeSection">
          <h3 className="resumeHeading">Skills</h3>
          <div className="resumeSkills">
            {skills.map((group) => (
              <p key={group.title}>
                <strong>{group.title}</strong>
                <span>{group.items.join(" · ")}</span>
              </p>
            ))}
          </div>
        </section>

        <section className="resumeSection">
          <h3 className="resumeHeading">Training</h3>
          {experience.map((item) => (
            <div key={item.role} className="resumeItem">
              <div className="resumeItemTop">
                <strong>{item.role}</strong>
                <span>{item.time}</span>
              </div>
              <p className="resumePlace">{item.place}</p>
              <ul>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="resumeSection">
          <h3 className="resumeHeading">Projects</h3>
          {resume.projects.map((project) => (
            <div key={project.title} className="resumeItem">
              <div className="resumeItemTop">
                <strong>{project.title}</strong>
                <span>{project.stack}</span>
              </div>
              <p>{project.text}</p>
            </div>
          ))}
        </section>

        <section className="resumeSection">
          <h3 className="resumeHeading">Education and certificates</h3>
          {education.map((item) => (
            <div key={item.title} className="resumeItem">
              <div className="resumeItemTop">
                <strong>{item.title}</strong>
                {item.time && <span>{item.time}</span>}
              </div>
              <p>
                {item.place}
                {item.detail ? ` · ${item.detail}` : ""}
              </p>
            </div>
          ))}
        </section>

        <section className="resumeSection">
          <h3 className="resumeHeading">Languages</h3>
          <p>{person.languages.join(" · ")}</p>
        </section>
      </article>
    </Layout>
  );
}
