import { Link } from 'react-router-dom';
import PageShell from '../components/PageShell';
import { CapabilityDetail } from '../components/Capabilities';

/** /skills — kept as the URL; now the full capabilities taxonomy. */
const Skills = () => (
  <PageShell
    title="Capabilities"
    label="THE TOOLKIT"
    heading="The tools behind the data."
    intro="A collection of technologies I've worked with across the data engineering lifecycle, grouped by their role in building and running modern data platforms."
  >
    <CapabilityDetail />
    <p className="mt-16 border-t border-line pt-6 text-muted">
      Certifications are listed on the <Link to="/certifications">certifications page</Link>.
    </p>
  </PageShell>
);

export default Skills;
