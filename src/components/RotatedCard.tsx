import type { CSSProperties, ReactNode } from 'react';
import { cn } from '../lib/utils';

const rotations = ['-3deg', '-1.5deg', '0deg', '1.75deg', '3deg'] as const;

export function RotatedCard({
  children,
  index = 2,
  className,
}: {
  children: ReactNode;
  index?: number;
  className?: string;
}) {
  const rotation = rotations[index % rotations.length];

  const style = {
    '--card-rotate': rotation,
  } as CSSProperties;

  return (
    <div style={style} className={cn('rotate-card', className)}>
      {children}
    </div>
  );
}
