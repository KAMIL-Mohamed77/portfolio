"use client";

import { useEffect, useState } from "react";

const projects = [
  {
    title: "Migration SAS → R",
    description: "Contrôles de volumes, recodage, réconciliation.",
    stack: ["SAS", "R", "Data Quality"],
  },
  {
    title: "Analyse Python & SQL",
    description: "Nettoyage, KPIs, rapports automatisés.",
    stack: ["Python", "Pandas", "SQL"],
  },
  {
    title: "Dashboard & Reporting",
    description: "Indicateurs et visualisations métier.",
    stack: ["BI", "SQL", "Dataviz"],
  },
  {
    title: "Portfolio Web (Next.js)",
    description: "Vitrine moderne et responsive.",
    stack: ["Next.js", "TypeScript", "CSS"],
  },
  {
    title: "Application de gestion de projets",
    description: "Suivi des tâches, priorités et deadlines.",
    stack: ["Django", "Python", "SQLite"],
  },
];

function SlidingProjects() {
  const [index, setIndex] = useState(0);
  const [pause, setPause] = useState(false);

  useEffect(() => {
    if (pause) return;
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % projects.length),
      8000
    );
    return () => clearInterval(timer);
  }, [pause]);

  return (
    <div
      className="slider"
      onMouseEnter={() => setPause(true)}
      onMouseLeave={() => setPause(false)}
    >
      <div
        className="slider-track"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {projects.map((p) => (
          <div key={p.title} className="slider-item">
            <article className="card">
              <h3>{p.title}</h3>
              <p>{p.description}</p>

              <div className="chips">
                {p.stack.map((s) => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
              </div>

              <a className="projectLink" href="#contact">
                Me contacter →
              </a>
            </article>
          </div>
        ))}
      </div>

      <div className="dots">
        {projects.map((_, i) => (
          <button
            key={i}
            className={`dot ${i === index ? "active" : ""}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <div id="top" className="hero">
        <h1 className="h1">
          Je transforme les données en décisions utiles <br />
          <span style={{ color: "#38bdf8" }}>
            et les idées en solutions concrètes.
          </span>
        </h1>

        <p className="subtitle">
          Data Analyst & Developer — Python, SQL, R, SAS, Django, Next.js.{" "}
          <br />
          Analyse, automatisation et développement orientés impact métier.
        </p>

        <div className="actions">
          <a className="btn btn-primary" href="#projets">
            Voir mes projets →
          </a>
          <a className="btn btn-ghost" href="#contact">
            Me contacter
          </a>
        </div>
      </div>

      <section id="projets" className="section">
        <h2 className="h2">Projets</h2>
        <p className="subtitle">
          Une sélection de projets concrets où j’applique la{" "}
          <span className="accent-data">data</span> et le{" "}
          <span className="accent-dev">développement</span> pour résoudre des
          problématiques réelles et créer de la valeur métier.
        </p>

        <SlidingProjects />
      </section>

      <section id="contact" className="section">
        <h2 className="h2">Contact</h2>
        <p className="subtitle">Tu peux me contacter ici :</p>

        <div className="cards">
          <div className="card">
            <h3>Email</h3>
            <p>
              <a className="projectLink" href="mailto:tonmail@email.com">
                kkamilmohamed00@gmail.com
              </a>
            </p>
          </div>
          <div className="card">
            <h3>LinkedIn</h3>
            <p>
              <a
                className="projectLink"
                href="https://linkedin.com"
                target="_blank"
              >
                https://www.linkedin.com/in/kamil-mohamed
              </a>
            </p>
          </div>
          <div className="card">
            <h3>GitHub</h3>
            <p>
              <a
                className="projectLink"
                href="https://github.com"
                target="_blank"
              >
                Voir mes repos
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
