/**
 * Reusable certification card component
 * Displays certification information in a clean format
 */
const CertificationCard = ({ certification }) => {
  return (
    <div className="card-base p-6">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-lg font-semibold text-textPrimary">{certification.name}</h3>
        {certification.year && (
          <span className="text-sm text-textSecondary/70">{certification.year}</span>
        )}
      </div>
      <p className="text-sm text-textSecondary mb-2">{certification.issuer}</p>
      {certification.credentialId && (
        <p className="text-xs text-textSecondary/60">ID: {certification.credentialId}</p>
      )}
    </div>
  );
};

export default CertificationCard;

