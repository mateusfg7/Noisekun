import type { SVGProps } from "react";

export const CoffeeIcon = (props: SVGProps<SVGSVGElement>) => (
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
      strokeWidth={3.7}
    >
      <path d="M13.5 92.714h60M16.5 35.571v19.683c0 15.238 12 27.936 27 27.936s27-12.698 27-27.936V35.57zM79.5 67.317c-5.1 0-9-4.127-9-9.523V48.27c0-5.08 3.9-9.524 9-9.524c4.8 0 9 4.127 9 9.524v9.523c0 5.397-3.9 9.524-9 9.524" />
      <path
        className="playing:animate-icon-fall [--icon-y:-6px]"
        d="M31.5 7c-3.6 5.714-3.6 13.333 0 19.048"
      />
      <path
        className="playing:animate-icon-fall [--icon-delay:120ms] [--icon-y:-6px]"
        d="M43.5 7c-3.6 5.714-3.6 13.333 0 19.048"
      />
      <path
        className="playing:animate-icon-fall [--icon-delay:240ms] [--icon-y:-6px]"
        d="M55.5 7c-3.6 5.714-3.6 13.333 0 19.048"
      />
    </g>
  </svg>
);
