/**
 * Portfolio projects showcasing data engineering expertise
 * Each project demonstrates real-world problem-solving and impact
 */
export const projects = [
  {
    id: 1,
    title: 'Data Mesh implementation for Large-Scale dbt Analytics Engineering with Terraform Automation',
    problem: 'Built and designed 200+ SQL models in dbt to modularize transformation logic while automating infrastructure deployment across dev, staging, and production environments.',
    techStack: ['dbt', 'Snowflake', 'Fivetran', 'Terraform', 'Python', 'SQL'],
    architecture: 'Created modular dbt models to streamline transformation logic and enable easier debugging, testing, and documentation. Automated creation of 30+ Fivetran connectors and Snowflake resources using Terraform for repeatable, auditable, environment-specific deployments. Designed normalized Snowflake tables to handle 5+ GB of daily ingested data.',
    impact: [
      '35% reduction in pipeline runtime through modularization',
      '200+ SQL models created with improved maintainability',
      '30+ Fivetran connectors automated via Terraform',
      '20% cost reduction for queries through optimized table design'
    ],
    year: '2024'
  },
  {
    id: 2,
    title: 'On-Premise SQL Server to Snowflake Migration',
    problem: 'Migrated data from on-premise SQL Server to Snowflake data warehouse, improving query performance by up to 10x while maintaining data integrity throughout the migration process.',
    techStack: ['Snowflake', 'Talend', 'Jenkins', 'Azure DevOps', 'Python', 'SQL'],
    architecture: 'Designed system architecture in Snowflake utilizing streams, tasks, and dynamic tables. Translated SSIS packages to Talend jobs for improved performance, logging, and debugging. Implemented orchestration using Jenkins with version control via Azure DevOps. Developed Python scripts to automate scheduled job creation, eliminating manual effort.',
    impact: [
      '10x improvement in query performance compared to SQL Server',
      'Maintained data integrity throughout migration',
      'Improved logging and debugging capabilities over SSIS',
      'Saved ~10 hours of manual work weekly through automation'
    ],
    year: '2024'
  },
  {
    id: 3,
    title: 'Exasol to Snowflake Migration with Cost Optimization',
    problem: 'Migrated Luminate Store Fulfilment from in-memory database Exasol to Snowflake, increasing scalability and reducing overall infrastructure costs by approximately 60%.',
    techStack: ['Snowflake', 'Python', 'SQL'],
    architecture: 'Led end-to-end development and execution of full-scale Python migration prototype with Snowflake as primary analytics database. Translated complex Exasol queries to optimized Snowflake SQL dialect for improved performance. Created RBAC script to automate onboarding for new users and enhance access control for existing users.',
    impact: [
      '60% reduction in overall infrastructure costs',
      'Increased scalability compared to in-memory database',
      'Improved data processing efficiency and analytics workflows',
      'Enhanced data security through automated RBAC'
    ],
    year: '2022-2024'
  },
  {
    id: 4,
    title: 'GenAI-Powered Analytics Interface with Snowflake Integration',
    problem: 'Developed innovative chat interface integrated with Snowflake using OpenAI GPT-3.5 and Langchain LLM to generate and execute queries, enhancing analytics accessibility and efficiency.',
    techStack: ['Streamlit', 'Snowflake', 'OpenAI GPT-3.5', 'Langchain', 'Python'],
    architecture: 'Built chat interface using Streamlit integrated with Snowflake. Leveraged OpenAI GPT-3.5 API and Langchain Large Language Model to generate queries and seamlessly execute them in Snowflake. Designed tool to filter ELT/ETL options based on client usage, data size, connectors, and budget.',
    impact: [
      'Enhanced analytics functionality through natural language querying',
      'Reduced tool discovery time by more than 60%',
      'Improved client onboarding efficiency',
      'Seamless integration between GenAI and data warehouse'
    ],
    year: '2023'
  }
];

