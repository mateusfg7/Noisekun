import type { SVGProps } from "react";

import styles from "./icons.module.css";

export const StreamWaterIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 102 101"
    {...props}
  >
    {/* Each line runs past the tile; the dash shows only the part at rest. */}
    <g stroke="currentColor" strokeLinecap="round" strokeWidth={5.24}>
      <path
        className={styles.stream}
        strokeDasharray="106.3 48"
        strokeDashoffset={-42.1}
        d="M-28.15 27.94c8.45 0 7.35 9.27 15.8 9.27s7.35 -9.27 15.8 -9.27s7.35 9.27 15.8 9.27s7.35 -9.27 15.8 -9.27s7.35 9.27 15.8 9.27s7.35 -9.27 15.8 -9.27s7.35 9.27 15.8 9.27s7.35 -9.27 15.8 -9.27s7.35 9.27 15.8 9.27s7.35 -9.27 15.8 -9.27"
      />
      <path
        className={styles.stream}
        strokeDasharray="106.3 48"
        strokeDashoffset={-42.1}
        d="M-28.15 63.94c8.45 0 7.35 9.27 15.8 9.27s7.35 -9.27 15.8 -9.27s7.35 9.27 15.8 9.27s7.35 -9.27 15.8 -9.27s7.35 9.27 15.8 9.27s7.35 -9.27 15.8 -9.27s7.35 9.27 15.8 9.27s7.35 -9.27 15.8 -9.27s7.35 9.27 15.8 9.27s7.35 -9.27 15.8 -9.27"
      />
    </g>
  </svg>
);
