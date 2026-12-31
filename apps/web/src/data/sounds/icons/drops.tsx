import type { SVGProps } from "react";

export const DropsIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 102 101"
    {...props}
  >
    <path
      className="playing:animate-icon-fall [--icon-y:10px]"
      fill="currentColor"
      fillRule="evenodd"
      clipRule="evenodd"
      d="M21.5 30c0-6.737 10.042-18 10.042-18S41.5 23.263 41.5 30c0 4.8-3.251 10-9.958 10S21.5 35.2 21.5 30M25.5 30c0-4 6.042-11.6 6.042-11.6S37.5 26 37.5 30c0 4.8-3.251 6-5.958 6S25.5 34.8 25.5 30"
    />
    <path
      className="playing:animate-icon-fall [--icon-delay:120ms] [--icon-y:10px]"
      fill="currentColor"
      fillRule="evenodd"
      clipRule="evenodd"
      d="M61.5 46c0-6.737 10.042-18 10.042-18S81.5 39.263 81.5 46c0 4.8-3.251 10-9.958 10S61.5 51.2 61.5 46M65.5 46c0-4 6.042-11.6 6.042-11.6S77.5 42 77.5 46c0 4.8-3.251 6-5.958 6S65.5 50.8 65.5 46"
    />
    <path
      className="playing:animate-icon-fall [--icon-delay:240ms] [--icon-y:10px]"
      fill="currentColor"
      fillRule="evenodd"
      clipRule="evenodd"
      d="M33.5 78c0-6.737 10.042-18 10.042-18S53.5 71.263 53.5 78c0 4.8-3.251 10-9.958 10S33.5 83.2 33.5 78M37.5 78c0-4 6.042-11.6 6.042-11.6S49.5 74 49.5 78c0 4.8-3.251 6-5.958 6S37.5 82.8 37.5 78"
    />
  </svg>
);
