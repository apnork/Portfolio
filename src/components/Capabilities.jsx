import { Link } from 'react-router-dom';
import { capabilities } from '../data/capabilities';
import { getProject } from '../data/projects';

/**
 * Full /skills view: per discipline, each technology with what it's used for and the
 * projects it appears in. A three-column table on desktop, labelled stacked rows on mobile.
 */
export const CapabilityDetail = () => (
  <div className="space-y-16">
    {capabilities.map((group) => (
      <section key={group.id} aria-labelledby={`cap-${group.id}`}>
        <div className="mb-4 max-w-2xl">
          <h2 id={`cap-${group.id}`} className="text-h3">
            {group.name}
          </h2>
          <p className="mt-1 text-muted">{group.summary}</p>
        </div>
        <div role="table" aria-labelledby={`cap-${group.id}`} className="border-b border-line">
          <div role="rowgroup" className="hidden md:block">
            <div role="row" className="grid grid-cols-[14rem_minmax(0,1fr)_16rem] gap-6 border-t border-ink py-2 font-mono text-xs uppercase tracking-wider text-muted">
              <span role="columnheader">Technology</span>
              <span role="columnheader">Used for</span>
              <span role="columnheader">Where</span>
            </div>
          </div>
          <div role="rowgroup">
            {group.items.map((item) => (
              <div
                role="row"
                key={item.name}
                className="grid gap-1 border-t border-line py-4 md:grid-cols-[14rem_minmax(0,1fr)_16rem] md:gap-6"
              >
                <span role="cell" className="font-medium text-ink">
                  {item.name}
                </span>
                <span role="cell" className="text-muted">
                  <span className="sr-only md:hidden">Used for: </span>
                  {item.usedFor}
                  {item.certification && (
                    <span className="mt-1.5 block text-sm">
                      Certified:{' '}
                      <a href={item.certification.url} target="_blank" rel="noopener noreferrer">
                        {item.certification.name}
                        <span className="sr-only"> (opens credential in a new tab)</span> ↗
                      </a>
                    </span>
                  )}
                </span>
                <span role="cell" className="text-sm">
                  {item.projects.length > 0 ? (
                    <span className="flex flex-wrap gap-x-3 gap-y-1">
                      <span className="font-mono text-xs uppercase tracking-wider text-muted md:hidden">Where:</span>
                      {item.projects.map((slug) => (
                        <Link key={slug} to={`/projects/${slug}`}>
                          {getProject(slug)?.shortTitle}
                        </Link>
                      ))}
                    </span>
                  ) : (
                    <span className="hidden text-muted md:inline">
                      <span aria-hidden="true">—</span>
                      <span className="sr-only">No linked project</span>
                    </span>
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    ))}
  </div>
);
