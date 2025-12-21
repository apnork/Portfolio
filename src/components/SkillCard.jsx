/**
 * Reusable skill card component
 * Displays individual skill information in a consistent format
 */
const SkillCard = ({ skill }) => {
  return (
    <div className="card-base p-6">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-lg font-semibold text-textPrimary">{skill.name}</h3>
        <span className="text-xs font-medium text-primary bg-bgSoft px-2 py-1 rounded">
          {skill.level}
        </span>
      </div>
      <p className="text-sm text-textSecondary">{skill.description}</p>
    </div>
  );
};

export default SkillCard;

