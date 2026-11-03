import type { SVGProps } from 'react';

type P = SVGProps<SVGSVGElement> & { size?: number };

const base = (size: number, rest: SVGProps<SVGSVGElement>) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.25,
  strokeLinecap: 'square' as const,
  strokeLinejoin: 'miter' as const,
  'aria-hidden': true,
  ...rest,
});

export const IconClose = ({ size = 24, ...r }: P) => (
  <svg {...base(size, r)}><path d="M5 5l14 14M19 5 5 19" /></svg>
);
export const IconMenu = ({ size = 24, ...r }: P) => (
  <svg {...base(size, r)}><path d="M3 7h18M3 12h18M9 17h12" /></svg>
);
export const IconPlus = ({ size = 24, ...r }: P) => (
  <svg {...base(size, r)}><path d="M12 5v14M5 12h14" /></svg>
);
export const IconArrow = ({ size = 24, ...r }: P) => (
  <svg {...base(size, r)}><path d="M4 12h15M14 6l6 6-6 6" /></svg>
);
export const IconWhatsapp = ({ size = 24, ...r }: P) => (
  <svg {...base(size, r)}>
    <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20Z" />
    <path d="M9 8.5c0 3.6 2.9 6.5 6.5 6.5l1-1.6-2-1-1 .9a4 4 0 0 1-2.3-2.3l.9-1-1-2-1.6 1Z" />
  </svg>
);
