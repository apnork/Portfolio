import { projects } from '../data/projects';
import PageShell from '../components/PageShell';
import ProjectCard from '../components/ProjectCard';

/** /projects — every case study as an outcome card (kept from the previous site). */
const Projects = () => (
  <PageShell
    title="Projects"
    label="Selected work"
    heading="Projects and case studies"
    intro="Migrations, analytics platforms and internal tools, each with the problem, the architecture and my part in it."
  >
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <li key={project.slug} className="flex">
          <ProjectCard project={project} headingLevel="h2" />
        </li>
      ))}
    </ul>
  </PageShell>
);

export default Projects;
