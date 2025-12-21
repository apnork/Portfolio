/**
 * Skills data organized by category
 * Represents technical expertise and practices
 */
export const skills = {
  languages: [
    {
      id: 1,
      name: 'Python',
      level: 'Expert',
      description: 'Data processing, ETL scripts, automation, and pipeline development'
    },
    {
      id: 2,
      name: 'Scala',
      level: 'Advanced',
      description: 'Spark-based data processing pipelines'
    },
    {
      id: 3,
      name: 'SQL',
      level: 'Expert',
      description: 'Complex queries, optimization, and data modeling across Snowflake, SQL Server, PostgreSQL'
    },
    {
      id: 4,
      name: 'Java',
      level: 'Intermediate',
      description: 'Backend development and API implementation'
    },
    {
      id: 5,
      name: 'JavaScript',
      level: 'Intermediate',
      description: 'Frontend development and tooling'
    }
  ],
  warehousing: [
    {
      id: 6,
      name: 'Snowflake',
      level: 'Expert',
      description: 'Data warehousing, streams, tasks, dynamic tables, RBAC, and cost optimization'
    },
    {
      id: 7,
      name: 'dbt',
      level: 'Expert',
      description: 'Analytics engineering, 200+ model development, modular transformation logic'
    }
  ],
  etl: [
    {
      id: 8,
      name: 'Fivetran',
      level: 'Advanced',
      description: 'ELT pipeline orchestration, connector automation with Terraform'
    },
    {
      id: 9,
      name: 'Talend',
      level: 'Advanced',
      description: 'Enterprise data integration, SSIS package translation, ETL workflows'
    },
    {
      id: 10,
      name: 'Qlik Replicate',
      level: 'Intermediate',
      description: 'Data replication and migration tools'
    }
  ],
  practices: [
    {
      id: 11,
      name: 'Data Migration Strategies',
      level: 'Expert',
      description: 'On-premise to Snowflake migrations (SQL Server, Exasol) with 10x performance improvements'
    },
    {
      id: 12,
      name: 'Incremental Loading',
      level: 'Expert',
      description: 'Efficient data pipeline design handling 5+ GB daily ingestion'
    },
    {
      id: 13,
      name: 'Cost Optimization',
      level: 'Expert',
      description: 'Cloud resource optimization achieving 20-60% cost reductions through query and warehouse optimization'
    },
    {
      id: 14,
      name: 'RBAC & Governance',
      level: 'Expert',
      description: 'Automated access control scripts, security compliance, and user onboarding automation'
    },
    {
      id: 15,
      name: 'Infrastructure as Code',
      level: 'Advanced',
      description: 'Terraform automation for Fivetran connectors, Snowflake resources, and environment deployments'
    }
  ]
};

