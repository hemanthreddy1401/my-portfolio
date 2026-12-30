import { BarChart3, Bot, Check, Database, FileSpreadsheet } from 'lucide-react';
import { PROJECTS } from '../config/siteConfig';

const ICON_MAP = {
  spreadsheet: FileSpreadsheet,
  database: Database,
  chart: BarChart3,
  bot: Bot,
};

export default function Projects() {
  return (
    <section id="projects" className="section section-white">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">Selected Work</span>
          <h2 className="section-title">Hands-On Projects</h2>
          <p className="section-subtitle">
            Practical projects demonstrating data cleaning, structured SQL querying,
            interactive dashboard reporting, and spreadsheet inspection tooling.
          </p>
        </div>

        <div className="projects__grid reveal">
          {PROJECTS.map((project) => {
            const Icon = ICON_MAP[project.icon] || FileSpreadsheet;
            return (
              <article key={project.id} className="project-card">
                <div className="project-card__meta">
                  <span className="project-card__category">{project.category}</span>
                  <div className="project-card__icon" aria-hidden="true">
                    <Icon size={19} />
                  </div>
                </div>

                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__summary">{project.summary}</p>

                <ul className="project-card__bullets">
                  {project.bullets.map((bullet) => (
                    <li key={bullet} className="project-card__bullet">
                      <Check size={16} aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="project-card__tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
