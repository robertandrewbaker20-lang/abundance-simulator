export function formatScore(score: number): string {
  if (score > 0) return `+${score}`;
  return String(score);
}

export function formatMoney(value: number): string {
  const sign = value < 0 ? "−" : "";
  const amount = Math.abs(value);
  if (amount >= 1e12) return `${sign}$${(amount / 1e12).toFixed(2)}T`;
  if (amount >= 1e9) return `${sign}$${(amount / 1e9).toFixed(1)}B`;
  return `${sign}$${Math.round(amount).toLocaleString("en-US")}`;
}

export function formatAnnual(value: number): string {
  return `$${Math.round(value).toLocaleString("en-US")}`;
}
