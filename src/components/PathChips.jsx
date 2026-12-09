/** A project's data path as small connected chips (real text, wraps on narrow screens). Control-plane nodes are left out. */
const PathChips = ({ diagram, className = '' }) => {
  const nodes = diagram.nodes.filter((n) => n.lane === 'flow');
  return (
    <ol aria-label="Data path" className={`flex flex-wrap items-center gap-y-1.5 font-mono text-xs ${className}`}>
      {nodes.map((node, i) => (
        <li key={node.id} className="flex items-center">
          <span className="rounded-sm border border-line px-2 py-0.5 text-ink">{node.label}</span>
          {i < nodes.length - 1 && (
            <span aria-hidden="true" className="px-1.5 text-brass">
              →
            </span>
          )}
        </li>
      ))}
    </ol>
  );
};

export default PathChips;
