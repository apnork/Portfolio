import SectionHeader from './SectionHeader';

/** Wrapper for secondary pages: renders the single page-level h1. Tab title and meta come from RouteMeta. */
const PageShell = ({ title, label, heading, intro, children }) => (
  <div className="container-custom pb-16 pt-10 md:pb-24 md:pt-14">
    <SectionHeader as="h1" label={label} title={heading ?? title} intro={intro} />
    {children}
  </div>
);

export default PageShell;
