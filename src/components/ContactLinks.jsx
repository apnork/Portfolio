import { site } from '../data/site';

/** Verified contact destinations only. GitHub renders once site.github is set. */
const ContactLinks = ({ className = '' }) => {
  const links = [
    { label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { label: 'LinkedIn', value: 'in/sudhanshusingh1102', href: site.linkedin, external: true },
    site.github && { label: 'GitHub', value: site.github.replace(/^https?:\/\/(www\.)?/, ''), href: site.github, external: true },
    { label: 'Resume', value: 'PDF', href: site.resume, external: true },
  ].filter(Boolean);

  return (
    <dl className={`grid gap-x-8 gap-y-4 sm:grid-cols-2 ${className}`}>
      {links.map((link) => (
        <div key={link.label}>
          <dt className="font-mono text-xs uppercase tracking-wider text-muted">{link.label}</dt>
          <dd className="mt-1">
            <a
              href={link.href}
              className="break-words text-lg"
              {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {link.value}
              {link.external && <span className="sr-only"> (opens in a new tab)</span>}
            </a>
          </dd>
        </div>
      ))}
    </dl>
  );
};

export default ContactLinks;
