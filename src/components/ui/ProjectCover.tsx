import type { Project } from '../../types/content';
import { asset } from '../../lib/asset';

/**
 * Shows the project's screenshot if one is set in projects.ts.
 * Otherwise draws a clean cover with the project's data flow, so no fake screenshots are needed.
 */
export function ProjectCover({ project, index }: { project: Project; index: number }) {
  if (project.image) {
    return (
      <div className="overflow-hidden rounded-md border border-line bg-surface">
        <img
          src={asset(project.image)}
          alt={project.imageAlt ?? `Screenshot of ${project.name}`}
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  return (
    <div
      className="relative flex aspect-[16/10] flex-col overflow-hidden rounded-md border border-line bg-surface p-5 sm:p-8"
      aria-hidden="true"
    >
      {/* Blueprint grid */}
      <div
        className="absolute inset-0 opacity-[0.5] transition-opacity duration-700 group-hover:opacity-80"
        style={{
          backgroundImage:
            'linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          maskImage: 'radial-gradient(ellipse at 70% 30%, black 20%, transparent 75%)',
        }}
      />

      <div className="relative flex items-start justify-between font-mono text-[10.5px] uppercase tracking-[0.16em] text-subtle">
        <span>{project.category}</span>
        <span>P/{String(index + 1).padStart(2, '0')}</span>
      </div>

      <p className="pointer-events-none absolute -right-2 -bottom-10 font-serif text-[clamp(9rem,22vw,15rem)] leading-none text-fg/[0.045] transition-transform duration-700 ease-out-soft select-none group-hover:-translate-y-2">
        {String(index + 1).padStart(2, '0')}
      </p>

      {project.flow && project.flow.length > 0 && (
        <div className="relative my-auto">
        <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-accent/80">Data flow</p>
        <div className="flex flex-wrap items-center gap-y-3 font-mono text-[11px] text-fg/80 sm:text-[12.5px]">
          {project.flow.map((step, i) => (
            // Each arrow is kept together with the step after it, so lines never end on an arrow.
            <span key={step} className="flex items-center whitespace-nowrap">
              {i > 0 && (
                <span className="mx-1.5 flex items-center text-accent/70 sm:mx-2.5">
                  <span className="h-px w-3 bg-current sm:w-6" />
                  <span className="-ml-px text-[9px]">▸</span>
                </span>
              )}
              <span className="rounded-[3px] border border-line-strong bg-bg/80 px-2.5 py-1.5 transition-colors duration-500 group-hover:border-accent/50 sm:px-3 sm:py-2">
                {step}
              </span>
            </span>
          ))}
        </div>
        </div>
      )}
    </div>
  );
}
