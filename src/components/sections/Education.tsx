import { education } from '../../data/education';
import { sections } from '../../data/sections';
import { Section } from '../ui/Section';

export function Education() {
  return (
    <Section id="education" heading={sections.education}>
      <ol className="border-t border-line">
        {education.map((item) => (
          <li
            key={`${item.institution}-${item.start}`}
            className="reveal grid gap-2 border-b border-line py-8 sm:grid-cols-12 sm:items-baseline sm:gap-8"
          >
            <p className="font-mono text-[12px] text-accent sm:col-span-3">
              {item.start} – {item.end}
            </p>
            <h3 className="font-serif text-[1.9rem] leading-tight text-fg sm:col-span-5">{item.degree}</h3>
            <div className="text-[15px] text-muted sm:col-span-4 sm:text-right">
              <p className="text-fg/85">{item.institution}</p>
              {item.location && <p className="text-[13.5px] text-subtle">{item.location}</p>}
            </div>
            {item.details && item.details.length > 0 && (
              <ul className="space-y-1 text-[14px] text-muted sm:col-span-9 sm:col-start-4">
                {item.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
