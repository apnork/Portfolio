import { Link } from 'react-router-dom';
import { metrics } from '../data/metrics';
import CountUp from './CountUp';

/**
 * "Impact at a glance": verified figures in plain business language. Numbers count up once when the strip
 * scrolls into view (see CountUp); each figure names its engagement and links to it.
 */
const MetricsStrip = () => (
  <section aria-labelledby="metrics-heading" className="container-custom">
    <h2 id="metrics-heading" className="section-label border-t border-line pt-6">
      Impact at a glance
    </h2>
    <ul className="grid gap-x-8 gap-y-6 pb-12 sm:grid-cols-2 lg:grid-cols-5">
      {metrics.map((m) => (
        <li key={m.label}>
          <p className="text-h3 font-semibold tabular-nums text-ink">
            <CountUp prefix={m.prefix} to={m.to} suffix={m.suffix} />
          </p>
          <p className="mt-0.5 text-[0.9375rem] font-medium text-ink">{m.label}</p>
          <p className="mt-1 text-sm">
            <Link to={`/projects/${m.slug}`}>{m.context}</Link>
          </p>
        </li>
      ))}
    </ul>
  </section>
);

export default MetricsStrip;
