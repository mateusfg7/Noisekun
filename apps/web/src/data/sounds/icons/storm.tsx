import type { SVGProps } from "react";

import styles from "./icons.module.css";

export const StormIcon = (props: SVGProps<SVGSVGElement>) => (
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
      <path d="M65.646 66.946C77.546 64.466 86.5 53.908 86.5 41.25 86.5 26.754 74.746 15 60.25 15c-12.483 0-22.925 8.72-25.58 20.417h-2.128c-8.809 0-16.042 7.204-16.042 16.041S23.733 67.5 32.542 67.5" />
      <path
        className={styles.bolt}
        pathLength={1}
        d="m42.75 85 11.667-17.5H42.75L54.417 50"
      />
    </g>
  </svg>
);
