import { Link } from 'react-router-dom';
import { site } from '../data/site';
import ContactLinks from './ContactLinks';

/** Contact close (the #contact anchor target) plus site footer. */
const Footer = () => (
  <footer className="bg-footerBg text-footerFg">
    <div aria-hidden="true" className="ornament-strip" />
    <section id="contact" aria-labelledby="contact-heading" className="section-top container-custom pb-16 md:pb-24">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <span className="section-label text-footerFg/70">Contact</span>
          <h2 id="contact-heading" className="text-h2 text-footerFg">
            Have a data platform problem to solve?
          </h2>
          <p className="mt-4 max-w-xl text-lead text-footerFg/80">
            Open to conversations about data engineering, platform modernisation, and GenAI-enabled data systems.
            Email is the quickest way to reach me.
          </p>
        </div>
        <ContactLinks className="footer-links self-end" />
      </div>
    </section>

    <div className="border-t border-footerFg/20">
      <div className="container-custom flex flex-col gap-3 py-6 text-sm text-footerFg/70 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name} · {site.location}
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          <li><Link to="/about" className="footer-link">About</Link></li>
          <li><Link to="/skills" className="footer-link">Skills</Link></li>
          <li><Link to="/certifications" className="footer-link">Certifications and awards</Link></li>
          <li><a href="#top" className="footer-link">Back to top ↑</a></li>
        </ul>
      </div>
    </div>
  </footer>
);

export default Footer;
