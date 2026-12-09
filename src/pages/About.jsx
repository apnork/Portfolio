import PageShell from '../components/PageShell';
import ExperienceTimeline from '../components/ExperienceTimeline';
import { education } from '../data/experience';

/** /about — bio, working approach, experience and education (all from the resume / previous site). */
const About = () => (
  <PageShell title="About" label="About" heading="Senior Data Engineer in Bengaluru">
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-baseline lg:gap-16">
      <div className="prose-body max-w-prose text-lead">
        <p>
          I&apos;m a data engineer in Bengaluru with 6+ years of experience. Since 2021 I&apos;ve worked at Kipi.ai on client data
          platforms: moving warehouses off SQL Server and Exasol onto Snowflake, building dbt data products with automated
          tests, and putting ingestion and warehouse resources under Terraform. Before that I built backend APIs at Taskmonk.
        </p>
        <p className="text-muted">
          On client work I usually own the platform end to end: gathering requirements with the teams who use the
          data, assessing what exists, proposing the target architecture, and then building it.
        </p>
      </div>
      <section aria-labelledby="approach-heading">
        <h2 id="approach-heading" className="text-h3">How I work</h2>
        <dl className="mt-6 space-y-5">
          <div>
            <dt className="font-medium">Cost is a design input</dt>
            <dd className="mt-1 text-muted">Table design, warehouse sizing and query patterns are decided with the bill in mind, not tuned afterwards.</dd>
          </div>
          <div>
            <dt className="font-medium">Automate the repeated step</dt>
            <dd className="mt-1 text-muted">Scheduled-job files, user onboarding, connector setup: if it is done by hand more than twice, it becomes a script or Terraform.</dd>
          </div>
          <div>
            <dt className="font-medium">Make failures traceable</dt>
            <dd className="mt-1 text-muted">Detailed job logs, version control for everything, and environments that are reproducible from code.</dd>
          </div>
          <div>
            <dt className="font-medium">Weigh complexity against value</dt>
            <dd className="mt-1 text-muted">A system the team can maintain beats a clever one they can&apos;t.</dd>
          </div>
        </dl>
      </section>
    </div>

    <section aria-labelledby="about-experience" className="mt-20">
      <h2 id="about-experience" className="mb-8 text-h2">Experience</h2>
      <ExperienceTimeline />
    </section>

    <section aria-labelledby="education" className="mt-16 grid gap-2 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-8">
      <h2 id="education" className="font-mono text-sm font-medium uppercase tracking-wider text-muted">Education</h2>
      <p>
        {education.degree}, {education.school}
        <span className="ml-2 block font-mono text-sm tabular-nums text-muted sm:inline">{education.period}</span>
      </p>
    </section>
  </PageShell>
);

export default About;
