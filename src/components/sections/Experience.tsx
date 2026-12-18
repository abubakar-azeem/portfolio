import { experience } from '../../data/experience';
import { sections } from '../../data/sections';
import { Section } from '../ui/Section';
import { TagList } from '../ui/Tag';

export function Experience() {
  return (
    <Section
      id="experience"
     
      heading={sections.experience}
    >
      <ol className="space-y-20 sm:space-y-24">
        {experience.map((job) => (
          <li key={`${job.company}-${job.start}`} className="grid gap-8 lg:grid-cols-12 lg:gap-16">
            {/* Company */}
            <div className="reveal lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <p className="font-mono text-[11.5px] uppercase tracking-[0.16em] text-accent">
                  {job.start} – {job.end}
                </p>
                <h3 className="mt-3 font-serif text-[2.1rem] leading-[1.05] text-fg">{job.company}</h3>
                <p className="mt-2 text-[15px] text-fg/85">{job.position}</p>
                {(job.type || job.location) && (
                  <p className="mt-1 text-[13.5px] text-subtle">{[job.type, job.location].filter(Boolean).join(' · ')}</p>
                )}
                {job.products.length > 1 && (
                  <p className="mt-5 font-mono text-[11.5px] text-subtle">{job.products.length} products</p>
                )}
              </div>
            </div>

            {/* Products / projects at this company */}
            <div className="relative lg:col-span-8">
              <span className="absolute top-2 bottom-2 left-[3px] w-px bg-line" aria-hidden="true" />
              <ul className="space-y-12">
                {job.products.map((product) => (
                  <li key={product.name} className="reveal relative pl-8 sm:pl-10">
                    <span
                      className="absolute top-[0.6rem] left-0 size-[7px] rounded-full border border-accent bg-bg"
                      aria-hidden="true"
                    />
                    <h4 className="text-[1.35rem] font-medium tracking-[-0.015em] text-fg">{product.name}</h4>
                    <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">{product.summary}</p>
                    <ul className="mt-5 space-y-2.5">
                      {product.responsibilities.map((r) => (
                        <li key={r} className="flex gap-3 text-[14.5px] leading-relaxed text-fg/80">
                          <span className="mt-[0.7em] h-px w-3 shrink-0 bg-subtle" aria-hidden="true" />
                          {r}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5">
                      <TagList items={product.technologies} label={`Technologies used on ${product.name}`} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
