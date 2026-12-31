import type { SVGProps } from "react";

import styles from "./icons.module.css";

export const NightIcon = (props: SVGProps<SVGSVGElement>) => (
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
      strokeWidth={3.5}
    >
      <path
        className={styles.moon}
        d="M54.192 18c-.727 0-1.453.054-2.153.108c7.673 4.065 12.923 12.142 12.923 21.43c0 13.381-10.85 24.231-24.231 24.231c-7.377 0-13.973-3.311-18.442-8.535c2.396 15.508 15.75 27.381 31.903 27.381c17.85 0 32.308-14.457 32.308-32.307S72.042 18 54.192 18"
      />
      <path
        className={styles.star}
        d="M38.038 28.77c-6.946 1.668-9.1 3.822-10.769 10.768c-1.669-6.946-3.823-9.1-10.769-10.769C23.446 27.1 25.6 24.946 27.27 18c1.668 6.946 3.822 9.1 10.768 10.77"
      />
      <path
        className={styles.starSmall}
        d="M38.038 44.923h5.385M40.73 42.23v5.385"
      />
    </g>
  </svg>
);
