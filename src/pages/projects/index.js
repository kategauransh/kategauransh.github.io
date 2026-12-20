import Link from "next/link";
import Layout from "@/components/Layout";
import Reveal from "@/components/Reveal";
import Tilt from "@/components/Tilt";
import { ArrowIcon, ExternalIcon } from "@/components/Icons";
import { person, projects, sampleSathi } from "@/data/content";

export default function Projects() {
  const [featured, ...others] = projects;

  return (
    <Layout
      title={`Projects — ${person.name}`}
      description="Projects by Gauransh Kate: SampleSathi case study, Red Ink, wallet and ledger backend, multi-tenant SaaS and Kafka notifications."
    >
      <Reveal as="header" className="pageHeader">
        <span className="sectionKicker">Projects</span>
        <h1>Things I built and tested.</h1>
        <p className="lead">
          Each project below is a working build. SampleSathi has a full case study. I list honestly
          what is live, what is tested and what is not launched yet.
        </p>
      </Reveal>

      <section className="section" style={{ marginTop: 48 }}>
        <Reveal as="article" className="card featured">
          <Tilt className="featuredMedia">
            <img src={featured.cover} alt={`${featured.title} cover`} />
          </Tilt>
          <div className="featuredBody">
            <div className="cardMeta">
              <span>{sampleSathi.meta}</span>
            </div>
            <h3>{featured.title}</h3>
            <p>{featured.summary}</p>
            <div className="tagRow">
              {featured.stack.map((item) => (
                <span key={item} className="tag">
                  {item}
                </span>
              ))}
            </div>
            <div className="btnRow" style={{ marginTop: 8 }}>
              <Link href="/projects/samplesathi" className="btn btnPrimary">
                Read the case study <ArrowIcon />
              </Link>
              <a
                href={featured.demoVideo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btnGhost"
              >
                Watch demo <ExternalIcon />
              </a>
              <a
                href={featured.live}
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
              <article className="card projectCard">
                <Tilt className="projectCardMedia">
                  <img src={project.cover} alt={`${project.title} cover`} loading="lazy" />
                </Tilt>
                <div className="projectCardBody">
                  <div className="cardMeta">
                    <span>{project.kicker}</span>
                    <span>{project.status}</span>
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
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </Layout>
  );
}
