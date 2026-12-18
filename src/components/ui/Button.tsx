import type { AnchorHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';

const styles: Record<Variant, string> = {
  primary: 'bg-fg text-bg hover:bg-accent',
  secondary: 'border border-line-strong text-fg hover:border-fg/60 hover:bg-fg/[0.04]',
  ghost: 'text-muted hover:text-fg',
};

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  icon?: ReactNode;
  children: ReactNode;
}

/** A link styled as a button. External links open in a new tab automatically. */
export function ButtonLink({ variant = 'secondary', icon, children, className = '', href = '', ...rest }: ButtonLinkProps) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
      className={`group inline-flex h-11 items-center gap-2 rounded-full px-5 text-[14px] font-medium transition-all duration-300 ease-out-soft ${styles[variant]} ${className}`}
    >
      {children}
      {icon && <span className="transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5">{icon}</span>}
    </a>
  );
}
