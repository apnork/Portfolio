/**
 * Restrained, text-only technology list: "Snowflake · dbt · Terraform".
 * Default: small mono text for metadata (case studies). `plain`: running sans text with brass dots (the home toolkit).
 */
const TechList = ({ items, className = '', plain = false }) => (
  <ul className={`${plain ? '' : 'tech-list '}flex flex-wrap gap-x-2 gap-y-1 ${className}`} aria-label="Technologies">
    {items.map((item, i) => (
      <li key={item}>
        {item}
        {i < items.length - 1 && (
          <span aria-hidden="true" className={`ml-2 ${plain ? 'text-brass' : 'text-line'}`}>
            ·
          </span>
        )}
      </li>
    ))}
  </ul>
);

export default TechList;
