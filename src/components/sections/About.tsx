import { personal } from '../../data/personal';
import { revealDelay } from '../../lib/reveal';
import { sections } from '../../data/sections';
import { Section } from '../ui/Section';
import { ApiCard } from '../ui/ApiCard';

/** Stretches the last fact so the grid never shows an empty cell (2 columns on mobile, 3 from sm). */
function lastCellSpan(count: number): string {
  const mobile = count % 2 === 1 ? 'col-span-2' : '';
  const desktop = count % 3 === 1 ? 'sm:col-span-3' : count % 3 === 2 ? 'sm:col-span-2' : 'sm:col-span-1';
  return `${mobile} ${desktop}`;
}

export function About() {
  const [lead, ...rest] = personal.about;

  return (
    <Section id="about" heading={sections.about}>
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p className="reveal text-[clamp(1.25rem,2.1vw,1.5rem)] leading-[1.5] tracking-[-0.005em] text-fg">{lead}</p>
          <div className="mt-8 space-y-5 text-[15.5px] leading-[1.75] text-muted">
            {rest.map((paragraph, i) => (
              <p key={i} className="reveal" style={revealDelay(80 * (i + 1))}>
                {paragraph}
              </p>
            ))}
          </div>

          <dl className="reveal mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-3">
            {personal.facts.map((fact, i) => (
              <div key={fact.label} className={`bg-bg px-5 py-4 ${i === personal.facts.length - 1 ? lastCellSpan(personal.facts.length) : ''}`}>
                <dt className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-subtle">{fact.label}</dt>
                <dd className="mt-1.5 text-[15px] text-fg">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-5">
          <div className="reveal lg:sticky lg:top-28" style={revealDelay(120)}>
            <ApiCard />
          </div>
        </div>
      </div>
    </Section>
  );
}
