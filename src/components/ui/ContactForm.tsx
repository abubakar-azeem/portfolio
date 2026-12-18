import { useId, useState, type FormEvent } from 'react';
import { ArrowRight, Loader2 } from 'lucide-react';
import { personal } from '../../data/personal';

type Status = 'idle' | 'sending' | 'sent' | 'error';

/**
 * Sends messages straight to your inbox through the endpoint in personal.ts (`contactFormEndpoint`).
 * Works with FormSubmit (default) and Formspree. If the endpoint is empty, the form falls back to
 * opening the visitor's email app with the message already written.
 */
export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorText, setErrorText] = useState('');
  const id = useId();
  const endpoint = personal.contactFormEndpoint?.trim();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    if (!endpoint) {
      const subject = encodeURIComponent(`Hello from ${name}`);
      const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
      window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
      return;
    }

    // Extra fields understood by FormSubmit (ignored by other services).
    data.set('_subject', `Portfolio message from ${name}`);
    data.set('_template', 'table');
    data.set('_replyto', email);

    setStatus('sending');
    setErrorText('');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });
      const result: { success?: boolean | string; ok?: boolean; message?: string } = await res
        .json()
        .catch(() => ({}));
      const failed = !res.ok || result.success === false || result.success === 'false';
      if (failed) throw new Error(result.message || `Request failed (${res.status})`);
      setStatus('sent');
      form.reset();
    } catch (err) {
      setErrorText(err instanceof Error ? err.message : '');
      setStatus('error');
    }
  }

  const field =
    'peer w-full rounded-md border border-line bg-surface px-4 pt-6 pb-2.5 text-[15px] text-fg placeholder-transparent transition-colors duration-300 outline-none hover:border-line-strong focus:border-accent/70';
  const label =
    'pointer-events-none absolute top-2 left-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-subtle transition-colors peer-focus:text-accent';

  return (
    <form onSubmit={handleSubmit} className="rounded-md border border-line bg-bg p-5 sm:p-8">
      <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-subtle">Or send a message</p>
      {/* Honeypot: hidden from people, bots fill it in and the message is discarded. */}
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="relative">
          <input id={`${id}-name`} name="name" required autoComplete="name" placeholder="Name" className={field} />
          <label htmlFor={`${id}-name`} className={label}>
            Name
          </label>
        </div>
        <div className="relative">
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="Email"
            className={field}
          />
          <label htmlFor={`${id}-email`} className={label}>
            Email
          </label>
        </div>
        <div className="relative sm:col-span-2">
          <textarea
            id={`${id}-message`}
            name="message"
            required
            rows={5}
            placeholder="Message"
            className={`${field} resize-y`}
          />
          <label htmlFor={`${id}-message`} className={label}>
            Message
          </label>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-[13px] text-subtle" aria-live="polite">
          {status === 'sent' && <span className="text-ok">Thanks! Your message was sent. I’ll reply by email.</span>}
          {status === 'error' && (
            <span>
              {errorText ? `${errorText} ` : 'Something went wrong. '}
              You can also email{' '}
              <a className="text-fg underline" href={`mailto:${personal.email}`}>
                {personal.email}
              </a>
              .
            </span>
          )}
          {(status === 'idle' || status === 'sending') && !endpoint && 'Opens your email app.'}
        </p>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="group inline-flex h-11 items-center gap-2 rounded-full bg-fg px-5 text-[14px] font-medium text-bg transition-colors duration-300 hover:bg-accent disabled:opacity-60"
        >
          {status === 'sending' ? 'Sending' : 'Send message'}
          {status === 'sending' ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
          )}
        </button>
      </div>
    </form>
  );
}
