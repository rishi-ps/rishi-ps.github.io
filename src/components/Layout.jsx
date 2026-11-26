import { useEffect, useState } from "react";
import { profile } from "../data.js";
import { useActiveSection } from "../hooks.js";
import { Close, FileText, GitHub, LinkedIn, Mail, Menu, Moon, Sun } from "./Icons.jsx";

export const SECTIONS = [
  { id: "skills", label: "skills" },
  { id: "projects", label: "projects" },
  { id: "research", label: "research" },
  { id: "contact", label: "contact" },
];

function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "dark"
  );
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#0b1220" : "#f6f3ec");
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {}
  }, [theme]);
  return [theme, () => setTheme((t) => (t === "dark" ? "light" : "dark"))];
}

export function Nav() {
  const [theme, toggleTheme] = useTheme();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const active = useActiveSection(["top", ...SECTIONS.map((s) => s.id)]);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setHidden(y > last && y > 120);
      last = y;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? y / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
    <div className="progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
    <header
      className={`nav ${scrolled ? "nav--scrolled" : ""} ${hidden && !open ? "nav--hidden" : ""}`}
    >
      <a className="nav__logo" href="#top" aria-label="Back to top">
        <span className="nav__logo-mark" aria-hidden="true">
          <i /><i /><i />
        </span>
        <span>
          rishi<span className="accent">.</span>
        </span>
      </a>

      <nav className={`nav__links ${open ? "nav__links--open" : ""}`} aria-label="Main">
        <ol>
          {SECTIONS.map((s, i) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className={active === s.id ? "is-active" : ""}
                aria-current={active === s.id ? "true" : undefined}
                onClick={() => setOpen(false)}
              >
                <span className="mono accent">0{i + 1}.</span> {s.label}
              </a>
            </li>
          ))}
        </ol>
        <a className="btn btn--small" href={profile.cv} target="_blank" rel="noreferrer">
          <FileText width={16} height={16} /> resume
        </a>
      </nav>

      <div className="nav__actions">
        <button
          className="icon-btn"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
        >
          {theme === "dark" ? <Sun /> : <Moon />}
        </button>
        <button
          className="icon-btn nav__menu"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <Close /> : <Menu />}
        </button>
      </div>
    </header>
    </>
  );
}

export function SideRails() {
  return (
    <>
      <div className="rail rail--left social" aria-label="Social links">
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
          <GitHub />
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <LinkedIn />
        </a>
        <a href={`mailto:${profile.email}`} aria-label="Email">
          <Mail />
        </a>
      </div>
      <div className="rail rail--right">
        <a className="mono rail__email" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
      </div>
    </>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__social social">
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitHub /></a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedIn /></a>
        <a href={`mailto:${profile.email}`} aria-label="Email"><Mail /></a>
      </div>
      <p className="mono">Designed &amp; built by Rishi Parth</p>
    </footer>
  );
}
