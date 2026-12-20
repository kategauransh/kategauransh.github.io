import Head from "next/head";
import { useEffect, useState } from "react";
import NavBar from "./NavBar";
import Footer from "./Footer";
import AskChat from "./AskChat";
import BackToTop from "./BackToTop";
import CursorGlow from "./CursorGlow";

export default function Layout({ children, title, description, hideFooter = false }) {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const saved = window.localStorage.getItem("theme") || "dark";
    setTheme(saved);
    document.documentElement.dataset.theme = saved;
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    window.localStorage.setItem("theme", next);
    document.documentElement.dataset.theme = next;
  };

  const pageTitle = title || "Gauransh Kate — Product Associate candidate";
  const pageDescription =
    description ||
    "Portfolio of Gauransh Kate, a Pune-based product-minded full-stack builder. Case study: SampleSathi, a sample tracker for small diagnostic labs.";

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0e6b6b" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href="https://kategauransh.github.io/" />

        <meta property="og:type" content="website" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:site_name" content="Gauransh Kate" />

        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
      </Head>
      <a href="#main" className="skipLink">
        Skip to content
      </a>
      <NavBar theme={theme} onToggleTheme={toggleTheme} />
      <main id="main" className="siteMain">
        {children}
      </main>
      {hideFooter ? null : <Footer />}
      <BackToTop />
      <CursorGlow />
      <AskChat />
    </>
  );
}
