import Head from "next/head";
import { useEffect, useState } from "react";
import NavBar from "./NavBar";
import Footer from "./Footer";

export default function Layout({ children, title, description }) {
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

  return (
    <>
      <Head>
        <title>{title || "Gauransh Kate — Product Associate candidate"}</title>
        <meta
          name="description"
          content={
            description ||
            "Portfolio of Gauransh Kate, a Pune-based product-minded full-stack builder. Case study: SampleSathi, a sample tracker for small diagnostic labs."
          }
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <NavBar theme={theme} onToggleTheme={toggleTheme} />
      <main className="siteMain">{children}</main>
      <Footer />
    </>
  );
}
