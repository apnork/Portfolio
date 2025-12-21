import SkillCard from '../components/SkillCard';
import CertificationCard from '../components/CertificationCard';
import { skills } from '../data/skills';
import { certifications } from '../data/certifications';

/**
 * Skills page component
 * Displays technical skills organized by category
 */
const Skills = () => {
  return (
    <div className="section-padding">
      <div className="container-custom">
        <h1 className="text-4xl font-bold text-textPrimary mb-12 text-center">Skills & Certifications</h1>

        {/* Languages */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-textPrimary mb-6">Languages</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.languages.map((skill) => (
              <SkillCard key={skill.id} skill={skill} />
            ))}
          </div>
        </section>

        {/* Warehousing & Analytics */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-textPrimary mb-6">Warehousing & Analytics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.warehousing.map((skill) => (
              <SkillCard key={skill.id} skill={skill} />
            ))}
          </div>
        </section>

        {/* ETL & Integration */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-textPrimary mb-6">ETL & Integration</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.etl.map((skill) => (
              <SkillCard key={skill.id} skill={skill} />
            ))}
          </div>
        </section>

        {/* Practices */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-textPrimary mb-6">Practices</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.practices.map((skill) => (
              <SkillCard key={skill.id} skill={skill} />
            ))}
          </div>
        </section>

        {/* Certifications */}
        <section>
          <h2 className="text-2xl font-semibold text-textPrimary mb-6">Certifications</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((certification) => (
              <CertificationCard key={certification.id} certification={certification} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Skills;

