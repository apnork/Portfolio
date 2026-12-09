import { Link } from 'react-router-dom';
import PageShell from '../components/PageShell';

const NotFound = () => (
  <PageShell title="Page not found" label="404" intro="That address doesn't match anything on this site.">
    <ul className="space-y-2">
      <li><Link to="/">Home</Link></li>
      <li><Link to="/#work">Selected work</Link></li>
      <li><Link to="/#contact">Contact</Link></li>
    </ul>
  </PageShell>
);

export default NotFound;
