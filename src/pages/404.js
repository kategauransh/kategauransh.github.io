import Link from "next/link";
import Layout from "@/components/Layout";
import Reveal from "@/components/Reveal";
import { ArrowLeftIcon } from "@/components/Icons";

export default function NotFound() {
  return (
    <Layout title="Page not found — Gauransh Kate">
      <section className="section" style={{ paddingTop: 48 }}>
        <Reveal className="cta">
          <div>
            <span className="sectionKicker">404</span>
            <h2>That page does not exist.</h2>
            <p>The link may be broken or the page may have moved.</p>
          </div>
          <div className="btnRow">
            <Link href="/" className="btn btnPrimary">
              Go home <ArrowLeftIcon />
            </Link>
          </div>
        </Reveal>
      </section>
    </Layout>
  );
}
