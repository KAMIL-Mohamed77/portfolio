const projects = [
  /* ===== DATA ===== */
  {
    title: "Migration SAS → R",
    description:
      "Reprise des traitements, contrôles de volumes, recodage et réconciliation des données.",
    stack: ["SAS", "R", "Data Quality"],
    link: "#",
  },
  {
    title: "Analyse Python & SQL",
    description:
      "Nettoyage, exploration, KPIs et génération de rapports automatisés.",
    stack: ["Python", "Pandas", "SQL"],
    link: "#",
  },
  {
    title: "Dashboard & Reporting",
    description:
      "Création d’indicateurs et visualisations pour le suivi métier.",
    stack: ["BI", "SQL", "Dataviz"],
    link: "#",
  },

  /* ===== WEB ===== */
  {
    title: "Portfolio personnel (Next.js)",
    description:
      "Portfolio moderne et responsive pour présenter mes projets Data & Web.",
    stack: ["Next.js", "TypeScript", "CSS"],
    link: "#",
  },
  {
    title: "Application de gestion de projets",
    description:
      "Application web pour le suivi des tâches, priorités et deadlines.",
    stack: ["Django", "Python", "SQLite"],
    link: "#",
  },
  {
    title: "Dashboard Web interactif",
    description:
      "Interface web permettant de visualiser des indicateurs métiers en temps réel.",
    stack: ["React", "API", "Dataviz"],
    link: "#",
  },
];

export default function ProjectsPage() {
  return (
    <section className="section">
      {/* Titre */}
      <div className="hero">
        <h1 className="h1">Projets</h1>
        <p className="subtitle">
          Une sélection de projets Data & Développement illustrant mon approche
          technique et métier.
        </p>
      </div>

      {/* Grille de projets */}
      <div className="cards">
        {projects.map((p) => (
          <article key={p.title} className="card">
            <h3>{p.title}</h3>
            <p>{p.description}</p>

            {/* Stack */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "8px",
                marginTop: "14px",
              }}
            >
              {p.stack.map((s) => (
                <span
                  key={s}
                  style={{
                    fontSize: "12px",
                    padding: "6px 10px",
                    borderRadius: "999px",
                    border: "1px solid #e5e7eb",
                    background: "rgba(255,255,255,0.6)",
                  }}
                >
                  {s}
                </span>
              ))}
            </div>

            {/* Lien */}
            <a
              href={p.link}
              style={{
                display: "inline-block",
                marginTop: "16px",
                fontWeight: 600,
                color: "#2563eb",
                textDecoration: "none",
              }}
            >
              Voir le projet →
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
