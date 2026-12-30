import { BarChart3, CheckCircle2, Database, Sparkles } from 'lucide-react';
import profileImg from '../assets/profile.jpg';
import { HIGHLIGHTS, SITE_CONFIG } from '../config/siteConfig';

const HIGHLIGHT_ICONS = [Sparkles, Database, BarChart3, CheckCircle2];

export default function About() {
  return (
    <section id="about" className="section section-white">
      <div className="container">
        <div className="about__grid reveal">
          <div className="about__media">
            <div className="about__frame">
              <img
                src={profileImg}
                alt={`Portrait of ${SITE_CONFIG.name}`}
                className="about__photo"
                width="330"
                height="440"
              />
            </div>
            <div className="about__accent-box" aria-hidden="true" />
          </div>

          <div>
            <span className="section-label">About Me</span>
            <h2 className="section-title">
              Building practical analytics solutions with clarity and precision
            </h2>

            <p className="about__text">
              I am an aspiring data analyst transitioning from{' '}
              <strong>1.5+ year of data operations experience</strong> into the data field. My
              background built a strong foundation in structured workflows, attention to
              detail, and solving real-world operational problems systematically.
            </p>
            <p className="about__text">
              Today, I focus on hands-on <strong>data cleaning</strong>,{' '}
              <strong>structured SQL querying</strong>,{' '}
              <strong>dashboard reporting</strong>, and{' '}
              <strong>practical spreadsheet automation</strong> — turning raw records into
              organized, reliable insights that support confident decisions.
            </p>

            <div className="about__highlights">
              {HIGHLIGHTS.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                return (
                  <div key={item.label} className="highlight-item">
                    <div className="highlight-item__icon" aria-hidden="true">
                      <Icon size={17} />
                    </div>
                    <div>
                      <h3 className="highlight-item__title">{item.label}</h3>
                      <p className="highlight-item__desc">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
