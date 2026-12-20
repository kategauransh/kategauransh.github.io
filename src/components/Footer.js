import { person } from "@/data/content";

export default function Footer() {
  return (
    <footer className="footer no-print">
      <div className="footerInner">
        <span>© {new Date().getFullYear()} {person.name}. Built with Next.js.</span>
        <div className="footerLinks">
          <a href={person.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={person.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={`mailto:${person.email}`}>Email</a>
          <a href={person.github + "/samplesathi"} target="_blank" rel="noopener noreferrer">
            SampleSathi demo
          </a>
        </div>
      </div>
    </footer>
  );
}
