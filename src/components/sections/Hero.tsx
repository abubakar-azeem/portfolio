import { ArrowDown, ArrowRight, Download } from 'lucide-react';
import { personal } from '../../data/personal';
import { asset } from '../../lib/asset';
import { richText } from '../../lib/rich-text';
import { revealDelay } from '../../lib/reveal';
import { ButtonLink } from '../ui/Button';
import { Container } from '../ui/Container';
import { SocialIcon } from '../ui/SocialIcon';

export function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="relative pt-28 pb-6 sm:pt-36 lg:pt-40 lg:pb-10">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Text */}
          <div className="lg:col-span-8">
            <p className="reveal flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11.5px] uppercase tracking-[0.18em] text-muted">
              <span>{personal.title}</span>
              <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
              <span>{personal.location}</span>
            </p>

            <h1
              className="reveal mt-6 font-serif text-[clamp(4.25rem,13vw,9.5rem)] leading-[0.86] tracking-[-0.025em] text-fg"
              style={revealDelay(80)}
            >
              {personal.name}
              <span className="text-accent">.</span>
            </h1>

            <p
              className="reveal mt-8 max-w-xl text-[clamp(1.35rem,2.6vw,1.75rem)] leading-[1.25] tracking-[-0.01em] text-fg"
              style={revealDelay(160)}
            >
              {richText(personal.headline, 'font-serif italic text-accent text-[1.12em]')}
            </p>

            <p
              className="reveal mt-5 max-w-lg text-[15.5px] leading-relaxed text-muted"
              style={revealDelay(220)}
            >
              {personal.intro}
            </p>

            <div
              className="reveal mt-10 flex flex-wrap items-center gap-3"
              style={revealDelay(280)}
            >
              <ButtonLink href="#projects" variant="primary" icon={<ArrowRight className="size-4" aria-hidden="true" />}>
                View my projects
              </ButtonLink>
              <ButtonLink
                href={asset(personal.resume)}
                download={personal.resumeFileName}
                icon={<Download className="size-4" aria-hidden="true" />}
              >
                Download resume
              </ButtonLink>
              <ButtonLink href="#contact" variant="ghost">
                Contact me
              </ButtonLink>
            </div>

            <ul
              className="reveal mt-10 flex flex-wrap items-center gap-x-6 gap-y-3"
              style={revealDelay(340)}
            >
              {personal.socials.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-[13.5px] text-muted transition-colors duration-300 hover:text-fg"
                  >
                    <SocialIcon platform={s.platform} />
                    <span className="link-underline">{s.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Profile card */}
          <figure
            className="reveal relative mx-auto w-full max-w-[200px] sm:max-w-[230px] lg:col-span-4 lg:mr-0 lg:justify-self-end"
            style={revealDelay(200)}
          >
            {/* Offset frame behind the card */}
            <span
              className="absolute inset-0 translate-x-2 translate-y-2 rounded-[18px] border border-accent/40"
              aria-hidden="true"
            />
            <div className="relative rounded-[18px] border border-line bg-surface p-2 shadow-card">
              <div className="overflow-hidden rounded-[13px] bg-surface-2">
                <img
                  src={asset(personal.profileImage)}
                  alt={personal.profileImageAlt}
                  width={720}
                  height={900}
                  fetchPriority="high"
                  className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 ease-out-soft hover:scale-[1.03]"
                />
              </div>
              <figcaption className="px-2 pt-3 pb-1.5">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-[14px] font-medium tracking-[-0.01em] text-fg">{personal.name}</p>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-subtle">{personal.location.split(',')[0]}</p>
                </div>
                {personal.status && (
                  <p className="mt-1 flex items-center gap-2 text-[11.5px] leading-snug text-muted">
                    <span className="relative flex size-1.5 shrink-0" aria-hidden="true">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-signal opacity-60" />
                      <span className="relative inline-flex size-1.5 rounded-full bg-signal" />
                    </span>
                    {personal.status}
                  </p>
                )}
              </figcaption>
            </div>
          </figure>
        </div>

        {/* Bottom rule */}
        <div className="reveal mt-20 flex items-center justify-between gap-6 border-t border-line pt-6 font-mono text-[11.5px] text-subtle lg:mt-24">
          <ul className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Core stack">
            {personal.highlightStack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
          <a href="#about" className="hidden shrink-0 items-center gap-2 transition-colors hover:text-fg sm:inline-flex">
            Scroll <ArrowDown className="size-3.5 animate-bounce" aria-hidden="true" />
          </a>
        </div>
      </Container>
    </section>
  );
}
