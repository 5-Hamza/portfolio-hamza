import { useEffect, useState } from "react";
import { Frame } from "./components/Frame";
import { Header } from "./components/Header";
import { education, email, otherWorks, projects, skills, tools, type Project } from "./content";

function useReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const showIfReached = (node: HTMLElement) => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) node.classList.add("in");
    };
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting && entry.boundingClientRect.top >= window.innerHeight) return;
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -4% 0px" },
    );

    const revealReached = () => nodes.forEach(showIfReached);

    nodes.forEach((node) => {
      node.classList.add("reveal");
      showIfReached(node);
      if (!node.classList.contains("in")) observer.observe(node);
    });

    window.addEventListener("scroll", revealReached, { passive: true });
    window.addEventListener("hashchange", revealReached);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", revealReached);
      window.removeEventListener("hashchange", revealReached);
    };
  }, []);
}

function Shot({ project, priority = false }: { project: Project; priority?: boolean }) {
  const href = project.links[0]?.href;
  if (!href) return null;
  return (
    <a className="shot" href={href} target="_blank" rel="noopener noreferrer">
      <Frame
        src={project.image}
        alt={project.imageAlt}
        label={project.title}
        width={1280}
        height={800}
        priority={priority}
      />
      <span className="sr-only">Ouvre un nouvel onglet</span>
    </a>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={project.featured ? "project featured" : "project"} data-reveal>
      <Shot project={project} priority={project.featured} />
      <div className="project-body">
        <div className="project-meta mono">
          <span>{project.year}</span>
          <span>{project.kind}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="tags mono">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <div className="links">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={link.label === "Code" ? "link link-muted" : "link"}
            >
              {link.label}
              {link.label === "Code" ? "" : " ↗"}
              <span className="sr-only"> (ouvre un nouvel onglet)</span>
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

function Contact() {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      const field = document.createElement("textarea");
      field.value = email;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.left = "-9999px";
      document.body.append(field);
      field.select();
      const copied = document.execCommand("copy");
      field.remove();
      setStatus(copied ? "copied" : "failed");
    }
    window.setTimeout(() => setStatus("idle"), 2500);
  }

  const label =
    status === "copied" ? "Adresse copiée ✓" : status === "failed" ? email : "Copier l'adresse";

  return (
    <section id="contact" className="contact">
      <p className="mono kicker">04 — Contact</p>
      <h2>
        Un projet en tête ?
        <br />
        <em>Parlons-en.</em>
      </h2>
      <a className="email" href={`mailto:${email}`}>
        {email}
      </a>
      <button className="btn btn-ghost copy mono" type="button" onClick={copy}>
        <span aria-live="polite">{label}</span>
      </button>
    </section>
  );
}

export function App() {
  useReveal();
  const year = new Date().getFullYear();
  const marquee = [...tools, ...tools];

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <Header />
      <main id="top" tabIndex={-1}>
        <section className="hero">
          <div className="hero-text">
            <p className="mono status">
              <span className="dot" /> Disponible pour de nouveaux projets
            </p>
            <h1>
              Hamza
              <br />
              Mahamat <em>Tahir</em>
            </h1>
            <p className="lead">
              Développeur <strong>web &amp; mobile</strong> originaire du Tchad, formé au Bénin. Je
              conçois des applications utiles — de la gestion scolaire au suivi des dettes — avec{" "}
              <strong>React</strong>, <strong>Django</strong> et <strong>Flutter</strong>.
            </p>
            <div className="hero-actions">
              <a href="#projets" className="btn btn-primary">
                Voir mes projets <span aria-hidden="true">↓</span>
              </a>
              <a href={`mailto:${email}`} className="btn btn-ghost">
                M'écrire
              </a>
            </div>
          </div>
          <div className="hero-photo">
            <div className="photo-frame">
              <Frame
                src="/images/hamza.jpg"
                alt="Portrait de Hamza Mahamat Tahir"
                label="Hamza Mahamat Tahir"
                width={600}
                height={600}
                priority
              />
            </div>
            <div className="badge badge-a mono">6 projets en ligne</div>
            <div className="badge badge-b mono">Front · Back · Mobile</div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track mono">
            {marquee.map((tool, index) => (
              <span key={`${tool}-${index}`}>{tool}</span>
            ))}
          </div>
        </div>

        <section id="projets" className="section">
          <div className="section-head">
            <p className="mono kicker">01 — Projets</p>
            <h2>Ce que j'ai construit</h2>
            <p className="section-sub">Tous mes projets déployés, à tester en direct.</p>
          </div>
          <div className="projects">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
          <div className="others" data-reveal>
            <h3 className="mono kicker">Autres réalisations</h3>
            <ul>
              {otherWorks.map((work) => (
                <li key={work.title}>
                  {work.href ? (
                    <a href={work.href} target="_blank" rel="noopener noreferrer">
                      {work.title} ↗<span className="sr-only"> (ouvre un nouvel onglet)</span>
                    </a>
                  ) : (
                    <span>{work.title}</span>
                  )}
                  <em className="mono">{work.stack}</em>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="apropos" className="section">
          <div className="section-head">
            <p className="mono kicker">02 — À propos</p>
            <h2>
              Dynamique, rigoureux,
              <br />
              toujours en apprentissage.
            </h2>
          </div>
          <div className="about-grid">
            <p className="about-text" data-reveal>
              J'aime travailler en équipe pour relever des challenges techniques. Motivé et
              rigoureux, je suis ouvert aux critiques constructives et je considère chaque expérience
              comme une occasion d'apprendre et de m'améliorer. Je couvre toute la chaîne : interface,
              API et application mobile.
            </p>
            <div className="skills">
              {skills.map((skill) => (
                <div className="skill" key={skill.kicker} data-reveal>
                  <span className="skill-num mono">{skill.kicker.toUpperCase()}</span>
                  <h3>{skill.title}</h3>
                  <p>{skill.text}</p>
                  <p className="mono small">{skill.tech}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="parcours" className="section">
          <div className="section-head">
            <p className="mono kicker">03 — Parcours</p>
            <h2>Formation</h2>
          </div>
          <ol className="timeline">
            {education.map((item) => (
              <li key={item.year} data-reveal>
                <span className="year mono">{item.year}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.place}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <Contact />
      </main>
      <footer className="footer mono">
        <span>© {year} Hamza Mahamat Tahir</span>
        <a href="#top">Haut de page ↑</a>
      </footer>
    </>
  );
}
