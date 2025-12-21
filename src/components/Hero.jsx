import { Link } from 'react-router-dom';

/**
 * Hero section component for the home page
 * Displays key value proposition and call-to-action buttons
 */
const Hero = () => {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center">
          {/* Name and Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-textPrimary mb-4">
            Lead Data Engineer
          </h1>
          <p className="text-xl md:text-2xl text-textSecondary mb-8">
            Specializing in Data Migration, Modern ELT, and Cloud Data Platforms
          </p>

          {/* Value Proposition */}
          <div className="max-w-3xl mx-auto mb-12">
            <p className="text-lg text-textSecondary leading-relaxed mb-6">
              Data Engineer with 5+ years of experience delivering scalable data platforms using Snowflake, dbt, Python, Airflow and Terraform. 
              Proven track record in leading cloud migrations, building high-impact data pipelines, and utilising GenAI for automation and analytics acceleration. 
              Passionate about designing cost-optimised data architectures and automating the manual effort out of data pipelines.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="card-base p-6">
                <h3 className="font-semibold text-textPrimary mb-2">Data Migration</h3>
                <p className="text-sm text-textSecondary">
                  Migrating on-premise systems to Snowflake with 10x performance improvements and up to 60% cost reductions
                </p>
              </div>
              <div className="card-base p-6">
                <h3 className="font-semibold text-textPrimary mb-2">Modern ELT & ETL</h3>
                <p className="text-sm text-textSecondary">
                  Building scalable pipelines with dbt, Fivetran, and Terraform automation for infrastructure as code
                </p>
              </div>
              <div className="card-base p-6">
                <h3 className="font-semibold text-textPrimary mb-2">Snowflake & dbt</h3>
                <p className="text-sm text-textSecondary">
                  Advanced Snowflake features including streams, tasks, dynamic tables, RBAC, and cost optimization
                </p>
              </div>
            </div>
          </div>

          {/* Call-to-Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/projects" className="btn-primary">
              View Projects
            </Link>
            <a
              href="/assets/Sudhanshu_Singh-Data_Engineer-5+Years-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

