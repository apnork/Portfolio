/**
 * Reusable project card component
 * Displays project details including problem, tech stack, architecture, and impact
 */
const ProjectCard = ({ project }) => {
  return (
    <div className="card-base overflow-hidden">
      <div className="p-6">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-semibold text-textPrimary">{project.title}</h3>
          <span className="text-sm text-textSecondary/70">{project.year}</span>
        </div>

        {/* Problem Statement */}
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-textPrimary mb-2">Problem</h4>
          <p className="text-sm text-textSecondary leading-relaxed">{project.problem}</p>
        </div>

        {/* Tech Stack */}
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-textPrimary mb-2">Tech Stack</h4>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech, index) => (
              <span
                key={index}
                className="text-xs font-medium text-primary bg-bgSoft px-3 py-1 rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Architecture */}
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-textPrimary mb-2">Architecture</h4>
          <p className="text-sm text-textSecondary leading-relaxed">{project.architecture}</p>
        </div>

        {/* Impact Metrics */}
        <div>
          <h4 className="text-sm font-semibold text-textPrimary mb-2">Impact</h4>
          <ul className="space-y-1">
            {project.impact.map((metric, index) => (
              <li key={index} className="text-sm text-textSecondary flex items-start">
                <span className="text-primary mr-2">•</span>
                <span>{metric}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;

