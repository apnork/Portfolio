import { Link, useParams } from 'react-router-dom';
import { projects, getProject } from '../data/projects';
import ArchitectureExplorer from '../components/ArchitectureExplorer';
import TechList from '../components/TechList';
import NotFound from './NotFound';

/**
 * Case study at /work/:slug. Follows the CLAUDE.md structure and skips any section
 * whose data is null, so unconfirmed content is never shown as placeholder text.
 */
const Block = ({ id, title, children }) => (
  <section aria-labelledby={id} className="grid gap-4 border-t border-line py-10 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-10">
    <h2 id={id} className="font-mono text-sm font-medium uppercase tracking-wider text-muted md:pt-1">
      {title}
    </h2>
    <div className="max-w-prose">{children}</div>
  </section>
);

const BulletList = ({ items }) => (
  <ul className="list-disc space-y-2 pl-5 marker:text-line">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

const CaseStudy = () => {
  const { slug } = useParams();
  const project = getProject(slug);
  if (!project) return <NotFound />;

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="container-custom pb-12 pt-8 md:pb-20 md:pt-12">
      <Link to="/projects" className="text-sm">
        ← All projects
      </Link>

      <header className="mt-8 max-w-4xl">
        <p className="font-mono text-xs uppercase tracking-wider text-muted">
          {project.kind} · {project.client} · {project.period}
        </p>
        <h1 className="mt-4 text-display">{project.title}</h1>
        <p className="mt-6 max-w-[62ch] text-lead text-muted">{project.summary}</p>
        {project.isSummary && (
          <p className="mt-4 max-w-[62ch] border-t border-line pt-4 text-sm text-muted">
            Project summary: this page covers what the work involved without detail beyond what is published.
          </p>
        )}
      </header>

      <div className="mt-14">
        {project.context && (
          <Block id="context" title="Context">
            <p>{project.context}</p>
          </Block>
        )}

        {project.constraints && (
          <Block id="constraints" title="Constraints">
            <BulletList items={project.constraints} />
          </Block>
        )}

        {project.diagram && (
          <section aria-labelledby="architecture" className="border-t border-line py-10">
            <h2 id="architecture" className="mb-6 font-mono text-sm font-medium uppercase tracking-wider text-muted">
              Architecture
            </h2>
            <ArchitectureExplorer diagram={project.diagram} />
          </section>
        )}

        {project.role && (
          <Block id="role" title="My role">
            <BulletList items={project.role} />
          </Block>
        )}

        {project.decisions && (
          <Block id="decisions" title="Decisions">
            <dl className="space-y-6">
              {project.decisions.map((d) => (
                <div key={d.title}>
                  <dt className="font-semibold text-ink">{d.title}</dt>
                  <dd className="mt-1 text-muted">{d.detail}</dd>
                </div>
              ))}
            </dl>
          </Block>
        )}

        {project.validation && (
          <Block id="validation" title="Reliability">
            <p>{project.validation}</p>
          </Block>
        )}

        {project.outcome && (
          <Block id="outcome" title="Outcome">
            <BulletList items={project.outcome} />
          </Block>
        )}

        <Block id="technologies" title="Technologies">
          <TechList items={project.tech} className="text-base text-ink" />
        </Block>
      </div>

      <nav aria-label="More work" className="mt-6 flex flex-col gap-2 border-t border-ink pt-8 sm:flex-row sm:items-baseline sm:justify-between">
        <Link to="/projects">All projects</Link>
        <p>
          <span className="mr-2 font-mono text-xs uppercase tracking-wider text-muted">Next</span>
          <Link to={`/projects/${next.slug}`} className="font-medium">
            {next.shortTitle} →
          </Link>
        </p>
      </nav>
    </article>
  );
};

export default CaseStudy;
