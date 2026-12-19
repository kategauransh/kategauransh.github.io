import Link from "next/link";
import { useRouter } from "next/router";
import { person } from "@/data/content";
import { MoonIcon, SunIcon } from "./Icons";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/resume", label: "Resume" },
];

export default function NavBar({ theme, onToggleTheme }) {
  const router = useRouter();

  const isActive = (href) => {
    if (href === "/") return router.pathname === "/";
    return router.pathname === href || router.pathname.startsWith(`${href}/`);
  };

  return (
    <header className="nav">
      <div className="navInner">
        <Link href="/" className="logo" aria-label="Gauransh Kate, home">
          <span>Gauransh</span>
          <span className="logoDot" />
        </Link>

        <nav className="navLinks" aria-label="Main">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="navLink"
              aria-current={isActive(link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
          <a href={`mailto:${person.email}`} className="navLink">
            Contact
          </a>
        </nav>

        <div className="navActions">
          <button
            type="button"
            className="iconBtn"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
          <a href={`mailto:${person.email}`} className="navCta">
            Hire me
          </a>
        </div>
      </div>
    </header>
  );
}
