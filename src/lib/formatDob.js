export function formatDob(dob) {
  if (!dob) return null;

  if (typeof dob === "string") return dob;

  if (typeof dob === "object") {
    const { month, day, year } = dob;
    if (!month || !day || !year) return null;
    return `${month}/${day}/${year}`;
  }

  return null;
}