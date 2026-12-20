import Link from "next/link";
import Layout from "@/components/Layout";
import Reveal from "@/components/Reveal";
import { education, experience, person, productApproach, skills } from "@/data/content";

export default function About() {
  return (
    <Layout
      title={`About — ${person.name}`}
      description="About Gauransh Kate: product-minded full-stack builder from Pune, India. Skills, training and education."
    >
      <Reveal as="header" className="pageHeader">
        <span className="sectionKicker">About me</span>
        <h1>I map the workflow, build the small version, then test it.</h1>
        <p className="lead">
          I am Gauransh Kate, a product-minded builder from Pune with a B.E. in Information Technology
          (2025). I build software end to end and test it like a user. I use AI tools to move faster,
          and I can talk to engineers in their own language: Java, Spring Boot, React and SQL.
        </p>
      </Reveal>

      <Reveal className="aboutGrid">
        <div>
          <div className="aboutPhoto">
            <img src="/images/profile/gauransh.jpg" alt="Portrait of Gauransh Kate" />
          </div>
          <div className="aboutBlock">
            <h2>Skills</h2>
            {skills.map((group, i) => (
              <Reveal key={group.title} className={`skillGroup tone-${group.tone}`} delay={i * 0.06}>
                <div className="skillHead">
                  <span className="skillDot" aria-hidden="true" />
                  <h3>{group.title}</h3>
                </div>
                {group.note && <p className="skillNote">{group.note}</p>}
                <div className="tagRow">
                  {group.items.map((item) => (
                    <span key={item} className={`tag tag--${group.tone}`}>
                      {item}
                    </span>
                  ))}
                </div>
                {group.proof && (
                  <p className="skillProof">
                    Proof: <Link href={group.proof.href}>{group.proof.text}</Link>
                  </p>
                )}
              </Reveal>
            ))}
          </div>

          <div className="aboutBlock">
            <h2>Languages</h2>
            <div className="tagRow">
              {person.languages.map((language) => (
                <span key={language} className="tag">
                  {language}
                </span>
              ))}
            </div>
          </div>

          <div className="aboutBlock">
            <h2>Contact</h2>
            <p className="lead" style={{ fontSize: "1rem" }}>
              {person.location}
              <br />
              <a href={`mailto:${person.email}`} className="textLink">
                {person.email}
              </a>
              <br />
              <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="textLink">
                linkedin.com/in/gauranshkate26
              </a>
              <br />
              <a href={person.github} target="_blank" rel="noopener noreferrer" className="textLink">
                github.com/kategauransh
              </a>
            </p>
          </div>
        </div>

        <div>
          <div className="aboutBlock" style={{ marginTop: 0 }}>
            <h2>Training</h2>
            <div className="timeline">
              {experience.map((item) => (
                <Reveal key={item.role} className="timelineItem">
                  <div className="timelineTop">
                    <h3>{item.role}</h3>
                    <span className="timelineTime">{item.time}</span>
                  </div>
                  <p className="timelinePlace">{item.place}</p>
                  <ul>
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="aboutBlock">
            <h2>Education and certificates</h2>
            <div className="timeline">
              {education.map((item) => (
                <Reveal key={item.title} className="timelineItem">
                  <div className="timelineTop">
                    <h3>{item.title}</h3>
                    {item.time && <span className="timelineTime">{item.time}</span>}
                  </div>
                  <p className="timelinePlace">{item.place}</p>
                  {item.detail && <p className="timelineDetail">{item.detail}</p>}
                </Reveal>
              ))}
            </div>
          </div>

          <div className="aboutBlock">
            <h2>How I work</h2>
            <p className="lead" style={{ fontSize: "1rem" }}>
              I look for a messy workflow, map the steps, build a small working version and check where
              it breaks. SampleSathi is the clearest example: a paper register, a lab desk that cannot
              see what is late, and patients calling for reports. The fix is one board and one rule:
              each sample gets a promised time, and urgent samples get half of it.
            </p>
          </div>

          <div className="aboutBlock">
            <h2>My product approach</h2>
            <ol className="approachList">
              {productApproach.map((item) => (
                <li key={item.step} className="approachItem">
                  <span className="approachStep">{item.step}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Reveal>
    </Layout>
  );
}
