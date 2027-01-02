import type { SVGProps } from "react";

import styles from "./icons.module.css";

export const AirPlaneIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 102 101"
    {...props}
  >
    <g className={styles.planeFlight}>
      <path
        className={styles.planePitch}
        fill="currentColor"
        d="M97.75 33.67A1.5 1.5 0 0 0 96.5 33h-5.78a1.5 1.5 0 0 0-1.08.45L79.38 44h-23L68.5 24.29A1.5 1.5 0 0 0 67.22 22h-13a1.5 1.5 0 0 0-1.06.44L31.6 44h-7.4C12.01 44 3.5 50.8 3.5 60.57A3.43 3.43 0 0 0 6.93 64H29.1l25.56 25.56a1.5 1.5 0 0 0 1.06.44h13A1.5 1.5 0 0 0 70 87.71L55.4 64h21.42a13.13 13.13 0 0 0 12.08-8l9-20.94a1.5 1.5 0 0 0-.15-1.39M54.84 25h9.66L52.84 44h-17zm31.3 29.85A10.13 10.13 0 0 1 76.82 61h-24.1a1.5 1.5 0 0 0-1.28 2.29L66.03 87h-9.69L30.78 61.44a1.5 1.5 0 0 0-1.06-.44H6.93a.44.44 0 0 1-.43-.46C6.5 52.57 13.78 47 24.2 47h55.82a1.5 1.5 0 0 0 1.08-.45L91.35 36h2.88z"
      />
    </g>
  </svg>
);
