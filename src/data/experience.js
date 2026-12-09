/**
 * Career history, from the resume baseline. Grouped company → role → client engagement.
 * Clients are described by type, not named, until the owner approves public client naming.
 * Titles: current role is "Senior Data Engineer" as set by the owner (the resume PDF may still say "Lead Engineer – Data").
 * An engagement's `slug` links to its case study (src/data/projects.js); omit it when there is no page.
 * A role may use `engagements` (client work) or plain `points`.
 */
export const experience = [
  {
    company: 'Kipi.ai',
    location: 'Bengaluru',
    start: 'Sep 2021',
    end: 'Present',
    roles: [
      {
        title: 'Senior Data Engineer',
        start: 'Nov 2024',
        end: 'Present',
        engagements: [
          {
            name: 'Enterprise data mesh',
            client: 'Enterprise open-source software company',
            slug: 'enterprise-data-mesh',
            points: [
              'Delivered a Snowflake data mesh aligned with enterprise governance and security standards, working with 10+ cross-functional client teams.',
              'Built and maintained 1,200+ dbt SQL models across 20+ data products, with 1,700+ automated data quality tests and row-level security on 6 data products.',
              'Automated provisioning of 600+ Fivetran connectors and Snowflake resources across 60+ source systems with Terraform.',
            ],
          },
          {
            name: 'SQL Server to Snowflake migration',
            client: 'Financial-services client',
            slug: 'sql-server-to-snowflake',
            points: [
              'Migrated from on-premises SQL Server to Snowflake using streams, tasks and dynamic tables; up to 10x faster queries, as reported.',
              'Translated SSIS packages into Talend jobs orchestrated with Jenkins, and automated job-file creation to save about 10 hours of manual work a week.',
            ],
          },
        ],
      },
      {
        title: 'Senior Software Engineer – Data',
        start: 'Sep 2021',
        end: 'Oct 2024',
        engagements: [
          {
            name: 'Exasol to Snowflake migration',
            client: 'Supply-chain software vendor',
            slug: 'exasol-to-snowflake',
            points: [
              'Led a Python migration prototype and moved the workload from Exasol to Snowflake, with approximately 60% lower overall cost.',
              'Translated Exasol SQL into optimised Snowflake SQL and automated RBAC onboarding.',
            ],
          },
          {
            name: 'Legacy system to Snowflake pipeline',
            client: 'Software client',
            points: [
              'Built a Python pipeline from a legacy on-premises system to Snowflake and integrated Snowflake with the client’s system.',
              'Built an analytics accelerator for usage metrics that reduced resource costs by at least 20%.',
            ],
          },
          {
            name: 'Internal tooling',
            client: 'Kipi.ai',
            slug: 'snowflake-genai-assistant',
            points: [
              'Built a Streamlit chat interface using Snowflake, OpenAI GPT-3.5 and LangChain for natural-language queries.',
              'Built a raw-material procurement optimisation tool and an ELT/ETL selection tool that cut tool-discovery time by more than 60%; led Snowflake version-control improvements using GitHub.',
            ],
          },
        ],
      },
    ],
  },
  {
    company: 'Taskmonk Technology',
    location: 'Bengaluru',
    start: 'Sep 2019',
    end: 'Dec 2020',
    roles: [
      {
        title: 'Software Engineer – Backend',
        start: 'Sep 2019',
        end: 'Dec 2020',
        points: [
          'Built REST APIs and tests, raising code and branch coverage by 10 and 14 percentage points; cut API documentation time by up to 60% using Swagger.',
          'Built client-specific usage reporting and Firebase authentication (migrating existing users from Amplify), and mentored new associates.',
        ],
      },
    ],
  },
];

export const education = {
  degree: 'Bachelor of Engineering, Computer Science and Engineering',
  school: 'Nagarjuna College of Engineering and Technology',
  period: 'Aug 2015 – Jul 2019',
};
