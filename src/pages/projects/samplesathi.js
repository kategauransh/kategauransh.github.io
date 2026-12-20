import Link from "next/link";
import Layout from "@/components/Layout";
import Reveal from "@/components/Reveal";
import Tilt from "@/components/Tilt";
import { ArrowLeftIcon, ExternalIcon } from "@/components/Icons";
import { person, sampleSathi } from "@/data/content";

export default function SampleSathiCaseStudy() {
  const s = sampleSathi;

  return (
    <Layout
      title="SampleSathi case study — Gauransh Kate"
      description="SampleSathi: a browser-based sample tracker for small diagnostic labs. Problem, what I built, decisions, learnings and next step."
    >
      <Reveal as="header" className="caseHeader">
        <Link href="/projects" className="backLink">
          <ArrowLeftIcon /> All projects
        </Link>
        <h1>{s.title}</h1>
        <p className="caseSubtitle">{s.subtitle}</p>
        <p className="caseMeta">{s.meta}</p>
        <div className="btnRow">
          <a href={s.demoVideo} target="_blank" rel="noopener noreferrer" className="btn btnPrimary">
            Watch the demo <ExternalIcon />
          </a>
          <a href={s.live} target="_blank" rel="noopener noreferrer" className="btn btnGhost">
            Open the live demo <ExternalIcon />
          </a>
          <a href={`mailto:${person.email}`} className="btn btnGhost">
            Ask me about it
          </a>
        </div>
      </Reveal>

      <Reveal className="caseCover" delay={0.1}>
        <Tilt>
          <img src="/images/projects/samplesathi-cover.svg" alt="SampleSathi board with five samples, promised times and one overdue sample in red" />
        </Tilt>
      </Reveal>

      <Reveal className="caseVideo" delay={0.15}>
        <div className="videoFrame">
          <iframe
            src={s.demoVideoEmbed}
            title="SampleSathi demo video"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
        <p className="caseVideoCaption">
          A short walk-through of the board, the promised-time rule and the WhatsApp message copy.
        </p>
      </Reveal>

      <article className="caseBody">
        <Reveal as="section" className="caseSection">
          <h2>The problem</h2>
          <p>{s.problem}</p>
        </Reveal>

        <Reveal as="section" className="caseSection">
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
        </Reveal>

        <Reveal as="section" className="caseSection">
          <h2>What I decided</h2>
          <div className="decisionGrid">
            {s.decisions.map((item) => (
              <div key={item.title} className="decision">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" className="caseSection">
          <h2>What I learned</h2>
          <p>{s.learned}</p>
        </Reveal>

        <Reveal as="section" className="caseSection">
          <h2>Honest limits</h2>
          <div className="callout">
            <ul>
              {s.limits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal as="section" className="caseSection">
          <h2>Next step</h2>
          <div className="nextStep">
            <p>{s.nextStep}</p>
          </div>
        </Reveal>
      </article>
    </Layout>
  );
}
