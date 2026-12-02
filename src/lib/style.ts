import type { CSSProperties } from 'react';

/** Inline style for staggered reveal delays. */
export const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;
