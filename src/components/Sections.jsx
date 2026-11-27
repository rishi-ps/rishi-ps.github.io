import { useRef, useState } from "react";
import { experience, profile, projects, publication, skills } from "../data.js";
import { useCountUp, useInView } from "../hooks.js";
import { BarChart as BarChartIcon, External, GitHub, Mail } from "./Icons.jsx";

/** Fades and slides its children in when scrolled into view. */
export function Reveal({ children, as: Tag = "div", className = "", delay = 0, ...rest }) {
  const [ref, inView] = useInView({ threshold: 0.12 });
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

function SectionTitle({ index, children }) {
  return (
    <h2 className="section-title">
      <span className="mono accent">0{index}.</span> {children}
      <span className="section-title__line" aria-hidden="true" />
    </h2>
  );
}

/** Card whose border glows where the cursor is. */
function Spotlight({ children, className = "", as: Tag = "div", ...rest }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <Tag className={`spotlight ${className}`} onPointerMove={onMove} {...rest}>
      {children}
    </Tag>
  );
}

const GROUP_ICONS = {
  code: <path d="m8 9-4 3 4 3M16 9l4 3-4 3M13.5 6l-3 12" />,
  flask: <path d="M9 3h6M10 3v6L4.5 18.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9V3M7 15h10" />,
  chart: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  database: (
    <>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
    </>
  ),
  spark: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />,
};

export function Skills() {
  return (
    <section id="skills" className="section section--wide">
      <Reveal>
        <SectionTitle index={1}>skills</SectionTitle>
      </Reveal>

      <ul className="core">
        {skills.core.map((c, i) => (
          <Reveal as="li" key={c.name} delay={i * 70}>
            <Spotlight className="core__tile">
              <span className="core__name">{c.name}</span>
              <span className="core__note mono">{c.note}</span>
            </Spotlight>
          </Reveal>
        ))}
      </ul>

      <div className="skill-grid">
        {skills.groups.map((g, i) => (
          <Reveal key={g.title} delay={i * 90} className="skill-card-wrap">
            <Spotlight className="skill-card">
              <div className="skill-card__head">
                <span className="skill-card__icon">
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor"
                    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {GROUP_ICONS[g.icon]}
                  </svg>
                </span>
                <h3>{g.title}</h3>
              </div>
              <ul className="chips">
                {g.items.map((it) => (
                  <li key={it.name} className="chip">
                    {it.name}
                  </li>
                ))}
              </ul>
            </Spotlight>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Experience() {
  const [active, setActive] = useState(0);
  const tabsRef = useRef([]);

  const onKeyDown = (e) => {
    const n = experience.length;
    let next = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (active + 1) % n;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (active - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next !== null) {
      e.preventDefault();
      setActive(next);
      tabsRef.current[next]?.focus();
    }
  };

  const job = experience[active];
  return (
    <section id="experience" className="section">
      <Reveal>
        <SectionTitle index={2}>experience</SectionTitle>
      </Reveal>
      <Reveal className="tabs" delay={100}>
        <div className="tabs__list" role="tablist" aria-label="Experience" onKeyDown={onKeyDown}>
          {experience.map((j, i) => (
            <button
              key={j.tab}
              ref={(el) => (tabsRef.current[i] = el)}
              role="tab"
              id={`tab-${i}`}
              aria-selected={i === active}
              aria-controls={`panel-${i}`}
              tabIndex={i === active ? 0 : -1}
              className={`tabs__tab ${i === active ? "is-active" : ""}`}
              onClick={() => setActive(i)}
            >
              {j.tab}
            </button>
          ))}
          <span
            className="tabs__indicator"
            style={{ "--i": active, "--n": experience.length }}
            aria-hidden="true"
          />
        </div>
        <div
          className="tabs__panel"
          role="tabpanel"
          id={`panel-${active}`}
          aria-labelledby={`tab-${active}`}
          key={active}
        >
          <h3>
            {job.role} <span className="accent">@ {job.org}</span>
          </h3>
          <p className="mono tabs__meta">
            {job.dates && <>{job.dates} · </>}
            {job.place}
          </p>
          <ul className="arrow-list">
            {job.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}

function BarChart({ chart, start }) {
  const max = Math.max(...chart.bars.map((b) => b.value)) * 1.15;
  const summary = chart.bars.map((b) => `${b.label}: ${b.display}`).join(", ");
  return (
    <figure className="chart" aria-label={`${chart.title}. ${summary}.`}>
      <figcaption className="mono chart__title">{chart.title}</figcaption>
      <div className="chart__bars" aria-hidden="true">
        {chart.bars.map((b, i) => (
          <div className="chart__col" key={b.label}>
            <span className="chart__value">{b.display}</span>
            <div className="chart__track">
              <div
                className={`chart__bar ${b.highlight ? "chart__bar--hi" : ""}`}
                style={{
                  height: start ? `${(b.value / max) * 100}%` : "0%",
                  transitionDelay: `${200 + i * 250}ms`,
                }}
              />
            </div>
            <span className="chart__label">{b.label}</span>
          </div>
        ))}
      </div>
    </figure>
  );
}

function Stat({ stat, start }) {
  const n = useCountUp(stat.value, start, { decimals: stat.decimals || 0 });
  return (
    <p className="stat">
      <span className="stat__value">
        {stat.prefix}
        {n}
        {stat.suffix}
      </span>
      <span className="stat__label">{stat.label}</span>
    </p>
  );
}

function ProjectCard({ project, index }) {
  const [ref, inView] = useInView({ threshold: 0.25 });
  return (
    <Reveal as="li" className={`project ${index % 2 ? "project--flip" : ""}`}>
      <Spotlight className="project__visual">
        <div ref={ref}>
          <Stat stat={project.stat} start={inView} />
          <BarChart chart={project.chart} start={inView} />
        </div>
      </Spotlight>
      <div className="project__body">
        <p className="mono accent project__overline">Featured project 0{index + 1}</p>
        <h3 className="project__title">
          <a href={project.github} target="_blank" rel="noreferrer">
            {project.title}
          </a>
        </h3>
        <p className="project__summary">{project.summary}</p>
        <ul className="arrow-list project__points">
          {project.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <ul className="project__tech mono">
          {project.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="project__links">
          <a href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.title} on GitHub`}>
            <GitHub /> <span>Code &amp; method</span>
          </a>
          {project.dashboard && (
            <a href={project.dashboard} target="_blank" rel="noreferrer" aria-label={`${project.title}: interactive dashboard (opens in a new tab)`}>
              <BarChartIcon /> <span>Dashboard</span>
            </a>
          )}
        </div>
      </div>
    </Reveal>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section section--wide">
      <Reveal>
        <SectionTitle index={2}>projects</SectionTitle>
      </Reveal>
      <ol className="projects">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </ol>
    </section>
  );
}

function PubStat({ s, start }) {
  const n = useCountUp(s.value, start, { decimals: s.decimals || 0 });
  return (
    <li>
      <span className="pub__num">
        {n}
        {s.suffix}
      </span>
      <span className="pub__label">{s.label}</span>
    </li>
  );
}

export function Research() {
  const [ref, inView] = useInView({ threshold: 0.3 });
  return (
    <section id="research" className="section">
      <Reveal>
        <SectionTitle index={3}>research</SectionTitle>
      </Reveal>
      <Reveal delay={100}>
        <Spotlight as="article" className="pub">
          <p className="mono accent">First-author paper · {publication.venue}</p>
          <h3 className="pub__title">
            <a href={publication.link} target="_blank" rel="noreferrer">
              {publication.title} <External width={18} height={18} />
            </a>
          </h3>
          <p className="pub__authors">{publication.authors}</p>
          <p>{publication.summary}</p>
          <ul className="pub__stats" ref={ref}>
            {publication.stats.map((s) => (
              <PubStat key={s.label} s={s} start={inView} />
            ))}
          </ul>
        </Spotlight>
      </Reveal>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="section contact">
      <Reveal>
        <p className="mono accent">04. what's next?</p>
        <h2 className="contact__title">Let's connect.</h2>
        <div className="contact__cta">
          <a className="btn btn--big" href={`mailto:${profile.email}`}>
            <Mail /> Say hi
          </a>
        </div>
      </Reveal>
    </section>
  );
}
