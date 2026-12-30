import { ArrowUp } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>
          &copy; {year} {SITE_CONFIG.name}. All rights reserved.
        </p>
        <a href="#top" className="footer__top">
          <span>Back to top</span>
          <ArrowUp size={15} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
