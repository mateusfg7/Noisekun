import styles from "./icons.module.css";

type Props = {
  /** Deeper noise moves slower. */
  pace: "slow" | "medium" | "fast";
};

/** The sound wave the brown, white and pink noise icons share. */
export const NoiseBars = ({ pace }: Props) => (
  <g
    className={styles[pace]}
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeMiterlimit={10}
    strokeWidth={4.5}
  >
    <path className={styles.bar} d="M16.5 43.333v13.334" />
    <path className={styles.bar} d="M28.167 36.667v26.666" />
    <path className={styles.bar} d="M39.833 20v60" />
    <path className={styles.bar} d="M51.5 43.333v13.334" />
    <path className={styles.bar} d="M63.167 30v40" />
    <path className={styles.bar} d="M74.833 20v60" />
    <path className={styles.bar} d="M86.5 43.333v13.334" />
  </g>
);
