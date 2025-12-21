import CertificationCard from '../components/CertificationCard';
import { certifications } from '../data/certifications';

/**
 * Certifications page component
 * Displays professional certifications and credentials
 */
const Certifications = () => {
  return (
    <div className="section-padding">
      <div className="container-custom">
        <h1 className="text-4xl font-bold text-textPrimary mb-4 text-center">Certifications</h1>
        <p className="text-lg text-textSecondary mb-12 text-center max-w-3xl mx-auto">
          Professional certifications demonstrating expertise in cloud data platforms and
          analytics engineering.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((certification) => (
            <CertificationCard key={certification.id} certification={certification} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Certifications;

