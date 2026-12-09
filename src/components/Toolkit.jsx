import { Link } from 'react-router-dom';
import { capabilities, technologyNames } from '../data/capabilities';
import SectionHeader from './SectionHeader';
import TechList from './TechList';

/**
 * Home "toolkit" section: an editorial introduction on the left (about 35%), the technology groups on the right.
 * Plain text and hairlines only: no cards, pills, logos or proficiency marks. Technology names are not links
 * because they have no single destination; the one link is the CTA to the detailed /skills page.
 * Reveal: the intro and each group fade up once (data-reveal), staggered by --i (see index.css).
 */
const Toolkit = () => (
  <section id="capabilities" aria-labelledby="capabilities-heading" className="container-custom section">
    <div className="grid gap-12 md:grid-cols-[minmax(0,35fr)_minmax(0,65fr)] md:gap-8 lg:gap-16">
      <div data-reveal>
        <SectionHeader
          id="capabilities-heading"
          label="THE TOOLKIT"
          title="The tools behind the data."
          intro="A collection of technologies I've worked with across the data engineering lifecycle, grouped by their role in building and running modern data platforms."
          size="fluid"
        >
          <Link to="/skills" className="mt-6 inline-block font-medium">
            Explore my technical stack →
          </Link>
        </SectionHeader>
      </div>

      <div className="grid gap-x-12 lg:grid-cols-2">
        {capabilities.map((group, i) => (
          <div key={group.id} data-reveal style={{ '--i': i }} className="border-t border-line py-5">
            <h3 className="font-sans text-base font-medium text-ink">{group.name}</h3>
            <TechList plain items={technologyNames(group)} className="mt-2 text-ink/90" />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Toolkit;
