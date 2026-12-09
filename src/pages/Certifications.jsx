import PageShell from '../components/PageShell';
import CredentialList from '../components/CredentialList';
import AwardList from '../components/AwardList';

const Certifications = () => (
  <PageShell title="Certifications and awards" label="Credentials" intro="Vendor certifications across Snowflake, Airflow and Dataiku, and awards from Kipi.ai.">
    <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
      <section aria-labelledby="certs-heading">
        <h2 id="certs-heading" className="mb-4 text-h3">Certifications</h2>
        <CredentialList />
      </section>
      <section aria-labelledby="awards-heading">
        <h2 id="awards-heading" className="mb-4 text-h3">Awards</h2>
        <AwardList />
      </section>
    </div>
  </PageShell>
);

export default Certifications;
