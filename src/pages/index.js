import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Layout from "@/components/Layout";
import Typewriter from "@/components/Typewriter";
import FloatingShapes from "@/components/FloatingShapes";
import Tilt from "@/components/Tilt";
import Highlight from "@/components/Highlight";
import Counter from "@/components/Counter";
import CircularBadge from "@/components/CircularBadge";
import Reveal from "@/components/Reveal";
import { ArrowIcon, DownloadIcon, ExternalIcon, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/Icons";
import { focus, hero, person, projects, sampleSathi } from "@/data/content";

function ProjectCard({ project }) {
  return (
    <article className="card projectCard">
      <Tilt className="projectCardMedia">
        <img src={project.cover} alt={`${project.title} cover`} loading="lazy" />
      </Tilt>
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
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 600], [0, reduce ? 0 : -40]);

  const others = projects.filter((project) => !project.featured);

  return (
    <Layout>
      <section className="hero">
        <FloatingShapes />
        <div>
          <div className="statusPill">
            <span className="statusDot" />
            {hero.availability}
          </div>
          <p className="heroGreeting">{hero.greeting}</p>
          <h1 className="heroTitle">
            <Typewriter text={hero.headline} />
          </h1>
          <p className="heroIntro">
            {(() => {
              const phrase = hero.introHighlight;
              const idx = phrase ? hero.intro.indexOf(phrase) : -1;
              if (idx === -1) return hero.intro;
              return (
                <>
                  {hero.intro.slice(0, idx)}
                  <Highlight>{phrase}</Highlight>
                  {hero.intro.slice(idx + phrase.length)}
                </>
              );
            })()}
          </p>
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

        <motion.div style={{ y: parallaxY }} className="heroVisual">
          <Reveal className="heroVisual" delay={0.15}>
            <CircularBadge />
            <Tilt className="heroShot">
              <img src="/images/profile/gauransh.jpg" alt="Portrait of Gauransh Kate" />
            </Tilt>
            <p className="heroCaption">Gauransh Kate — Product Associate candidate, Pune.</p>
          </Reveal>
        </motion.div>
      </section>

      <section className="section" aria-label="How I work">
        <div className="focusGrid">
          {focus.map((item, index) => (
            <Reveal key={item.title} as="div" className="focusItem" delay={index * 0.1}>
              <span className={`focusNum focusNum--${item.tone}`}>0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section" aria-label="By the numbers">
        <div className="statsGrid">
          <div className="stat">
            <div className="statNum"><Counter value={4} /></div>
            <div className="statLabel">Projects built</div>
          </div>
          <div className="stat">
            <div className="statNum"><Counter value={3} /></div>
            <div className="statLabel">Languages spoken</div>
          </div>
          <div className="stat">
            <div className="statNum"><Counter value={1000} suffix="+" /></div>
            <div className="statLabel">Wallets load-tested</div>
          </div>
          <div className="stat">
            <div className="statNum"><Counter value={250} suffix="+" /></div>
            <div className="statLabel">Events per second</div>
          </div>
        </div>
      </section>

      <section className="section" id="work">
        <div className="sectionHead">
          <div>
            <span className="sectionKicker">Selected work</span>
            <h2 className="sectionTitle">
              Projects I <Highlight>built and tested</Highlight>
            </h2>
          </div>
          <Link href="/projects" className="textLink">
            All projects <ArrowIcon />
          </Link>
        </div>

        <Reveal as="article" className="card featured">
          <Tilt className="featuredMedia">
            <img src="/images/projects/samplesathi-cover.svg" alt="SampleSathi board with samples and promised times" />
          </Tilt>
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
                href={sampleSathi.demoVideo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btnGhost"
              >
                Watch demo <ExternalIcon />
              </a>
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
        </Reveal>

        <div className="projectGrid">
          {others.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.08}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <Reveal className="cta">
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
        </Reveal>
      </section>
    </Layout>
  );
}
