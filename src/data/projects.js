/**
 * Selected work. Source of truth: resume baseline. Rules for editing:
 * - Clients are described by type, not named, until the owner approves public client naming.
 * - Every metric keeps its qualifier ("up to", "approximately", "at least", "more than") and its own engagement.
 * - Fields set to null are not rendered. Leave unknowns null rather than guessing.
 * - `tagline` and `result` feed the home/projects cards: one plain-English line and one verified headline figure (or award).
 * - `isSummary` marks pages with limited published detail; the page says so.
 * - Diagram labels are conceptual; no schemas, client data or internal names.
 * Diagram nodes: lane 'flow' = the data path, lane 'control' = what runs, secures or provisions it.
 */
export const projects = [
  {
    slug: 'enterprise-data-mesh',
    title: 'A Snowflake data mesh built from dbt data products, automated tests and row-level security',
    shortTitle: 'Enterprise data mesh on Snowflake',
    client: 'Enterprise open-source software company',
    kind: 'Platform',
    tagline: 'A governed Snowflake data mesh built with 10+ business teams.',
    result: { value: '20+', label: 'data products' },
    period: 'Nov 2024 – present',
    featured: true,
    onHome: true,
    seoDescription:
      'Case study: Snowflake data mesh with 20+ dbt data products, 1,700+ automated tests, row-level security and Terraform-provisioned ingestion.',
    summary:
      'Worked with 10+ cross-functional client teams to deliver a scalable Snowflake data mesh: 1,200+ dbt SQL models across 20+ data products, ' +
      '1,700+ automated data quality tests, row-level security on 6 data products, and ingestion provisioned with Terraform.',
    context:
      'The client needed a scalable data mesh on Snowflake that met its enterprise governance and security standards. Requirements came from ' +
      '10+ cross-functional teams across finance, sales, marketing, engineering and governance.',
    constraints: [
      'Alignment with enterprise governance and security standards.',
      'Row-level access control across 6 data products.',
      'Repeatable, environment-specific deployments with no hardcoded credentials.',
    ],
    role: [
      'Gathered requirements from 10+ cross-functional client teams and delivered the Snowflake data-mesh design.',
      'Built and maintained 1,200+ SQL models across 20+ dbt data products.',
      'Implemented 1,700+ automated data quality tests.',
      'Implemented row-level security across 6 data products with Snowflake Row Access Policies, federated marts and secure mapping tables.',
      'Automated provisioning of 600+ Fivetran connectors and Snowflake resources across 60+ source systems using Terraform.',
    ],
    decisions: [
      {
        title: 'Reusable dbt layers within each data product',
        detail: 'Models are organised into staging, intermediate and mart layers, so transformation logic is reusable across the 20+ data products.',
      },
      {
        title: 'Automated tests alongside the models',
        detail: 'Data quality is covered by 1,700+ automated tests across the data products.',
      },
      {
        title: 'Row-level security inside Snowflake',
        detail: 'Row Access Policies, federated marts and secure mapping tables enforce access at the row level for 6 data products.',
      },
      {
        title: 'Ingestion and warehouse resources as code',
        detail: 'Terraform provisions Fivetran connectors and Snowflake resources, giving repeatable, environment-specific deployments with no hardcoded credentials.',
      },
    ],
    validation: 'Data quality is covered by 1,700+ automated tests.', // TODO: confirm — where and when the tests run (CI, orchestration), if shareable
    outcome: [
      'A scalable Snowflake data mesh aligned with the client’s governance and security standards.',
      'Repeatable, environment-specific deployments across 60+ source systems.',
    ],
    tech: ['Snowflake', 'dbt', 'Fivetran', 'Terraform', 'Row Access Policies', 'SQL'],
    diagram: {
      caption: 'Conceptual view of the data path and the controls around it. Not a copy of the client’s environment.',
      nodes: [
        { id: 'sources', lane: 'flow', label: 'Source systems', tech: '60+ source systems', responsibility: 'The client’s systems whose data feeds the platform. The Terraform-provisioned connectors cover 60+ of them.', why: 'Every data product starts from source data.' },
        { id: 'fivetran', lane: 'flow', label: 'Fivetran connectors', tech: '600+ connectors', responsibility: 'Replicates source data into Snowflake.', why: 'Managed ingestion, provisioned by Terraform instead of created by hand.' },
        { id: 'snowflake', lane: 'flow', label: 'Snowflake', tech: 'Snowflake', responsibility: 'Holds the ingested data and the data products built on it.', why: 'The platform the data mesh runs on.' },
        { id: 'dbt', lane: 'flow', label: 'dbt data products', tech: '1,200+ models · 20+ data products', responsibility: 'Transforms data through staging, intermediate and mart layers within each data product.', why: 'Reusable layers keep transformation logic consistent and testable.' },
        { id: 'consumers', lane: 'flow', label: 'Consumers', tech: 'Analytics and reporting', responsibility: 'Downstream users read from the marts.', why: 'Marts are what each data product exposes.' }, // TODO: confirm — consuming tools and teams
        { id: 'terraform', lane: 'control', label: 'Terraform', tech: 'Infrastructure as code', responsibility: 'Provisions Fivetran connectors and Snowflake resources for each environment.', why: 'Repeatable, environment-specific deployments with no hardcoded credentials.' },
        { id: 'tests', lane: 'control', label: 'Data quality tests', tech: '1,700+ automated tests', responsibility: 'Automated checks that accompany the dbt models.', why: 'Keeps data quality checks next to the models they cover.' },
        { id: 'security', lane: 'control', label: 'Row-level security', tech: 'Row Access Policies · secure mapping tables · federated marts', responsibility: 'Restricts which rows each audience can see across 6 data products.', why: 'Enforces governance requirements at the row level.' },
      ],
    },
  },
  {
    slug: 'sql-server-to-snowflake',
    title: 'Moving an on-premises SQL Server and SSIS estate to Snowflake',
    shortTitle: 'SQL Server to Snowflake migration',
    client: 'Financial-services client',
    kind: 'Migration',
    tagline: 'Retiring an on-premises warehouse while keeping the data intact.',
    result: { value: 'Up to 10x', label: 'faster queries, as reported' },
    period: 'Since Nov 2024', // TODO: confirm engagement dates
    featured: false,
    onHome: true,
    seoDescription:
      'Case study: migrating SQL Server and SSIS to Snowflake with streams, tasks, dynamic tables, Talend and Jenkins; up to 10x faster queries as reported.',
    summary:
      'Migrated data from an on-premises SQL Server to Snowflake, designed the Snowflake architecture around streams, tasks and dynamic tables, ' +
      'translated SSIS packages into Talend jobs, and orchestrated them with Jenkins.',
    context:
      'The client’s data lived in an on-premises SQL Server, moved by SSIS packages. The work was to migrate it to Snowflake while keeping the client’s data intact throughout.',
    constraints: [
      'Data integrity maintained throughout the migration.',
      'Existing SSIS logic carried over to the new tooling.',
      'Detailed logging of orchestrated runs.',
    ],
    role: [
      'Designed the system architecture in Snowflake using streams, tasks and dynamic tables.',
      'Translated SSIS packages into Talend jobs.',
      'Implemented orchestration in Jenkins with version control in Azure DevOps.',
      'Wrote Python scripts that create scheduled-job files on a remote server, replacing manual effort.',
    ],
    decisions: [
      { title: 'Talend for the load jobs', detail: 'SSIS packages were translated into Talend jobs, which improved performance, logging and debugging over the packages.' },
      { title: 'Streams, tasks and dynamic tables in Snowflake', detail: 'The Snowflake architecture is built on these features, designed to maintain the integrity of the client’s data during the migration.' },
      { title: 'Orchestration with detailed logs', detail: 'Jenkins orchestrates the packages with extensive, detailed logs; Azure DevOps provides version control.' },
      { title: 'Scripting the scheduled-job files', detail: 'Python scripts replaced creating scheduled-job files by hand on a remote server, saving approximately 10 hours of manual work per week.' },
    ],
    validation: 'Data integrity was maintained throughout the migration, and orchestrated runs write extensive, detailed logs.', // TODO: confirm — how integrity was checked (row counts, reconciliation), if shareable
    outcome: [
      'Query performance up to 10x better than on SQL Server, as reported.',
      'Approximately 10 hours of manual work saved per week by the Python automation.',
      'Better logging and debugging than the SSIS packages they replaced.',
    ],
    tech: ['SQL Server', 'SSIS', 'Talend', 'Snowflake', 'Jenkins', 'Azure DevOps', 'Python'],
    diagram: {
      caption: 'Migration path from the legacy server to Snowflake, with the tooling that runs it.',
      nodes: [
        { id: 'source', lane: 'flow', label: 'SQL Server + SSIS', tech: 'On-premises', responsibility: 'The legacy system and the SSIS packages being replaced.', why: 'The source of the data and the logic to carry over.' },
        { id: 'talend', lane: 'flow', label: 'Talend jobs', tech: 'Translated from SSIS', responsibility: 'Carry the SSIS logic into Talend jobs that load Snowflake.', why: 'Better performance, logging and debugging than the SSIS packages.' },
        { id: 'snowflake', lane: 'flow', label: 'Snowflake', tech: 'Streams · tasks · dynamic tables', responsibility: 'The target architecture, built on streams, tasks and dynamic tables.', why: 'Designed to maintain the integrity of the client’s data during migration.' },
        { id: 'jenkins', lane: 'control', label: 'Orchestration', tech: 'Jenkins', responsibility: 'Runs the jobs and records extensive, detailed logs.', why: 'One place to see what ran and why a run failed.' },
        { id: 'ado', lane: 'control', label: 'Version control', tech: 'Azure DevOps', responsibility: 'Holds the job definitions under version control.', why: 'Changes to the pipeline are tracked.' },
        { id: 'python', lane: 'control', label: 'Job-file automation', tech: 'Python scripts', responsibility: 'Create scheduled-job files on the remote server.', why: 'Removed a manual step, saving approximately 10 hours a week.' },
      ],
    },
  },
  {
    slug: 'exasol-to-snowflake',
    title: 'Exasol to Snowflake for a store-fulfilment analytics product',
    shortTitle: 'Exasol to Snowflake migration',
    client: 'Supply-chain software vendor',
    kind: 'Migration',
    tagline: 'Moving an in-memory analytics product to Snowflake at lower cost.',
    result: { value: '~60%', label: 'lower overall cost' },
    period: '2022 – 2024',
    featured: false,
    onHome: true,
    seoDescription:
      'Case study: a Python migration prototype that moved a store-fulfilment workload from Exasol to Snowflake, with approximately 60% lower overall cost.',
    summary:
      'Led a full-scale Python migration prototype and migrated a store-fulfilment analytics workload from the in-memory database Exasol to Snowflake, ' +
      'translating its SQL and automating RBAC onboarding.',
    context:
      'A store-fulfilment analytics product ran on Exasol, an in-memory database. The work was to move it to Snowflake as its primary analytics database, improving scalability and cost.',
    constraints: null,
    role: [
      'Led end-to-end development and execution of a full-scale Python migration prototype.',
      'Translated complex Exasol queries into optimised Snowflake SQL.',
      'Created a role-based access control (RBAC) script to automate onboarding for new users and tighten access for existing ones.',
    ],
    decisions: [
      { title: 'A full-scale prototype', detail: 'A Python prototype ran end to end with Snowflake as the primary analytics database.' },
      { title: 'Optimised SQL for Snowflake', detail: 'Exasol queries were translated into the Snowflake dialect and optimised for performance.' },
      { title: 'Access control by script', detail: 'An RBAC script automates onboarding of new users and improves access control for existing ones.' },
    ],
    validation: null,
    outcome: [
      'Improved scalability and reduced overall cost by approximately 60%.',
      'Improved data processing efficiency and streamlined analytics workflows.',
      'Better data security and less administrative overhead from automated RBAC onboarding.',
    ],
    tech: ['Exasol', 'Snowflake', 'Python', 'SQL', 'RBAC'],
    diagram: {
      caption: 'Migration path and the access-control automation around it.',
      nodes: [
        { id: 'exasol', lane: 'flow', label: 'Exasol', tech: 'In-memory database', responsibility: 'The existing analytics database for the product.', why: 'The system being migrated.' },
        { id: 'proto', lane: 'flow', label: 'Python migration prototype', tech: 'Python', responsibility: 'Runs the migration end to end at full scale.', why: 'Moves the workload onto Snowflake.' },
        { id: 'sql', lane: 'flow', label: 'Translated SQL', tech: 'Exasol SQL to Snowflake SQL', responsibility: 'Complex Exasol queries rewritten as optimised Snowflake SQL.', why: 'Improves performance on the new engine.' },
        { id: 'snowflake', lane: 'flow', label: 'Snowflake', tech: 'Primary analytics database', responsibility: 'Serves the product’s analytics after migration.', why: 'Improved scalability and approximately 60% lower overall cost.' },
        { id: 'rbac', lane: 'control', label: 'RBAC onboarding', tech: 'Script', responsibility: 'Automates onboarding of new users and access control for existing ones.', why: 'Improves data security and reduces administrative overhead.' },
      ],
    },
  },
  {
    slug: 'snowflake-genai-assistant',
    title: 'A natural-language query assistant for Snowflake',
    shortTitle: 'Snowflake GenAI assistant',
    client: 'Internal (Kipi.ai)',
    kind: 'Internal tool',
    tagline: 'Ask the warehouse a question in plain English.',
    result: { value: 'Eureka Award', label: 'Innovator of the Quarter, Oct 2023' },
    period: '2023',
    featured: false,
    onHome: true,
    isSummary: true,
    seoDescription:
      'Project summary: a Streamlit chat interface using OpenAI GPT-3.5 and LangChain to generate and run Snowflake queries from natural language.',
    summary:
      'Developed a Streamlit chat interface that uses OpenAI GPT-3.5 and LangChain to generate Snowflake queries from natural language and execute them.',
    context: 'Internal Kipi.ai work on top of Snowflake: letting people ask questions in natural language and have the query generated and executed for them.',
    constraints: null,
    role: [
      'Developed the Streamlit chat interface, integrated with Snowflake, OpenAI GPT-3.5 and LangChain.',
      'Built a raw-material procurement optimisation tool.',
      'Developed an ELT/ETL selection tool that filters options by usage, data size, available connectors and budget.',
      'Led Snowflake version-control improvements using GitHub.',
    ],
    decisions: null,
    validation: null,
    outcome: [
      'Recognised with the Kipi Eureka Award (October 2023) for the Python and Streamlit application integrating Snowflake with the OpenAI GPT-3.5 API.',
      'The ELT/ETL selection tool reduced tool-discovery time by more than 60%.',
    ],
    tech: ['Streamlit', 'Snowflake', 'OpenAI GPT-3.5', 'LangChain', 'Python'],
    diagram: {
      caption: 'Conceptual flow of a question through the assistant. The resume describes GPT-3.5 and LangChain; no scale or accuracy figures are claimed.',
      nodes: [
        { id: 'question', lane: 'flow', label: 'User question', tech: 'Natural language', responsibility: 'A question asked in plain English.', why: 'Removes the need to write SQL by hand.' },
        { id: 'streamlit', lane: 'flow', label: 'Streamlit interface', tech: 'Streamlit · Python', responsibility: 'The chat interface where the question is entered and the result is shown.', why: 'A lightweight front end for an internal tool.' },
        { id: 'llm', lane: 'flow', label: 'Query generation', tech: 'OpenAI GPT-3.5 · LangChain', responsibility: 'Generates a query from the question.', why: 'Turns natural language into SQL.' },
        { id: 'snowflake', lane: 'flow', label: 'Snowflake', tech: 'Snowflake', responsibility: 'Executes the generated query and returns the result.', why: 'The data lives here.' },
      ],
    },
  },
  {
    slug: 'terraform-provisioning',
    title: 'Provisioning Fivetran connectors and Snowflake resources with Terraform',
    shortTitle: 'Terraform provisioning for Fivetran and Snowflake',
    client: 'Enterprise open-source software company',
    kind: 'Automation',
    tagline: 'Repeatable provisioning of Fivetran connectors across 60+ source systems.',
    result: { value: '600+', label: 'Fivetran connectors automated' },
    period: 'Nov 2024 – present',
    featured: false,
    onHome: false,
    isSummary: true,
    seoDescription:
      'Project summary: Terraform provisioning of 600+ Fivetran connectors and Snowflake resources across 60+ source systems, environment by environment.',
    summary: 'Automated provisioning of 600+ Fivetran connectors and Snowflake resources across 60+ source systems with Terraform.',
    context: 'Ingestion for the enterprise data mesh spans 60+ source systems, so connectors and Snowflake resources needed to be created repeatably for each environment.',
    constraints: ['No hardcoded credentials.', 'Environment-specific deployments.'],
    role: ['Automated provisioning of 600+ Fivetran connectors and Snowflake resources across 60+ source systems using Terraform.'],
    decisions: null,
    validation: null,
    outcome: ['Repeatable, environment-specific deployments with no hardcoded credentials.'],
    tech: ['Terraform', 'Fivetran', 'Snowflake'],
    diagram: {
      caption: 'Ingestion path, with Terraform provisioning the resources it runs on.',
      nodes: [
        { id: 'sources', lane: 'flow', label: 'Source systems', tech: '60+ source systems', responsibility: 'The systems being ingested.', why: 'Where the data originates.' },
        { id: 'fivetran', lane: 'flow', label: 'Fivetran connectors', tech: '600+ connectors', responsibility: 'Replicate source data into Snowflake.', why: 'Managed ingestion at scale.' },
        { id: 'snowflake', lane: 'flow', label: 'Snowflake resources', tech: 'Snowflake', responsibility: 'Receive and hold the ingested data.', why: 'The destination for every connector.' },
        { id: 'terraform', lane: 'control', label: 'Terraform', tech: 'Infrastructure as code', responsibility: 'Provisions the Fivetran connectors and Snowflake resources.', why: 'Repeatable provisioning instead of manual setup.' },
        { id: 'env', lane: 'control', label: 'Environment-specific config', tech: 'Per-environment deployments', responsibility: 'Applies the same definitions to each environment.', why: 'Deployments stay consistent across environments.' },
        { id: 'secrets', lane: 'control', label: 'Credentials', tech: 'Kept out of code', responsibility: 'Credentials are not hardcoded in the configuration.', why: 'Keeps secrets out of version control.' },
      ],
    },
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
