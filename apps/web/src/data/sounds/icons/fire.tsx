import type { SVGProps } from "react";

import styles from "./icons.module.css";

export const FireIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 102 101"
    {...props}
  >
    <path
      fill="currentColor"
      d="M80.42 87.06 55.92 80l24.5-7.06a1.5 1.5 0 0 0-.83-2.88L50.5 78.44l-29.08-8.38a1.5 1.5 0 0 0-.83 2.88L45.08 80l-24.5 7.06a1.5 1.5 0 0 0 .83 2.88l29.09-8.38 29.08 8.38a1.5 1.5 0 0 0 .83-2.88z"
    />
    {/* Every line starts at the bottom, so the flames can run up along them. */}
    <g
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={3}
    >
      <g className={styles.flame}>
        <path
          className={styles.lick}
          pathLength={1}
          d="M35.12 68.5A25.75 25.75 0 0 1 22.5 46.19C22.5 29.02 35.08 12.33 54.24 5.5"
        />
        <path
          className={styles.lick}
          pathLength={1}
          d="M55.93 37.46C51.63 36.97 48.79 35.24 47.39 32.28C44.05 25.24 50.15 12.56 54.24 5.5"
        />
        <path
          className={styles.lick}
          pathLength={1}
          d="M66.24 68.46C73.15 63.7 77.17 57.5 78.22 50.2C80.24 36.18 70.4 21.87 66.78 16.45"
        />
        <path
          className={styles.lick}
          pathLength={1}
          d="M55.93 37.46A8.05 8.05 0 0 0 62.97 35.28C66.8 31.45 67.09 23.14 66.78 16.45"
        />
      </g>
      <g className={styles.flameCore}>
        <path
          className={styles.lick}
          pathLength={1}
          d="M42.98 64.5C42.7 64.3 32.5 57.9 32.5 45.9C32.5 36.5 35.9 30.3 36.7 29.2"
        />
        <path
          className={styles.lick}
          pathLength={1}
          d="M50.5 50.43C37.5 47.2 35.3 36.5 36.7 29.2"
        />
      </g>
    </g>
    <g fill="currentColor">
      <circle className={styles.ember} opacity={0} cx={27} cy={28} r={2.6} />
      <circle className={styles.ember} opacity={0} cx={72} cy={24} r={2.6} />
      <circle className={styles.ember} opacity={0} cx={55} cy={8} r={2.6} />
    </g>
  </svg>
);
