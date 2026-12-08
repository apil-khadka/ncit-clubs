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

// Which icon a link gets.
export function linkKind(url: string, label: string): "facebook" | "instagram" | "linkedin" | "github" | "email" | "website" {
  const text = `${url} ${label}`.toLowerCase();
  if (text.includes("facebook")) return "facebook";
  if (text.includes("instagram")) return "instagram";
  if (text.includes("linkedin.com")) return "linkedin";
  if (text.includes("github.com")) return "github";
  if (url.startsWith("mailto:") || text.includes("email")) return "email";
  return "website";
}
