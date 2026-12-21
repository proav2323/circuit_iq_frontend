// utils/timeAgo.ts
export function timeAgo(dateInput: string | number | Date): string {
  const date = new Date(dateInput);
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);

  if (seconds < 60) return "just now";

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) {
    return new Intl.RelativeTimeFormat("en", { numeric: "auto" }).format(
      -minutes,
      "minute",
    );
  }

  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return new Intl.RelativeTimeFormat("en", { numeric: "auto" }).format(
      -hours,
      "hour",
    );
  }

  const days = Math.floor(hours / 24);
  return new Intl.RelativeTimeFormat("en", { numeric: "auto" }).format(
    -days,
    "day",
  );
}
