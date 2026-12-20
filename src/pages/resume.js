import Layout from "@/components/Layout";
import {
  DownloadIcon,
  GitHubIcon,
  GlobeIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
} from "@/components/Icons";
import { experience, hero, person, resume } from "@/data/content";

const PDF_HREF = "/Gauransh_Kate_Resume.pdf";

// Keywords and numbers a recruiter scans for. Longer terms first so
// "JavaScript" wins over "Java" and "MySQL" wins over "SQL".
const KEY_TERMS = [
  "Workflow mapping",
  "User flows",
  "Feature scoping",
  "Manual testing",
  "Domain research",
  "AI-assisted prototyping",
  "Spring Boot",
  "REST APIs",
  "Apache Kafka",
  "AWS S3",
  "Razorpay checkout",
  "test mode",
  "optimistic locking",
  "load-tested",
  "tenant-isolated",
  "price calculator",
  "admin order dashboard",
  "secure file upload",
  "turnaround time",
  "no server",
  "no drift",
  "WhatsApp",
  "JavaScript",
  "HTML / CSS",
  "Git / GitHub",
  "React",
  "Kafka",
  "MySQL",
  "Oracle",
  "Java",
  "SQL",
  "Razorpay",
  "pilot",
].sort((a, b) => b.length - a.length);

const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const NUMBER = "\\d[\\d,]*(?:-\\d+)?\\+?%?(?: (?:%|concurrent debits|wallets|test transactions|events per second|tenants|users|test tasks|topics))?";
const HIGHLIGHT = new RegExp(`(${[...KEY_TERMS.map(escape), NUMBER].join("|")})`, "g");

// Wrap keywords and numbers in a span so they stand out on the page and in print.
function highlight(text) {
  return text.split(HIGHLIGHT).map((part, index) =>
    index % 2 === 1 ? (
      <strong key={index} className="resumeKey">
        {part}
      </strong>
    ) : (
      part
    )
  );
}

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
          <p className="resumeAvail">{hero.availability}</p>
          <p className="resumeContact">
            <span className="resumeContactItem">
              <PhoneIcon size={13} />
              {person.phone}
            </span>
            <span className="resumeSep">|</span>
            <a href={`mailto:${person.email}`} className="resumeContactItem">
              <MailIcon size={13} />
              {person.email}
            </a>
            <span className="resumeSep">|</span>
            <a
              href={person.linkedin}
              aria-label="LinkedIn: gauranshkate26"
              title="LinkedIn: linkedin.com/in/gauranshkate26"
              className="resumeContactIcon"
            >
              <LinkedInIcon size={14} />
            </a>
            <a
              href={person.github}
              aria-label="GitHub: kategauransh"
              title="GitHub: github.com/kategauransh"
              className="resumeContactIcon"
            >
              <GitHubIcon size={14} />
            </a>
            <a
              href="https://kategauransh.github.io"
              aria-label="Portfolio: kategauransh.github.io"
              title="Portfolio: kategauransh.github.io"
              className="resumeContactIcon"
            >
              <GlobeIcon size={14} />
            </a>
            <span className="resumeSep">|</span>
            <span className="resumeContactItem">
              <PinIcon size={13} />
              {person.location}
            </span>
          </p>
        </header>

        <section className="resumeSection">
          <h3 className="resumeHeading">Summary</h3>
          <p>{highlight(resume.summary)}</p>
        </section>

        <section className="resumeSection">
          <h3 className="resumeHeading">Skills</h3>
          <div className="resumeSkills">
            {resume.skills.map((group) => (
              <p key={group.title}>
                <strong>{group.title}</strong>
                <span>{group.items.join(" · ")}</span>
              </p>
            ))}
          </div>
        </section>

        <section className="resumeSection">
          <h3 className="resumeHeading">Experience</h3>
          {experience.filter((item) => item.resume).map((item) => (
            <div key={item.role} className="resumeItem">
              <div className="resumeItemTop">
                <strong>{item.role}</strong>
                <span>{item.time}</span>
              </div>
              <p className="resumePlace">{item.place}</p>
              <ul>
                {item.points.map((point) => (
                  <li key={point}>{highlight(point)}</li>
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
                <strong>
                  {project.title}
                  {project.links?.map((link) => (
                    <span key={link.href}>
                      {" · "}
                      <a href={link.href}>{link.label}</a>
                    </span>
                  ))}
                </strong>
                <span>{project.stack}</span>
              </div>
              <ul>
                {project.bullets.map((bullet) => (
                  <li key={bullet}>{highlight(bullet)}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="resumeSection">
          <h3 className="resumeHeading">Education and certificates</h3>
          {resume.education.map((item) => (
            <div key={item.title} className="resumeItem">
              <div className="resumeItemTop">
                <strong>{item.title}</strong>
                {item.time && <span>{item.time}</span>}
              </div>
              <p className="resumePlace">
                {item.place}
                {item.detail ? ` · ${item.detail}` : ""}
              </p>
            </div>
          ))}
        </section>

        <section className="resumeSection">
          <h3 className="resumeHeading">Languages</h3>
          <p>{resume.languages.join(" · ")}</p>
        </section>
      </article>
    </Layout>
  );
}
