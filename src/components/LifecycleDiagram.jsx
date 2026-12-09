import { useId, useState } from 'react';
import { pipelineStages } from '../data/pipeline';
import { useFirstScroll } from '../hooks/useFirstScroll';
import Corners from './Corners';

/**
 * Hero visual: a representative data-platform architecture as an ordered list of stages.
 * The whole stage row is one disclosure button (aria-expanded) that reveals its role and a synthetic example artefact.
 * Always vertical so labels never shrink. Everything is visible from first paint; the only motion is a one-off
 * walkthrough (a dash down the connector, each stage number lighting up in turn) that starts on the first scroll down.
 * Removed under prefers-reduced-motion (see index.css and useFirstScroll).
 */
const LifecycleDiagram = () => {
  const [openId, setOpenId] = useState(pipelineStages[0].id);
  const baseId = useId();
  const started = useFirstScroll();

  return (
    <figure className={`relative rounded-sm border border-line bg-surface p-5 pt-7 sm:p-6 sm:pt-8 ${started ? 'is-playing' : ''}`}>
      <Corners />
      <figcaption className="mb-5 border-b border-line pb-3">
        <span className="block font-mono text-sm font-medium text-ink">Representative data-platform architecture</span>
        <span className="mt-1 block text-sm text-muted">A composite, not one implementation. Select a stage for detail.</span>
      </figcaption>

      <div className="relative">
        {/* Static connector through the marker centres, plus one dash that travels it once. Decorative. */}
        <svg
          aria-hidden="true"
          focusable="false"
          className="pointer-events-none absolute left-[calc(1.5rem-1px)] top-[1.7rem] h-[calc(100%-3.4rem)] w-[2px] overflow-visible"
          viewBox="0 0 2 100"
          preserveAspectRatio="none"
        >
          <path d="M1 0V100" fill="none" stroke="rgb(var(--color-line))" strokeWidth="1.5" />
          <path d="M1 0V100" pathLength="100" className="packet" fill="none" stroke="rgb(var(--color-accent))" strokeWidth="2" strokeLinecap="round" strokeDasharray="5 300" />
        </svg>

        <ol>
          {pipelineStages.map((stage, i) => {
            const isOpen = stage.id === openId;
            const panelId = `${baseId}-${stage.id}`;
            return (
              <li key={stage.id} style={{ '--i': i }}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : stage.id)}
                  className={`relative grid min-h-[56px] w-full grid-cols-[2rem_minmax(0,1fr)_auto] items-start gap-x-3 rounded-sm px-2 py-2.5 text-left transition-colors duration-150 ${
                    isOpen ? 'bg-tint/60' : 'hover:bg-tint/40'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`stage-marker relative z-10 -mt-0.5 flex h-8 w-8 items-center justify-center rounded-sm border bg-paper font-mono text-xs font-medium ${
                      isOpen ? 'border-accent text-accent' : 'border-ink text-ink'
                    }`}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>
                    <span className="font-medium text-ink">{stage.name}</span>
                    {stage.control && <span className="ml-2 font-mono text-xs text-muted">runs alongside</span>}
                    <span className="mt-0.5 block font-mono text-sm leading-snug text-accent">{stage.tech}</span>
                  </span>
                  <span aria-hidden="true" className="mt-0.5 font-mono text-muted">{isOpen ? '−' : '+'}</span>
                </button>
                <div id={panelId} hidden={!isOpen} className="ml-[3.25rem] mr-2 border-t border-line pb-3 pt-3 text-[0.9375rem]">
                  <p className="text-muted">{stage.role}</p>
                  <p className="mt-2 break-words font-mono text-xs">
                    <span className="text-muted">Example artefact: </span>
                    <span className="text-ink">{stage.artefact}</span>
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </figure>
  );
};

export default LifecycleDiagram;
