import Link from "next/link";
import Layout from "@/components/Layout";
import { ArrowLeftIcon, ExternalIcon } from "@/components/Icons";
import { person, sampleSathi } from "@/data/content";

export default function SampleSathiCaseStudy() {
  const s = sampleSathi;

  return (
    <Layout
      title="SampleSathi case study — Gauransh Kate"
      description="SampleSathi: a browser-based sample tracker for small diagnostic labs. Problem, what I built, decisions, learnings and next step."
    >
      <header className="caseHeader">
        <Link href="/projects" className="backLink">
          <ArrowLeftIcon /> All projects
        </Link>
        <h1>{s.title}</h1>
        <p className="caseSubtitle">{s.subtitle}</p>
        <p className="caseMeta">{s.meta}</p>
        <div className="btnRow">
          <a href={s.live} target="_blank" rel="noopener noreferrer" className="btn btnPrimary">
            Open the live demo <ExternalIcon />
          </a>
          <a href={`mailto:${person.email}`} className="btn btnGhost">
            Ask me about it
          </a>
        </div>
      </header>

      <div className="caseCover">
        <img src="/images/projects/samplesathi-cover.svg" alt="SampleSathi board with five samples, promised times and one overdue sample in red" />
      </div>

      <article className="caseBody">
        <section className="caseSection">
          <h2>The problem</h2>
          <p>{s.problem}</p>
        </section>

        <section className="caseSection">
          <h2>What I built</h2>
          <p>SampleSathi is one simple board that sets a promised time for each sample and shows its stage.</p>
          <div className="flow" aria-label="Sample stages">
            {s.stages.map((stage, index) => (
              <span key={stage} style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                <span className="flowStep">{stage}</span>
                {index < s.stages.length - 1 && <span className="flowArrow">→</span>}
              </span>
            ))}
          </div>
          <ul className="caseList" style={{ marginTop: 20 }}>
            {s.built.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="caseSection">
          <h2>What I decided</h2>
          <div className="decisionGrid">
            {s.decisions.map((item) => (
              <div key={item.title} className="decision">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="caseSection">
          <h2>What I learned</h2>
          <p>{s.learned}</p>
        </section>

        <section className="caseSection">
          <h2>Honest limits</h2>
          <div className="callout">
            <ul>
              {s.limits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="caseSection">
          <h2>Next step</h2>
          <div className="nextStep">
            <p>{s.nextStep}</p>
          </div>
        </section>
      </article>
    </Layout>
  );
}
