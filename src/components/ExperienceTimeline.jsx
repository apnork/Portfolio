import { Link } from 'react-router-dom';
import { experience } from '../data/experience';

const Points = ({ items }) => (
  <ul className="mt-2 space-y-1.5">
    {items.map((point) => (
      <li
        key={point}
        className="relative before:absolute before:-left-3.5 before:top-[0.7em] before:h-1 before:w-1 before:rounded-full before:bg-muted"
      >
        {point}
      </li>
    ))}
  </ul>
);

/**
 * Editorial timeline grouped company → role → client engagement.
 * Dates sit in a left column; engagements link to their case study when one exists.
 */
const ExperienceTimeline = ({ headingLevel: Company = 'h3' }) => (
  <ol className="border-b border-line">
    {experience.map((job) => (
      <li key={job.company} className="grid gap-x-8 gap-y-2 border-t border-line py-8 md:grid-cols-[12rem_minmax(0,1fr)] md:items-baseline">
        <p className="font-mono text-sm tabular-nums text-muted">
          <time>{job.start}</time> – <time>{job.end}</time>
        </p>
        <div className="max-w-[43rem]">
          <Company className="text-h3">
            {job.company}
            <span className="ml-3 font-sans text-base font-normal text-muted">{job.location}</span>
          </Company>

          <div className="mt-4 space-y-7">
            {job.roles.map((role) => {
              // One role spanning the whole tenure: the dates already show in the left column.
              const repeatsDates = job.roles.length === 1 && role.start === job.start && role.end === job.end;
              return (
              <div key={role.title}>
                <p className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <span className="text-lg font-semibold text-ink">{role.title}</span>
                  {!repeatsDates && (
                    <span className="font-mono text-sm tabular-nums text-muted">
                      {role.start} – {role.end}
                    </span>
                  )}
                </p>

                {role.points && <Points items={role.points} />}

                {role.engagements && (
                  <div className="mt-3 space-y-5">
                    {role.engagements.map((eng) => (
                      <div key={eng.name} className="border-t border-line pt-3">
                        <p className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                          <span className="font-medium text-ink">{eng.name}</span>
                          <span className="text-sm text-muted">{eng.client}</span>
                          {eng.slug && (
                            <Link to={`/projects/${eng.slug}`} className="text-sm">
                              Case study<span className="sr-only">: {eng.name}</span> →
                            </Link>
                          )}
                        </p>
                        <Points items={eng.points} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
              );
            })}
          </div>
        </div>
      </li>
    ))}
  </ol>
);

export default ExperienceTimeline;
