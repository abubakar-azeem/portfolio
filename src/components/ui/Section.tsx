import type { ReactNode } from 'react';
import { Container } from './Container';
import { richText } from '../../lib/rich-text';
import { navigation } from '../../data/navigation';

interface SectionProps {
  id: string;
  /** Heading text from src/data/sections.ts. */
  heading: { eyebrow: string; title: string; aside?: string };
  children: ReactNode;
}

/** Standard section shell: numbered header with a hairline rule, then content. */
export function Section({ id, heading, children }: SectionProps) {
  // Numbering follows the order in src/data/navigation.ts, so it always matches the menu.
  const position = navigation.findIndex((n) => n.id === id);
  const index = position >= 0 ? String(position + 1).padStart(2, '0') : '';
  const { eyebrow, title, aside } = heading;
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-20 sm:py-28">
      <Container>
        <header className="reveal mb-14 sm:mb-20">
          <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            <span className="text-accent">{index}</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>
          <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2
              id={`${id}-title`}
              className="max-w-3xl font-serif text-[2.6rem] leading-[1.02] tracking-[-0.01em] text-fg sm:text-6xl"
            >
              {richText(title, 'italic text-accent')}
            </h2>
            {aside && <div className="max-w-sm text-[15px] leading-relaxed text-muted lg:pb-2">{aside}</div>}
          </div>
        </header>
        {children}
      </Container>
    </section>
  );
}
