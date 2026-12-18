import { Fragment, type ReactNode } from 'react';
import { personal } from '../../data/personal';
import { experience } from '../../data/experience';

/**
 * A small "API response" that describes you, built from the data files.
 * A nod to backend work; nothing here is hardcoded.
 */
export function ApiCard() {
  const current = experience[0];
  const slug = personal.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  const body: [string, string | string[]][] = [
    ['name', personal.name],
    ['role', personal.title],
    ['location', personal.location],
    ...(current ? ([['company', current.company]] as [string, string][]) : []),
    ['stack', personal.highlightStack],
    ['contact', personal.email],
  ];

  return (
    <div className="overflow-hidden rounded-md border border-line bg-surface font-mono text-[12.5px] leading-[1.75] shadow-card">
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
        <p className="truncate">
          <span className="text-accent">GET</span> <span className="text-muted">/v1/engineers/{slug}</span>
        </p>
        <span className="shrink-0 rounded-full border border-line px-2 py-0.5 text-[10.5px] text-muted">
          <span className="mr-1.5 inline-block size-1.5 rounded-full bg-ok align-middle" aria-hidden="true" />
          200 OK
        </span>
      </div>
      <pre className="overflow-x-auto px-4 py-5 text-muted" aria-label="Profile summary formatted as JSON">
        <code>
          {'{\n'}
          {body.map(([key, value], i) => (
            <Fragment key={key}>
              {'  '}
              <span className="text-subtle">"{key}"</span>
              {': '}
              {renderValue(value)}
              {i < body.length - 1 ? ',' : ''}
              {'\n'}
            </Fragment>
          ))}
          {'}'}
        </code>
      </pre>
    </div>
  );
}

function renderValue(value: string | string[]): ReactNode {
  if (typeof value === 'string') return <span className="text-fg">"{value}"</span>;
  return (
    <>
      {'['}
      {value.map((v, i) => (
        <Fragment key={v}>
          {'\n    '}
          <span className="text-signal">"{v}"</span>
          {i < value.length - 1 ? ',' : ''}
        </Fragment>
      ))}
      {'\n  ]'}
    </>
  );
}
