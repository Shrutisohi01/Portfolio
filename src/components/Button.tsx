import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../lib/utils';

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-strong/70 focus-visible:ring-offset-2 focus-visible:ring-offset-paper';

type CommonProps = {
  className?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  children?: ReactNode;
};

type AnchorButtonProps = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type NativeButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: never };

export function Button(props: AnchorButtonProps | NativeButtonProps) {
  const { className, variant = 'primary', children, ...rest } = props;
  const classes = cn(
    base,
    variant === 'primary' && 'bg-pink text-paper shadow-glow hover:bg-pink-strong',
    variant === 'secondary' && 'border border-border bg-card text-ink hover:border-border-strong hover:bg-paper-alt',
    variant === 'ghost' && 'text-ink-soft hover:bg-paper-alt hover:text-ink',
    className,
  );

  if ('href' in props) {
    return (
      <a className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
