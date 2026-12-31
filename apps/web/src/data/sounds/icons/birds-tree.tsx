import type { SVGProps } from "react";

import styles from "./icons.module.css";

export const BirdsTreeIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 102 101"
    {...props}
  >
    <path
      className={styles.trees}
      fill="currentColor"
      d="M69.5 36.5a19.4 19.4 0 0 0-13.75 5.71c-.38-.56-.79-1.08-1.21-1.62a5.5 5.5 0 0 1-.58-5.93 20.33 20.33 0 0 0 1.6-15.13A18.69 18.69 0 0 0 38.56 6a18.35 18.35 0 0 0-13.68 5.11 19.35 19.35 0 0 0-5.95 14 20.16 20.16 0 0 0 2.35 9.44 5.5 5.5 0 0 1-.6 5.95A22 22 0 0 0 16 54.15c0 11.24 8 20.79 18.22 21.75.37 0 .81.06 1.28.07V93.5a1.5 1.5 0 1 0 3 0V76c1 0 1.89-.06 2.56-.11a18.92 18.92 0 0 0 13.17-7.41 17.64 17.64 0 0 0 12.27 6.93c.54 0 1.25.08 2 .09v18a1.5 1.5 0 1 0 3 0v-18l1.14-.07C81.81 74.64 89 66.16 89 56.11A19.56 19.56 0 0 0 69.5 36.5M40.8 72.88c-.59 0-1.42.08-2.3.1V25.5a1.5 1.5 0 0 0-3 0v33.38l-7.94-7.94a1.5 1.5 0 0 0-2.12 2.12l10 10h.06V73l-1-.06C25.81 72.12 19 63.88 19 54.18a19 19 0 0 1 4-11.82 8.5 8.5 0 0 0 .88-9.2 17.16 17.16 0 0 1-2-8 16.34 16.34 0 0 1 5-11.79A15.37 15.37 0 0 1 38.41 9a15.69 15.69 0 0 1 14.28 11.36 17.3 17.3 0 0 1-1.37 12.88 8.51 8.51 0 0 0 .86 9.19 23 23 0 0 1 1.55 2.18A19.5 19.5 0 0 0 50 56.07a20.3 20.3 0 0 0 2.5 9.73 16.13 16.13 0 0 1-11.7 7.08m31.58-.49-.89.05v-5.83l.12-.11 8-9a1.501 1.501 0 1 0-2.24-2l-5.87 6.62V49.5a1.5 1.5 0 0 0-3 0v23c-.67 0-1.3 0-1.75-.07C59.04 71.72 53 64.54 53 56.08a16.5 16.5 0 1 1 33 0c0 8.49-5.98 15.66-13.61 16.32z"
    />
    <g className={styles.bird} opacity={0}>
      <path
        className={styles.birdWings}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={3}
        d="M-8 -3Q-4 -6 0 0Q4 -6 8 -3"
      />
    </g>
    <g className={styles.bird} opacity={0}>
      <path
        className={styles.birdWings}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={3}
        d="M-8 -3Q-4 -6 0 0Q4 -6 8 -3"
      />
    </g>
  </svg>
);
