import { Link } from 'react-router-dom';
import { site } from '../data/site';
import { projects } from '../data/projects';
import Corners from '../components/Corners';
import LifecycleDiagram from '../components/LifecycleDiagram';
import MetricsStrip from '../components/MetricsStrip';
import ProjectCard from '../components/ProjectCard';
import PathChips from '../components/PathChips';
import SectionHeader from '../components/SectionHeader';
import ExperienceTimeline from '../components/ExperienceTimeline';
import CredentialList from '../components/CredentialList';
import AwardList from '../components/AwardList';
import Toolkit from '../components/Toolkit';

const Home = () => {
  const homeProjects = projects.filter((p) => p.onHome);
  const featured = homeProjects.find((p) => p.featured);
  const others = homeProjects.filter((p) => p !== featured);

  return (
    <>
      {/* Hero: positioning, actions, representative architecture, over the lineage-tree art */}
      <div className="relative isolate overflow-hidden">
        <div aria-hidden="true" className="ornament-strip" />
        <div aria-hidden="true" className="hero-art art-in absolute inset-x-0 bottom-0 top-6 -z-10" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-paper" />
        <section aria-labelledby="hero-heading" className="container-custom pb-14 pt-12 md:pb-20 md:pt-20">
          <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
            <div className="lg:pt-4">
              <p className="rise font-mono text-sm leading-relaxed text-muted" style={{ '--d': '0ms' }}>
                {site.roleLine}
              </p>
              <h1 id="hero-heading" className="rise mt-5 text-display" style={{ '--d': '70ms' }}>
                {site.headline}
              </h1>
              <p className="rise mt-6 max-w-[60ch] text-lead text-muted" style={{ '--d': '150ms' }}>
                {site.intro}
              </p>
              <div className="rise mt-9 flex flex-col gap-3 sm:flex-row" style={{ '--d': '230ms' }}>
                <Link to="/#projects" className="btn-primary">
                  View projects
                </Link>
                <a href={site.resume} download className="btn-secondary">
                  Download resume<span className="sr-only"> (PDF)</span>
                </a>
              </div>
            </div>
            <LifecycleDiagram />
          </div>
        </section>
        <div aria-hidden="true" className="ornament-strip" />
      </div>

      <MetricsStrip />

      {/* Projects: one featured panel, then outcome cards */}
      <section id="projects" aria-labelledby="projects-heading" className="container-custom section" data-reveal>
        <SectionHeader id="projects-heading" label="Projects" title="Featured project" size="sm" />

        {featured && (
          <article className="grid gap-10 border-t border-ink pt-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-muted">
                Featured · {featured.kind} · {featured.period}
              </p>
              <h3 className="mt-3 text-h2">
                <Link to={`/projects/${featured.slug}`} className="link-plain">
                  {featured.shortTitle}
                </Link>
              </h3>
              <p className="mt-3 text-lead text-muted">{featured.tagline}</p>
              <p className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-sans text-h2 font-semibold leading-none tabular-nums text-ink">{featured.result.value}</span>
                <span className="text-muted">{featured.result.label}</span>
              </p>
              <PathChips diagram={featured.diagram} className="mt-6" />
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
                <Link to={`/projects/${featured.slug}`} className="font-medium">
                  Read the case study →
                </Link>
                <Link to={`/projects/${featured.slug}#architecture`} className="font-medium">
                  Explore the architecture →
                </Link>
              </div>
            </div>
            <div className="relative rounded-sm border border-line bg-surface p-6 pb-9 pt-8">
              <Corners />
              <h4 className="font-mono text-xs font-medium uppercase tracking-wider text-muted">Key decisions</h4>
              <ul className="mt-4 space-y-4">
                {featured.decisions.map((d) => (
                  <li key={d.title}>
                    <p className="font-medium text-ink">{d.title}</p>
                    <p className="mt-1 text-[0.9375rem] text-muted">{d.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        )}

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((project) => (
            <li key={project.slug} className="flex">
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
        <Link to="/projects" className="mt-8 inline-block font-medium">
          All projects →
        </Link>
      </section>

      {/* Toolkit */}
      <Toolkit />

      {/* Experience */}
      <section id="experience" aria-labelledby="experience-heading" className="container-custom section" data-reveal>
        <SectionHeader id="experience-heading" label="Experience" title="Where I've worked" />
        <ExperienceTimeline />
        <Link to="/about" className="mt-8 inline-block font-medium">
          More about how I work →
        </Link>
      </section>

      {/* Certifications and awards */}
      <section id="credentials" aria-labelledby="credentials-heading" className="container-custom section" data-reveal>
        <SectionHeader id="credentials-heading" label="Credentials" title="Certifications and awards" />
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3 className="mb-4 font-mono text-xs font-medium uppercase tracking-wider text-muted">Certifications</h3>
            <CredentialList />
          </div>
          <div>
            <h3 className="mb-4 font-mono text-xs font-medium uppercase tracking-wider text-muted">Awards · Kipi.ai</h3>
            <AwardList />
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
