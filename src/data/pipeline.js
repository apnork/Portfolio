/**
 * Stages of the hero "representative data-platform architecture".
 * This is a composite, not one implementation: each project page shows only the tools used on that project.
 * Artefact names are synthetic examples, not client data.
 */
export const pipelineStages = [
  {
    id: 'sources',
    name: 'Sources',
    tech: 'SQL databases · SaaS APIs · CSV / Parquet · app events',
    role: 'Where data originates: relational databases, SaaS APIs, files dropped by other systems, and application events.',
    artefact: 'orders_2026-12-04.parquet',
  },
  {
    id: 'ingestion',
    name: 'Ingestion',
    tech: 'Fivetran · Talend · Qlik Replicate · Python',
    role: 'Moves data out of the source: managed connectors, ETL jobs, replication or custom Python, depending on the source.',
    artefact: 'connector: orders → raw.orders',
  },
  {
    id: 'landing',
    name: 'Landing and validation',
    tech: 'Object storage · staging tables',
    role: 'Files and extracts land first, and their schema is checked (columns, types, nulls) before they are loaded.',
    artefact: 'landing/orders/2026-12-04/ · schema check',
  },
  {
    id: 'warehouse',
    name: 'Warehouse',
    tech: 'Snowflake · streams · tasks · dynamic tables',
    role: 'Stores raw and modelled data. Streams and tasks process changes; dynamic tables keep derived tables current; access policies control who sees which rows.',
    artefact: 'RAW.ORDERS → stream → task',
  },
  {
    id: 'transformation',
    name: 'Transformation',
    tech: 'dbt · SQL · automated tests',
    role: 'Models flow from staging to intermediate to marts, with data quality tests alongside.',
    artefact: 'stg_orders → int_customer_orders → fct_orders',
  },
  {
    id: 'orchestration',
    name: 'Orchestration and delivery',
    tech: 'Airflow · Jenkins · Terraform · CI/CD',
    role: 'Runs alongside the data path rather than carrying data: schedules jobs, runs tests and provisions environments.',
    artefact: 'daily_orders DAG · terraform apply per environment',
    control: true,
  },
  {
    id: 'consumption',
    name: 'Consumption',
    tech: 'Analytics · reporting · applications · GenAI interfaces',
    role: 'Where people and applications use the marts: dashboards, downstream services and natural-language interfaces.',
    artefact: 'fct_orders → dashboards and apps',
  },
];
