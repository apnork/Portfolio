/**
 * Verified figures only (resume baseline), worded for a non-technical reader. Each one names its engagement and
 * never combines or reattributes numbers. `prefix`/`suffix` stay static; only `to` counts up. `slug` links to the case study.
 */
export const metrics = [
  { to: 1200, suffix: '+', label: 'reusable data models', context: 'Behind 20+ data products in an enterprise data mesh', slug: 'enterprise-data-mesh' },
  { to: 1700, suffix: '+', label: 'automated data-quality checks', context: 'Enterprise data mesh', slug: 'enterprise-data-mesh' },
  { to: 600, suffix: '+', label: 'data connections set up automatically', context: 'Fivetran connectors via Terraform, across 60+ source systems', slug: 'terraform-provisioning' },
  { prefix: 'Up to ', to: 10, suffix: 'x', label: 'faster queries', context: 'SQL Server to Snowflake migration, as reported', slug: 'sql-server-to-snowflake' },
  { prefix: '~', to: 60, suffix: '%', label: 'lower overall cost', context: 'Exasol to Snowflake migration', slug: 'exasol-to-snowflake' },
];
