/** RSS pubDate uses an RFC 822 / RFC 1123 timestamp. */
export function rfc822(date) {
  const value = new Date(`${date}T00:00:00.000Z`);
  if (Number.isNaN(value.getTime())) return "";
  return value.toUTCString();
}
