import type { SVGProps } from "react";

export const WindIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 102 101"
    {...props}
  >
    <g
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeMiterlimit={10}
      strokeWidth={4}
    >
      <path
        className="playing:animate-icon-gust"
        pathLength={1}
        d="M52.846 26.796C55.485 20.47 61.731 16 69 16c9.665 0 17.5 7.835 17.5 17.5S78.665 51 69 51H16.5"
      />
      <path
        className="playing:animate-icon-gust [--icon-delay:90ms]"
        pathLength={1}
        d="M38.658 29.058a8.05 8.05 0 0 1 7.457-4.981a8.066 8.066 0 0 1 8.077 8.077a8.066 8.066 0 0 1-8.077 8.077H27.27"
      />
      <path
        className="playing:animate-icon-gust [--icon-delay:90ms] [--icon-end:-2]"
        pathLength={1}
        d="M24.577 61.77h8.077"
      />
      <path
        className="playing:animate-icon-gust [--icon-delay:180ms]"
        pathLength={1}
        d="M65.796 76.658c1.616 3.904 5.439 6.65 9.935 6.65c5.95 0 10.769-4.82 10.769-10.77S81.68 61.77 75.73 61.77H43.424"
      />
    </g>
  </svg>
);
