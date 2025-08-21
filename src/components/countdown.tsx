import { DateTime, Duration } from "luxon";

export function Countdown({ iso }: { iso: string }) {
  const now = DateTime.now();
  const end = DateTime.fromISO(iso).plus({ hours: 24 });

  const duration = Duration.fromObject({
    hours: Math.ceil(end.diff(now, "hours").as("hours")),
  });

  return <time dateTime={iso}>{duration.hours < 0 ? <>Expired</> : <>Expires within {duration.toHuman({})}</>}</time>;
}
