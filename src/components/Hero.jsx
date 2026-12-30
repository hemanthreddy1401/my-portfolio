import { ArrowRight, BarChart3, Database, FileSpreadsheet, Mail, Terminal } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

const CHART_BARS = [38, 56, 46, 72, 64, 88, 96];

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <div>
          <div className="hero__eyebrow">
            <span className="hero__dot" aria-hidden="true" />
            <span>{SITE_CONFIG.eyebrow}</span>
          </div>

          <h1 className="hero__name">{SITE_CONFIG.name}</h1>
          <p className="hero__role">{SITE_CONFIG.title}</p>
          <p className="hero__tagline">{SITE_CONFIG.tagline}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn-primary">
              <span>View Projects</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn-secondary">
              <Mail size={17} aria-hidden="true" />
              <span>Contact</span>
            </a>
          </div>
        </div>

        <aside className="hero-card" aria-label="Analytics profile snapshot">
          <div className="hero-card__header">
            <span className="hero-card__title">Analytics Focus</span>
            <span className="hero-card__tag">Profile Overview</span>
          </div>

          <div className="hero-card__stats">
            <div className="hero-stat">
              <span className="hero-stat__value">1.5+ Yr</span>
              <span className="hero-stat__label">1.5+ years Data Operations & Analytics Experience</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat__value">4</span>
              <span className="hero-stat__label">Core Tools</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat__value">4</span>
              <span className="hero-stat__label">Projects</span>
            </div>
          </div>

          <div className="hero-card__bars" aria-hidden="true">
            {CHART_BARS.map((height, index) => (
              <div
                key={index}
                className={`hero-card__bar ${index % 2 === 1 ? 'hero-card__bar--soft' : ''}`}
                style={{ height: `${height}%` }}
              />
            ))}
          </div>

          <div className="hero-card__stack">
            <span className="hero-pill">
              <FileSpreadsheet size={14} aria-hidden="true" />
              Excel
            </span>
            <span className="hero-pill">
              <Database size={14} aria-hidden="true" />
              SQL
            </span>
            <span className="hero-pill">
              <BarChart3 size={14} aria-hidden="true" />
              Power BI
            </span>
            <span className="hero-pill">
              <Terminal size={14} aria-hidden="true" />
              Python / Streamlit
            </span>
          </div>
        </aside>
      </div>
    </section>
  );
}
