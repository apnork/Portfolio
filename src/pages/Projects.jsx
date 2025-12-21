import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';

/**
 * Projects page component
 * Displays portfolio projects with detailed information
 */
const Projects = () => {
  return (
    <div className="section-padding">
      <div className="container-custom">
        <h1 className="text-4xl font-bold text-textPrimary mb-4 text-center">Projects</h1>
        <p className="text-lg text-textSecondary mb-12 text-center max-w-3xl mx-auto">
          A selection of projects showcasing expertise in data migration, modern ELT pipelines,
          and cloud data platform optimization.
        </p>

        <div className="space-y-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;

