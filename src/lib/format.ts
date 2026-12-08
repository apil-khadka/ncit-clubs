// Turns a date into text like "8 December 2026".
// UTC is used so the day never shifts depending on where the site was built.
export function formatDate(date: Date): string {
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
