import type { CSSProperties } from 'react';

/** Staggers a `.reveal` element: style={revealDelay(120)} */
export const revealDelay = (ms: number) => ({ '--reveal-delay': `${ms}ms` }) as CSSProperties;
