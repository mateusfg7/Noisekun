import type { SVGProps } from "react";

import styles from "./icons.module.css";

export const TrainIcon = (props: SVGProps<SVGSVGElement>) => (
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
      <g className={styles.train}>
        <g className={styles.trainJoints}>
          <path d="M66.278 75.714H35.722C29 75.714 23.5 70.571 23.5 64.286V21.429C23.5 15.143 29 10 35.722 10h30.556C73 10 78.5 15.143 78.5 21.429v42.857c0 6.285-5.5 11.428-12.222 11.428" />
          <path d="M69.333 12.857v25.715c0 6.285-5.5 11.428-12.222 11.428H44.888c-6.722 0-12.222-5.143-12.222-11.428V12.857M37.25 67.143c2.53 0 4.583-1.919 4.583-4.286s-2.052-4.286-4.583-4.286s-4.584 1.92-4.584 4.286c0 2.367 2.052 4.286 4.584 4.286M64.75 67.143c2.531 0 4.583-1.919 4.583-4.286s-2.052-4.286-4.583-4.286s-4.583 1.92-4.583 4.286c0 2.367 2.052 4.286 4.583 4.286" />
        </g>
      </g>
      <path d="M23.5 90l15.278-14.286M78.5 90L63.222 75.714M29.611 84.286H72.39" />
    </g>
  </svg>
);
