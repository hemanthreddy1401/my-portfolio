import { BarChart3, Code2, Database, FileSpreadsheet } from 'lucide-react';
import { SKILLS } from '../config/siteConfig';

const ICON_MAP = {
  spreadsheet: FileSpreadsheet,
  database: Database,
  chart: BarChart3,
  code: Code2,
};

export default function Skills() {
  return (
    <section id="skills" className="section section-subtle">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">Core Skills</span>
          <h2 className="section-title">Tools &amp; Technical Capabilities</h2>
          <p className="section-subtitle">
            A focused toolkit built around spreadsheet preparation, structured database
            querying, visual reporting, and lightweight Python automation.
          </p>
        </div>

        <div className="skills__grid reveal">
          {SKILLS.map((skill) => {
            const Icon = ICON_MAP[skill.icon] || Database;
            return (
              <article key={skill.id} className="skill-card">
                <div className="skill-card__top">
                  <div className="skill-card__icon" aria-hidden="true">
                    <Icon size={22} />
                  </div>
                  {skill.badge && <span className="skill-card__badge">{skill.badge}</span>}
                </div>

                <h3 className="skill-card__title">{skill.title}</h3>
                <p className="skill-card__subtitle">{skill.subtitle}</p>

                <div className="skill-card__badges">
                  {skill.items.map((item) => (
                    <span key={item} className="skill-badge">
                      {item}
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
