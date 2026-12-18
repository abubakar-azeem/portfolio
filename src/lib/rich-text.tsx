import { Fragment, type ReactNode } from 'react';

/** Renders "*word*" as italic accent type. Used for headlines from the data files. */
export function richText(text: string, emClass = 'font-serif italic text-accent'): ReactNode {
  return text.split(/(\*[^*]+\*)/g).map((part, i) =>
    part.startsWith('*') && part.endsWith('*') ? (
      <em key={i} className={emClass}>
        {part.slice(1, -1)}
      </em>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}
