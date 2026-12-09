/**
 * Skills grouped by area. One source for both views:
 *  - the home "toolkit" section lists each technology by name (`names`, or `[name]` when absent), in this order;
 *  - /skills shows one row per item with what it is used for and the projects it appears in.
 * `projects` holds project slugs from projects.js, rendered as links.
 *
 * Sources: the resume skills list, credential pages, previously published site material, and the owner's own
 * 2026-12-09 toolkit brief. Items marked "owner brief" are NOT on the resume: Databricks, Google Cloud Platform, Docker.
 * Their `usedFor` is a plain description of the tool, not a claim about a specific project. // TODO: confirm — add to the resume or remove
 * Still unverified, so not listed: Pub/Sub, BigQuery, schemachange.
 * Snowflake Cortex AI is listed because the SnowPro Specialty: Gen AI certification covers it (certification scope, not project use).
 */
export const capabilities = [
  {
    id: 'programming',
    name: 'Programming',
    summary: 'Languages I write pipelines, tooling and applications in.',
    items: [
      { name: 'Python', usedFor: 'Data pipelines, migration tooling, automation scripts and Streamlit applications.', projects: ['exasol-to-snowflake', 'sql-server-to-snowflake', 'snowflake-genai-assistant'] },
      { name: 'SQL', usedFor: 'Modelling, query translation between dialects, and optimisation.', projects: ['enterprise-data-mesh', 'exasol-to-snowflake'] },
      { name: 'Scala', usedFor: 'Spark-based data processing.', projects: [] },
      { name: 'Java, JavaScript', names: ['Java', 'JavaScript'], usedFor: 'Backend and API work, front-end and tooling.', projects: [] },
    ],
  },
  {
    id: 'integration',
    name: 'Data Integration & Modelling',
    summary: 'Getting data out of source systems, then shaping it into models people can trust.',
    items: [
      { name: 'dbt', usedFor: 'Layered staging, intermediate and mart models with automated data quality tests.', projects: ['enterprise-data-mesh'] },
      { name: 'Fivetran', usedFor: 'Managed connectors, provisioned through Terraform.', projects: ['terraform-provisioning', 'enterprise-data-mesh'] },
      { name: 'Talend', usedFor: 'Enterprise load jobs, including translating SSIS packages.', projects: ['sql-server-to-snowflake'] },
      { name: 'Qlik Replicate', usedFor: 'Database replication for migrations.', projects: [] },
      { name: 'Atlan', usedFor: 'Data catalogue and governance tooling.', projects: [] },
    ],
  },
  {
    id: 'databases',
    name: 'Databases & Warehouses',
    summary: 'Platforms I design for, migrate to and tune.',
    items: [
      { name: 'Snowflake', usedFor: 'Streams, tasks, dynamic tables, Row Access Policies, RBAC, and cost and performance tuning.', projects: ['enterprise-data-mesh', 'sql-server-to-snowflake', 'exasol-to-snowflake'] },
      { name: 'SQL Server', usedFor: 'Legacy source system, migrated to Snowflake.', projects: ['sql-server-to-snowflake'] },
      { name: 'Exasol', usedFor: 'In-memory analytics database, migrated to Snowflake.', projects: ['exasol-to-snowflake'] },
      { name: 'PostgreSQL, MySQL', names: ['PostgreSQL', 'MySQL'], usedFor: 'Operational databases as sources and application stores.', projects: [] },
      { name: 'Databricks', usedFor: 'Lakehouse data platform.', projects: [] }, // owner brief — not on resume
    ],
  },
  {
    id: 'orchestration',
    name: 'Orchestration & Delivery',
    summary: 'Running pipelines on schedule and shipping changes safely.',
    items: [
      { name: 'Apache Airflow', usedFor: 'Workflow orchestration.', projects: [] }, // TODO: confirm — which project, if shareable
      { name: 'Jenkins', usedFor: 'Orchestrating Talend jobs with detailed run logs.', projects: ['sql-server-to-snowflake'] },
      { name: 'Azure DevOps, GitHub Actions', names: ['Azure DevOps', 'GitHub Actions'], usedFor: 'Version control and CI for pipeline and database code; Git-based Snowflake version control.', projects: ['sql-server-to-snowflake'] },
    ],
  },
  {
    id: 'cloud',
    name: 'Cloud & Infrastructure',
    summary: 'Infrastructure defined in code, per environment.',
    items: [
      { name: 'Google Cloud Platform', usedFor: 'Cloud platform services for storage, compute and data.', projects: [] }, // owner brief — not on resume
      { name: 'AWS (S3, EC2, Lambda)', names: ['AWS'], usedFor: 'Storage, compute and serverless functions around data pipelines.', projects: [] },
      { name: 'Terraform', usedFor: 'Fivetran connectors and Snowflake resources, with repeatable environment-specific deployments.', projects: ['terraform-provisioning'] },
      { name: 'Docker', usedFor: 'Containerised builds and environments.', projects: [] }, // owner brief — not on resume
    ],
  },
  {
    id: 'ai',
    name: 'AI & LLM',
    summary: 'Putting warehouse data in front of people and LLM applications.',
    items: [
      {
        name: 'Snowflake Cortex AI',
        usedFor: 'Cortex AI and LLM functions, RAG and search architectures, and document processing: the areas covered by the SnowPro Specialty: Gen AI certification.',
        projects: [],
        certification: { name: 'SnowPro Specialty: Gen AI', url: 'https://achieve.snowflake.com/be4d3900-1a26-485e-a6e2-1794ef611b7d#acc.0cws1ZGa' },
      },
      { name: 'LLM Integration', usedFor: 'OpenAI GPT-3.5 and LangChain for natural-language query generation on Snowflake, in a Streamlit app.', projects: ['snowflake-genai-assistant'] },
      { name: 'RAG, vector databases', names: ['RAG', 'Vector Databases'], usedFor: 'Retrieval-augmented generation concepts and vector stores.', projects: [] },
      { name: 'Prompt Engineering', usedFor: 'Designing and refining prompts for LLM applications.', projects: [] },
      { name: 'Model Context Protocol (MCP)', usedFor: 'Connecting LLM applications to tools and data.', projects: [] },
    ],
  },
];

/** Every technology name in display order (used for the toolkit view and structured data). */
export const technologyNames = (group) => group.items.flatMap((item) => item.names ?? [item.name]);
