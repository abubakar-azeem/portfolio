import { ArrowUpRight } from 'lucide-react';
import { projects } from '../../data/projects';
import { personal } from '../../data/personal';
import type { Project } from '../../types/content';
import { ButtonLink } from '../ui/Button';
import { ProjectCover } from '../ui/ProjectCover';
import { sections } from '../../data/sections';
import { Section } from '../ui/Section';
import { SocialIcon } from '../ui/SocialIcon';
import { TagList } from '../ui/Tag';

function ProjectLinks({ project }: { project: Project }) {
  if (!project.repo && !project.demo) return null;
  return (
    <div className="flex flex-wrap gap-3">
      {project.repo && (
        <ButtonLink href={project.repo} icon={<SocialIcon platform="github" className="size-3.5" />}>
          Source code
        </ButtonLink>
      )}
      {project.demo && (
        <ButtonLink href={project.demo} variant="primary" icon={<ArrowUpRight className="size-4" aria-hidden="true" />}>
          Live demo
        </ButtonLink>
      )}
    </div>
  );
}

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);
  const github = personal.socials.find((s) => s.platform === 'github');

  return (
    <Section
      id="projects"
     
      heading={sections.projects}
    >
      <div className="space-y-20 sm:space-y-28">
        {featured.map((project, i) => {
          const flip = i % 2 === 1;
          return (
            <article key={project.name} className="reveal group grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
              <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
                <ProjectCover project={project} index={i} />
              </div>

              <div className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
                <p className="flex flex-wrap items-center gap-3 font-mono text-[11.5px] uppercase tracking-[0.16em] text-subtle">
                  <span className="text-accent">{String(i + 1).padStart(2, '0')}</span>
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.date}</span>
                </p>
                <h3 className="mt-4 font-serif text-[2.5rem] leading-none tracking-[-0.01em] text-fg sm:text-5xl">
                  {project.name}
                </h3>
                <p className="mt-5 text-[15.5px] leading-[1.7] text-muted">{project.description}</p>

                <h4 className="mt-8 font-mono text-[10.5px] uppercase tracking-[0.16em] text-subtle">Key features</h4>
                <ul className="mt-3 space-y-2.5">
                  {project.features.map((f) => (
                    <li key={f} className="flex gap-3 text-[14.5px] leading-relaxed text-fg/85">
                      <span className="mt-[0.7em] h-px w-3 shrink-0 bg-accent/70" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <TagList items={project.stack} label={`${project.name} technology stack`} />
                </div>

                <div className="mt-8 empty:hidden">
                  <ProjectLinks project={project} />
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {others.length > 0 && (
        <div className="mt-24 sm:mt-28">
          <h3 className="reveal font-mono text-[11px] uppercase tracking-[0.18em] text-muted">More projects</h3>
          <ul className="mt-6 border-t border-line">
            {others.map((project) => (
              <li
                key={project.name}
                className="reveal group grid gap-4 border-b border-line py-8 transition-colors duration-500 hover:bg-surface/60 md:grid-cols-12 md:gap-8 md:px-4"
              >
                <p className="font-mono text-[11.5px] text-subtle md:col-span-2 md:pt-1.5">{project.date}</p>
                <div className="md:col-span-6">
                  <h4 className="text-[1.3rem] font-medium tracking-[-0.015em] text-fg">{project.name}</h4>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{project.description}</p>
                  <ul className="mt-3 space-y-1.5">
                    {project.features.map((f) => (
                      <li key={f} className="flex gap-3 text-[13.5px] leading-relaxed text-fg/75">
                        <span className="mt-[0.7em] h-px w-2.5 shrink-0 bg-subtle" aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col gap-5 md:col-span-4 md:items-end">
                  <div className="md:flex md:justify-end">
                    <TagList items={project.stack} label={`${project.name} technology stack`} />
                  </div>
                  <ProjectLinks project={project} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {github && (
        <p className="reveal mt-14 text-[14.5px] text-muted">
          More code on{' '}
          <a
            href={github.href}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline inline-flex items-center gap-1 text-fg"
          >
            {github.label} <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        </p>
      )}
    </Section>
  );
}
