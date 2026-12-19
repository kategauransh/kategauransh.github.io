import Link from "next/link";
import Layout from "@/components/Layout";
import { ArrowIcon, ExternalIcon } from "@/components/Icons";
import { person, projects, sampleSathi } from "@/data/content";

export default function Projects() {
  const [featured, ...others] = projects;

  return (
    <Layout
      title={`Projects — ${person.name}`}
      description="Projects by Gauransh Kate: SampleSathi case study, Red Ink, wallet and ledger backend, multi-tenant SaaS and Kafka notifications."
    >
      <header className="pageHeader">
        <span className="sectionKicker">Projects</span>
        <h1>Things I built and tested.</h1>
        <p className="lead">
          Each project below is a working build. SampleSathi has a full case study. I list honestly
          what is live, what is tested and what is not launched yet.
        </p>
      </header>

      <section className="section" style={{ marginTop: 48 }}>
        <article className="card featured">
          <div className="featuredMedia">
            <img src={featured.cover} alt={`${featured.title} cover`} />
          </div>
          <div className="featuredBody">
            <div className="cardMeta">
              <span>{sampleSathi.meta}</span>
              <span>{featured.status}</span>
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
        </article>

        <div className="projectGrid">
          {others.map((project) => (
            <article key={project.slug} className="card projectCard">
              <div className="projectCardMedia">
                <img src={project.cover} alt={`${project.title} cover`} loading="lazy" />
              </div>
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
          ))}
        </div>
      </section>
    </Layout>
  );
}
