import { useEffect, useState } from "react";

import { padZero } from "~/utils/pad-zero";

type Props = {
  /** A timestamp. */
  endsAt: number;
};

export function RemainingTime({ endsAt }: Props) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  const seconds = Math.max(Math.round((endsAt - now) / 1000), 0);

  return (
    <span className="tabular-nums">
      {padZero(Math.floor(seconds / 60))}:{padZero(seconds % 60)}
    </span>
  );
}
