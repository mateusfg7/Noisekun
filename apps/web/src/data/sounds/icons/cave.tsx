import type { SVGProps } from "react";

export const CaveIcon = (props: SVGProps<SVGSVGElement>) => (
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
      strokeWidth={3.5}
    >
      <path
        className="playing:animate-icon-drift [--icon-y:-5px]"
        d="M10.042 77.26c.47-1.63 1.88-3.667 5.637-4.965s7.045 2.113 7.045 2.113s2.349 1.63 2.818 4.074c.47 2.444 0 2.852-1.409 4.481S17.557 85 15.68 85c-1.88 0-4.697-.815-5.637-2.444s-.47-3.667 0-5.296"
      />
      <path
        className="playing:animate-icon-drift [--icon-delay:60ms] [--icon-y:-5px]"
        d="M27.15 79s1.43-3 3.816-3.5c2.385-.5 5.247 2 5.247 2s2.862 3 2.385 4.5s-1.431 2.5-3.34 3c-1.907.5-7.632 1.5-9.063-.5c-1.43-2 .954-5.5.954-5.5"
      />
      <path
        className="playing:animate-icon-drift [--icon-delay:120ms] [--icon-y:-5px]"
        d="M64.833 81.5c1.431-2.5 1.908-5 5.248-5.5c3.339-.5 4.293 3.5 4.293 3.5s.954 2 .477 5s-3.34 3.5-4.77 3.5c-1.432 0-5.248 0-6.202-1.5s-.477-2.5.954-5"
      />
      <path
        className="playing:animate-icon-drift [--icon-delay:180ms] [--icon-y:-5px]"
        d="M74.476 76.338c.416-2.987 2.917-6.472 5.834-7.966s5.833 1.991 5.833 1.991s2.5 2.49 3.75 4.481c1.25 1.992 2.084 3.485 2.5 5.476c.418 1.992-.416 4.481-2.083 5.477c-1.666.996-4.167-1.992-6.25-1.992s-4.167 1.494-6.667.498c-2.5-.995-3.334-4.978-2.917-7.965"
      />
      <path d="M62 60l-.5-3.5S57.5 46 52 46s-9.5 2.5-13 9s-4.5 19.5-4.5 19.5h30L63 66M24.5 32.5c.5-2.5 4-4.5 4-4.5s4-1.5 8.5-6s6.5-10 13-10s17 6.5 20.5 12.5s4.5 10 4.5 10" />
      <path d="M77 39.5s.5 2 2 4.5 7.5 8.5 11 16 2.5 25 2.5 25M23 37s-1.5 6.5-3.5 10.5-5 9-6 13-2 14.5-2 14.5" />
    </g>
  </svg>
);
