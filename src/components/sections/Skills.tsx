import { skillGroups } from '../../data/skills';
import { sections } from '../../data/sections';
import { revealDelay } from '../../lib/reveal';
import { Section } from '../ui/Section';
import { SkillIcon } from '../ui/SkillIcon';

export function Skills() {
  return (
    <Section id="skills" heading={sections.skills}>
      <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
        <ul className="divide-y divide-line">
          {skillGroups.map((group, i) => (
            <li
              key={group.title}
              className="reveal group grid gap-4 px-5 py-5 transition-colors duration-500 hover:bg-surface-2/60 sm:px-7 md:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] md:items-center md:gap-10 md:py-6"
              style={revealDelay(i * 50)}
            >
              <div className="flex items-start gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent-soft text-accent transition-transform duration-500 ease-out-soft group-hover:-rotate-6">
                  <SkillIcon name={group.icon} />
                </span>
                <div className="min-w-0">
                  <h3 className="flex items-baseline gap-2.5 text-[16px] font-medium tracking-[-0.01em] text-fg">
                    {group.title}
                    <span className="font-mono text-[11px] font-normal text-subtle">{String(group.skills.length).padStart(2, '0')}</span>
                  </h3>
                  <p className="mt-0.5 text-[13.5px] leading-relaxed text-muted">{group.description}</p>
                </div>
              </div>

              <ul className="flex flex-wrap gap-1.5 md:justify-end" aria-label={`${group.title} skills`}>
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg border border-line bg-bg px-2.5 py-1 text-[13px] text-fg/85 transition-colors duration-300 hover:border-accent/60 hover:text-accent"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
