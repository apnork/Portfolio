import PageShell from '../components/PageShell';
import ContactLinks from '../components/ContactLinks';

/** /contact — kept as a route; direct links replace the old non-functional form. */
const Contact = () => (
  <PageShell
    title="Contact"
    label="Contact"
    heading="Have a data platform problem to solve?"
    intro="Open to conversations about data engineering, platform modernisation, and GenAI-enabled data systems. Email is the quickest way to reach me."
  >
    <ContactLinks className="max-w-2xl border-t border-line pt-8" />
  </PageShell>
);

export default Contact;
