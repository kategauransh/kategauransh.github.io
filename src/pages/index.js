import Link from "next/link";
import Layout from "@/components/Layout";
import AnimatedText from "@/components/AnimatedText";
import CircularBadge from "@/components/CircularBadge";
import { ArrowIcon, DownloadIcon, ExternalIcon, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/Icons";
import { focus, hero, person, projects, sampleSathi } from "@/data/content";

function ProjectCard({ project }) {
  return (
    <article className="card projectCard">
      <div className="projectCardMedia">
        <img src={project.cover} alt={`${project.title} cover`} loading="lazy" />
      </div>
      <div className="projectCardBody">
        <div className="cardMeta">
          <span>{project.kicker}</span>
          <span>{project.year}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <div className="tagRow">
          {project.stack.map((item) => (
            <span key={item} className="tag">
              {item}
            </span>
          ))}
        </div>
        {project.next && <p className="statusNote">{project.next}</p>}
        <div className="cardFooter">
          <span className="statusNote" style={{ borderLeft: "none", paddingLeft: 0 }}>
            {project.status}
          </span>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  const others = projects.filter((project) => !project.featured);

  return (
    <Layout>
      <section className="hero">
        <div>
          <div className="statusPill">
            <span className="statusDot" />
            {hero.availability}
          </div>
          <p className="heroGreeting">{hero.greeting}</p>
          <h1 className="heroTitle">
            <AnimatedText text={hero.headline} />
          </h1>
          <p className="heroIntro">{hero.intro}</p>
          <div className="btnRow">
            <Link href="/projects/samplesathi" className="btn btnPrimary">
              Read the SampleSathi case study <ArrowIcon />
            </Link>
            <a href="/Gauransh_Kate_Resume.pdf" download className="btn btnGhost">
              Download resume <DownloadIcon />
            </a>
            <a href={`mailto:${person.email}`} className="btn btnGhost">
              Email me
            </a>
          </div>
          <div className="socialRow">
            <a
              href={person.github}
              target="_blank"
              rel="noopener noreferrer"
              className="socialLink"
              aria-label="GitHub"
            >
              <GitHubIcon />
            </a>
            <a
              href={person.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="socialLink"
              aria-label="LinkedIn"
            >
              <LinkedInIcon />
            </a>
            <a href={`mailto:${person.email}`} className="socialLink" aria-label="Email">
              <MailIcon />
            </a>
          </div>
        </div>

        <div className="heroVisual">
          <CircularBadge />
          <div className="heroShot">
            <img src="/images/projects/samplesathi-cover.svg" alt="SampleSathi board with one overdue sample in red" />
          </div>
          <p className="heroCaption">SampleSathi board (demo data). Built and tested by me.</p>
        </div>
      </section>

      <section className="section" aria-label="How I work">
        <div className="focusGrid">
          {focus.map((item, index) => (
            <div key={item.title} className="focusItem">
              <span className={`focusNum focusNum--${item.tone}`}>0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="work">
        <div className="sectionHead">
          <div>
            <span className="sectionKicker">Selected work</span>
            <h2 className="sectionTitle">Projects I built and tested</h2>
          </div>
          <Link href="/projects" className="textLink">
            All projects <ArrowIcon />
          </Link>
        </div>

        <article className="card featured">
          <div className="featuredMedia">
            <img src="/images/projects/samplesathi-cover.svg" alt="SampleSathi board with samples and promised times" />
          </div>
          <div className="featuredBody">
            <div className="cardMeta">
              <span>{sampleSathi.meta}</span>
            </div>
            <h3>SampleSathi</h3>
            <p>
              Small diagnostic labs track samples on paper. The lab desk does not know which sample is
              late, and patients call to ask about reports. SampleSathi is one board that sets a
              promised time for every sample and turns the late ones red.
            </p>
            <div className="tagRow">
              <span className="tag">HTML</span>
              <span className="tag">CSS</span>
              <span className="tag">JavaScript</span>
              <span className="tag">Live demo</span>
            </div>
            <div className="btnRow" style={{ marginTop: 8 }}>
              <Link href="/projects/samplesathi" className="btn btnPrimary">
                Read the case study <ArrowIcon />
              </Link>
              <a
                href={sampleSathi.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btnGhost"
              >
                Open live demo <ExternalIcon />
              </a>
            </div>
            <p className="statusNote">
              Demo only. Prices and TAT are sample data. Not tested with a real lab yet.
            </p>
          </div>
        </article>

        <div className="projectGrid">
          {others.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="cta">
          <div>
            <span className="sectionKicker">Contact</span>
            <h2>Hiring for a Product Associate role?</h2>
            <p>
              I am based in Pune and available to join immediately. Tell me about the workflow your
              team is trying to fix, or ask me anything about SampleSathi.
            </p>
          </div>
          <div className="btnRow">
            <a href={`mailto:${person.email}`} className="btn btnPrimary">
              {person.email}
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
