import { site } from './site';
import { projects } from './projects';
import { capabilities, technologyNames } from './capabilities';

/**
 * Per-route SEO metadata, shared by the client (RouteMeta) and the prerender script.
 * To add a route: add it to `pages`, render it in AppShell, and it is prerendered and listed in the sitemap automatically
 * (unless noindex is true).
 */
export const SITE_URL = site.url;
export const OG_IMAGE = `${SITE_URL}/og-image.png`;

const pages = [
  {
    path: '/',
    title: 'Sudhanshu Singh — Senior Data Engineer | Snowflake, dbt, Python',
    description:
      'Senior Data Engineer with 6+ years of experience in Snowflake data platforms, dbt, Terraform automation and cloud migrations. Projects, skills and resume.',
  },
  {
    path: '/projects',
    title: 'Projects and case studies — Sudhanshu Singh',
    description: 'Data-engineering case studies: a Snowflake data mesh with dbt, SQL Server and Exasol migrations to Snowflake, Terraform provisioning and a GenAI query assistant.',
  },
  {
    path: '/skills',
    title: 'Skills and capabilities — Sudhanshu Singh',
    description: 'Data engineering skills by area: Snowflake, dbt, Python, Fivetran, Talend, Airflow, Terraform and AI/LLM tooling, linked to the projects where they were used.',
  },
  {
    path: '/about',
    title: 'About — Sudhanshu Singh, Senior Data Engineer',
    description: 'Background, working approach, experience and education of Sudhanshu Singh, a Bengaluru-based data engineer working mainly on Snowflake platforms.',
  },
  {
    path: '/certifications',
    title: 'Certifications and awards — Sudhanshu Singh',
    description: 'Snowflake SnowPro Gen AI and Core, Astronomer Airflow 3 and Dataiku certifications, plus Kipi.ai Eureka and Pinnacle awards.',
  },
  {
    path: '/contact',
    title: 'Contact — Sudhanshu Singh',
    description: 'Get in touch about data engineering, platform modernisation and GenAI-enabled data systems. Email, LinkedIn and resume.',
  },
  {
    path: '/blogs',
    title: 'Notes — Sudhanshu Singh',
    description: 'Technical notes by Sudhanshu Singh. None are published yet.',
    noindex: true,
  },
  ...projects.map((p) => ({
    path: `/projects/${p.slug}`,
    title: `${p.shortTitle} — Sudhanshu Singh`,
    description: p.seoDescription,
    project: p,
  })),
];

const notFound = {
  path: '/404',
  title: 'Page not found — Sudhanshu Singh',
  description: 'This address does not match a page on sudhanshu.co.in.',
  noindex: true,
};

const normalise = (pathname) => (pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname) || '/';

export const getMeta = (pathname) => {
  const path = normalise(pathname);
  const page = pages.find((p) => p.path === path) ?? notFound;
  return { ...page, canonical: page.path === '/404' ? null : `${SITE_URL}${page.path === '/' ? '/' : page.path}` };
};

/** Routes to prerender: every known page plus the 404 shell. */
export const getRoutes = () => [...pages, notFound].map((p) => p.path);

/** JSON-LD for a route, or null. Only facts already published on the site. */
export const getJsonLd = (pathname) => {
  const path = normalise(pathname);
  const personId = `${SITE_URL}/#person`;
  const sameAs = [site.linkedin, site.github].filter(Boolean);

  if (path === '/') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: `${site.name} — ${site.title}`, inLanguage: 'en' },
        {
          '@type': 'ProfilePage',
          '@id': `${SITE_URL}/#profile`,
          url: `${SITE_URL}/`,
          name: `${site.name} — ${site.title}`,
          isPartOf: { '@id': `${SITE_URL}/#website` },
          mainEntity: { '@id': personId },
        },
        {
          '@type': 'Person',
          '@id': personId,
          name: site.name,
          jobTitle: site.title,
          url: `${SITE_URL}/`,
          email: `mailto:${site.email}`,
          address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressCountry: 'IN' },
          worksFor: { '@type': 'Organization', name: 'Kipi.ai' },
          alumniOf: { '@type': 'CollegeOrUniversity', name: 'Nagarjuna College of Engineering and Technology' },
          knowsAbout: capabilities.flatMap(technologyNames).slice(0, 12),
          sameAs,
        },
      ],
    };
  }

  const page = pages.find((p) => p.path === path);
  if (page?.project) {
    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_URL}/projects` },
        { '@type': 'ListItem', position: 3, name: page.project.shortTitle, item: `${SITE_URL}${page.path}` },
      ],
    };
  }
  return null;
};
