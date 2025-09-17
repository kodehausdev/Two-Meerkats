import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M8 17c-1.5 0-3-1.5-3-3.5s1.5-3.5 3-3.5h1" />
      <path d="M16 17c1.5 0 3-1.5 3-3.5S17.5 10 16 10h-1" />
      <path d="M9 13.5V8a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v5.5" />
      <path d="M12 6c0-1.5-1-3-2.5-3S7 4.5 7 6" />
      <path d="M12 6c0-1.5 1-3 2.5-3s2.5 1.5 2.5 3" />
    </svg>
  );
}
