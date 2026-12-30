import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export default function Contact() {
  const links = [
    {
      label: 'LinkedIn',
      action: 'Connect professionally',
      href: SITE_CONFIG.contact.linkedin,
      icon: Linkedin,
      external: true,
    },
    {
      label: 'GitHub',
      action: 'Explore code & queries',
      href: SITE_CONFIG.contact.github,
      icon: Github,
      external: true,
    },
    {
      label: 'Email',
      action: 'Send a direct message',
      href: `mailto:${SITE_CONFIG.contact.email}`,
      icon: Mail,
      external: false,
    },
  ];

  return (
    <section id="contact" className="section section-subtle">
      <div className="container">
        <div className="contact-box reveal">
          <div className="section-header section-header--center" style={{ marginBottom: 0 }}>
            <span className="section-label">Get in Touch</span>
            <h2 className="section-title">Let&apos;s Connect</h2>
            <p className="section-subtitle">
              Interested in entry-level data analyst opportunities, project discussions, or
              collaboration? Feel free to reach out through any of the channels below.
            </p>
          </div>

          <div className="contact__links">
            {links.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className="contact-card"
                  {...(item.external
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                >
                  <div className="contact-card__icon" aria-hidden="true">
                    <Icon size={22} />
                  </div>
                  <span className="contact-card__label">{item.label}</span>
                  <span className="contact-card__action">
                    <span>{item.action}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
