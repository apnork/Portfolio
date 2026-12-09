import { useId, useRef, useState } from 'react';
import Corners from './Corners';

/**
 * Interactive architecture diagram built from a project's `diagram` data.
 *
 * - Every node is a real <button> with aria-pressed; all labels are visible without interaction.
 * - Arrow keys move between nodes, Home/End jump to the ends; Enter/Space select (native button behaviour).
 * - The detail panel is a polite live region.
 * - "All components as text" exposes every description without any interaction.
 * - No animation: selection is shown with colour and border only.
 */
const LANES = {
  flow: { title: 'Data path' },
  control: { title: 'Control plane', hint: 'Runs, versions and automates the data path' },
};

const Arrow = () => (
  <span aria-hidden="true" className="flex shrink-0 items-center justify-center text-muted">
    <svg className="h-5 w-5 rotate-90 lg:rotate-0" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 10h13M11 5l5 5-5 5" strokeLinecap="square" />
    </svg>
  </span>
);

const ArchitectureExplorer = ({ diagram, headingLevel: Heading = 'h3' }) => {
  const nodes = diagram.nodes;
  const [selectedId, setSelectedId] = useState(nodes[0].id);
  const buttonRefs = useRef({});
  const panelId = useId();
  const selected = nodes.find((n) => n.id === selectedId);

  const flow = nodes.filter((n) => n.lane === 'flow');
  const control = nodes.filter((n) => n.lane === 'control');
  const order = [...flow, ...control];

  const handleKeyDown = (event, index) => {
    const keyMap = {
      ArrowRight: index + 1,
      ArrowDown: index + 1,
      ArrowLeft: index - 1,
      ArrowUp: index - 1,
      Home: 0,
      End: order.length - 1,
    };
    if (!(event.key in keyMap)) return;
    event.preventDefault();
    const next = (keyMap[event.key] + order.length) % order.length;
    buttonRefs.current[order[next].id]?.focus();
  };

  const renderNode = (node) => {
    const index = order.indexOf(node);
    const isSelected = node.id === selectedId;
    return (
      <button
        type="button"
        ref={(el) => (buttonRefs.current[node.id] = el)}
        aria-pressed={isSelected}
        aria-controls={panelId}
        onClick={() => setSelectedId(node.id)}
        onKeyDown={(e) => handleKeyDown(e, index)}
        className={`flex h-full w-full min-h-[44px] flex-col items-start rounded-sm border px-3 py-2.5 text-left transition-colors duration-150 ${
          isSelected
            ? 'border-accent bg-tint ring-1 ring-accent'
            : 'border-line bg-surface hover:border-ink'
        }`}
      >
        <span className="font-medium leading-snug text-ink">{node.label}</span>
        <span className="mt-0.5 font-mono text-xs leading-snug text-muted">{node.tech}</span>
      </button>
    );
  };

  return (
    <figure className="relative rounded-sm border border-line bg-paper">
      <Corners />
      <div className="space-y-6 p-4 pt-8 sm:p-6 sm:pt-9">
        {/* Data path */}
        <div>
          <p className="mb-3 flex flex-wrap items-baseline gap-x-3 font-mono text-xs uppercase tracking-wider text-muted">
            <span className="font-medium text-ink">{LANES.flow.title}</span>
            <span className="normal-case tracking-normal">
              Data moves <span className="lg:hidden">from top to bottom</span>
              <span className="hidden lg:inline">from left to right</span>
            </span>
          </p>
          <ol className="flex flex-col gap-2 lg:flex-row lg:items-stretch">
            {flow.map((node, i) => (
              <li key={node.id} className="flex flex-col gap-2 lg:flex-1 lg:flex-row">
                <div className="lg:flex-1">{renderNode(node)}</div>
                {i < flow.length - 1 && <Arrow />}
              </li>
            ))}
          </ol>
        </div>

        {/* Control plane */}
        {control.length > 0 && (
          <div className="border-t border-dashed border-line pt-5">
            <p className="mb-3 flex flex-wrap items-baseline gap-x-3 font-mono text-xs uppercase tracking-wider text-muted">
              <span className="font-medium text-ink">{LANES.control.title}</span>
              <span className="normal-case tracking-normal">{LANES.control.hint}</span>
            </p>
            <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {control.map((node) => (
                <li key={node.id}>{renderNode(node)}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Detail panel */}
      <div
        id={panelId}
        aria-live="polite"
        className="grid gap-6 border-t border-line bg-surface p-4 sm:p-6 md:grid-cols-[minmax(0,14rem)_1fr]"
      >
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-muted">{LANES[selected.lane].title}</p>
          <Heading className="mt-1 text-h3">{selected.label}</Heading>
          <p className="mt-1 font-mono text-sm text-accent">{selected.tech}</p>
        </div>
        <dl className="grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-sm font-medium text-ink">What it does</dt>
            <dd className="mt-1 text-muted">{selected.responsibility}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-ink">Why it is here</dt>
            <dd className="mt-1 text-muted">{selected.why}</dd>
          </div>
        </dl>
      </div>

      <figcaption className="border-t border-line px-4 pb-8 pt-3 text-sm text-muted sm:px-6">
        {diagram.caption} Select any component for detail.
        <details className="mt-2">
          <summary className="cursor-pointer text-ink underline decoration-line underline-offset-2 hover:decoration-ink">
            All components as text
          </summary>
          <dl className="mt-3 space-y-3">
            {order.map((node) => (
              <div key={node.id}>
                <dt className="font-medium text-ink">
                  {node.label} <span className="font-mono text-xs text-muted">({LANES[node.lane].title.toLowerCase()})</span>
                </dt>
                <dd>
                  {node.responsibility} {node.why}
                </dd>
              </div>
            ))}
          </dl>
        </details>
      </figcaption>
    </figure>
  );
};

export default ArchitectureExplorer;
