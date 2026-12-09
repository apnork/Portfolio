import { Link } from 'react-router-dom';
import PathChips from './PathChips';

/**
 * Outcome-first project card: result, title, one-line tagline, data path, then the call to action.
 * (No tech list here: the data-path chips already name the tools; the case study carries the full list.)
 * The result uses the sans face: the display serif has old-style numerals, which made "10x" read like "1ox".
 * The whole card is one link (the title link is stretched over it), so it is a single tab stop with a focus ring
 * around the card (see .project-card in index.css).
 */
const ProjectCard = ({ project, headingLevel: Heading = 'h3' }) => (
  <article className="project-card group relative flex h-full w-full flex-col gap-4 rounded-sm border border-line bg-surface p-6 transition-colors duration-150 hover:border-accent">
    <div>
      <p className="font-sans text-4xl font-semibold leading-none tabular-nums text-ink">{project.result.value}</p>
      <p className="mt-1.5 text-sm text-muted">{project.result.label}</p>
    </div>

    <div>
      <p className="font-mono text-xs uppercase tracking-wider text-muted">
        {project.kind} · {project.period}
      </p>
      <Heading className="mt-2 text-h3 group-hover:text-accent">
        <Link to={`/projects/${project.slug}`} className="link-plain after:absolute after:inset-0">
          {project.shortTitle}
          <span className="sr-only"> — case study</span>
        </Link>
      </Heading>
      <p className="mt-2 text-muted">{project.tagline}</p>
    </div>

    {project.diagram && <PathChips diagram={project.diagram} />}
    <p aria-hidden="true" className="mt-auto text-sm font-medium text-accent">
      Read case study →
    </p>
  </article>
);

export default ProjectCard;
