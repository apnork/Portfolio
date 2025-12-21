/**
 * About page component
 * Professional summary and experience overview
 */
const About = () => {
  return (
    <div className="section-padding">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-textPrimary mb-8">About</h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-textSecondary leading-relaxed mb-6">
              Data Engineer with 5+ years of experience delivering scalable data platforms using Snowflake, dbt, Python, and Terraform. 
              I lead cloud migrations, build high-impact pipelines, and apply GenAI for automation and analytics acceleration. 
              My work focuses on designing cost-optimized data architectures and eliminating manual effort from data pipelines.
            </p>

            <p className="text-lg text-textSecondary leading-relaxed mb-6">
              I take full ownership of data platforms, working with cross-functional teams to gather requirements, assess architectures, 
              and propose scalable, cost-effective solutions. My approach combines deep technical knowledge with a focus on business 
              outcomes, delivering solutions that drive measurable improvements in performance, cost, and operational efficiency.
            </p>

            <h2 className="text-2xl font-semibold text-textPrimary mt-8 mb-4">Core Expertise</h2>
            <ul className="list-disc list-inside text-lg space-y-2 text-textSecondary">
              <li>Snowflake migrations from on-premise systems (SQL Server, Exasol) with 10x performance improvements</li>
              <li>Analytics engineering with dbt, building 200+ SQL models to modularize transformation logic</li>
              <li>ELT orchestration and automation using Fivetran, Talend, and Terraform for infrastructure as code</li>
              <li>Infrastructure as code with Terraform for repeatable, auditable deployments across environments</li>
              <li>Performance and cost optimization, reducing infrastructure costs by 20-60% through query optimization and resource management</li>
              <li>RBAC and governance automation, implementing access control scripts for enhanced data security</li>
            </ul>

            <h2 className="text-2xl font-semibold text-textPrimary mt-8 mb-4">Engineering Philosophy</h2>
            <p className="text-lg text-textSecondary leading-relaxed">
              I prioritize cost-aware architecture, designing systems that balance performance with operational efficiency. 
              Automation is central to my approach—I build tools and scripts to eliminate manual work, whether it's 
              creating scheduled jobs, automating user onboarding, or streamlining ELT tool discovery. Reliability and 
              observability matter deeply; I implement comprehensive logging, version control, and monitoring to ensure 
              systems are maintainable and debuggable. Every solution considers long-term sustainability, team productivity, 
              and the trade-offs between complexity and value.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

