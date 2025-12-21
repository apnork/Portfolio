import { Link } from 'react-router-dom';
import { certifications } from '../data/certifications';

/**
 * Compact certifications section for Home page
 * Displays certifications as trust signals in a minimal, professional format
 */
const CertificationsSection = () => {
  // Filter to show only the 4 specified certifications
  const displayCertifications = certifications.filter(cert => 
    cert.name === 'Snowflake SnowPro Core' ||
    cert.name === 'Snowflake Hands-On Essentials – Data Warehouse' ||
    cert.name === 'Dataiku Core Designer' ||
    cert.name === 'Dataiku Advanced Designer'
  );

  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-textPrimary mb-2">Certifications & Credentials</h2>
            <p className="text-sm text-textSecondary">
              Industry-recognized certifications validating hands-on experience with cloud data platforms.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {displayCertifications.map((certification) => (
              <div
                key={certification.id}
                className="bg-bgCard border border-borderSubtle rounded-lg px-4 py-3 min-w-[200px] flex-shrink-0"
              >
                <div className="text-sm font-semibold text-textPrimary mb-1">
                  {certification.name}
                </div>
                <div className="text-xs text-textSecondary">
                  {certification.issuer}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              to="/certifications"
              className="text-sm text-primary hover:text-primaryHover transition-colors duration-200"
            >
              View all certifications →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;

