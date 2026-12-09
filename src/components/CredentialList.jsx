import { certifications } from '../data/certifications';

/** Text-led credential rows. Year and link appear only when confirmed in the data file. */
const CredentialList = () => (
  <ul className="border-b border-line">
    {certifications.map((cert) => (
      <li
        key={cert.id}
        className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-1 border-t border-line py-4 sm:grid-cols-[minmax(0,1fr)_10rem_4rem]"
      >
        <span className="font-medium text-ink">
          {cert.url ? (
            <a href={cert.url} target="_blank" rel="noopener noreferrer">
              {cert.name}
              <span className="sr-only"> (opens credential in a new tab)</span>
            </a>
          ) : (
            cert.name
          )}
        </span>
        <span className="text-muted sm:order-none">{cert.issuer}</span>
        <span className="col-span-2 font-mono text-sm tabular-nums text-muted sm:col-span-1 sm:text-right">
          {cert.year ?? ''}
        </span>
      </li>
    ))}
  </ul>
);

export default CredentialList;
