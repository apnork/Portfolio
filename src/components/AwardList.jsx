import { awards } from '../data/awards';

/** Text rows for awards, with the date in a tabular-number column. */
const AwardList = () => (
  <ul className="border-b border-line">
    {awards.map((award) => (
      <li key={`${award.name}-${award.date}`} className="grid gap-x-6 gap-y-1 border-t border-line py-4 sm:grid-cols-[minmax(0,1fr)_5rem]">
        <div>
          <p className="font-medium text-ink">{award.name}</p>
          <p className="mt-1 text-[0.9375rem] text-muted">{award.note}</p>
        </div>
        <p className="font-mono text-sm tabular-nums text-muted sm:text-right">{award.date}</p>
      </li>
    ))}
  </ul>
);

export default AwardList;
