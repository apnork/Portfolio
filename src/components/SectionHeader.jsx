/**
 * Consistent section opening: small mono label, heading, optional intro.
 * `as` lets subpages use h1 for the page heading; `size="sm"` keeps a section title quiet so the content under it leads; `size="fluid"` is for a side-by-side intro (smaller heading until lg, no bottom margin).
 */
const SectionHeader = ({ label, title, intro, as: Heading = 'h2', size = 'md', id, children }) => (
  <header className={`max-w-3xl ${size === 'sm' ? 'mb-6 md:mb-8' : size === 'fluid' ? '' : 'mb-10 md:mb-14'}`}>
    {label && (
      <span className="section-label flex items-center gap-3">
        <span aria-hidden="true" className="h-2 w-2 rotate-45 bg-brass" />
        {label}
        <span aria-hidden="true" className="h-px w-16 bg-gradient-to-r from-brass to-transparent" />
      </span>
    )}
    <Heading id={id} className={Heading === 'h1' ? 'text-display' : size === 'sm' ? 'text-h3' : size === 'fluid' ? 'text-h3 lg:text-h2' : 'text-h2'}>
      {title}
    </Heading>
    {intro && <p className="mt-4 text-lead text-muted">{intro}</p>}
    {children}
  </header>
);

export default SectionHeader;
