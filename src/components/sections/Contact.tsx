import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { personal } from '../../data/personal';
import { sections } from '../../data/sections';
import { ContactForm } from '../ui/ContactForm';
import { Section } from '../ui/Section';
import { SocialIcon } from '../ui/SocialIcon';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${personal.email}`;
    }
  };

  const links = [
    { platform: 'email' as const, label: 'Email', href: `mailto:${personal.email}`, handle: personal.email },
    ...personal.socials,
  ];

  return (
    <Section id="contact" heading={sections.contact}>
      <div className="grid gap-16 lg:grid-cols-12 lg:gap-16">
        <div className="reveal lg:col-span-6">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-subtle">Write to me</p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${personal.email}`}
              className="link-underline break-all font-serif text-[clamp(1.7rem,3.6vw,2.6rem)] leading-tight text-fg"
            >
              {personal.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex size-9 items-center justify-center rounded-full border border-line-strong text-muted transition-colors duration-300 hover:border-accent hover:text-accent"
              aria-label={copied ? 'Email copied' : 'Copy email address'}
            >
              {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
            </button>
            <span className="sr-only" aria-live="polite">
              {copied ? 'Email address copied to clipboard' : ''}
            </span>
          </div>

          <ul className="mt-12 border-t border-line">
            {links.map((link) => (
              <li key={link.href} className="border-b border-line">
                <a
                  href={link.href}
                  {...(link.platform === 'email' ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                  className="group flex items-center justify-between gap-4 py-5 transition-colors duration-300"
                >
                  <span className="flex items-center gap-4">
                    <span className="text-muted transition-colors duration-300 group-hover:text-accent">
                      <SocialIcon platform={link.platform} className="size-[18px]" />
                    </span>
                    <span className="text-[15.5px] text-fg">{link.label}</span>
                  </span>
                  <span className="flex min-w-0 items-center gap-3 text-muted">
                    {link.handle && <span className="hidden truncate font-mono text-[12px] sm:inline">{link.handle}</span>}
                    <ArrowUpRight
                      className="size-4 shrink-0 transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-8 text-[14px] text-subtle">
            {personal.location}
            {personal.phone ? (
              <>
                {' · '}
                <a href={`tel:${personal.phone.replace(/\s/g, '')}`} className="link-underline text-muted">
                  {personal.phone}
                </a>
              </>
            ) : null}
          </p>
        </div>

        <div className="reveal lg:col-span-6">
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
