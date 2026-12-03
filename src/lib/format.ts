/**
 * Deterministic Indian-rupee formatter (identical on server and client,
 * so no hydration mismatches from differing ICU data).
 * 999 -> "₹999", 1399 -> "₹1,399", 125000 -> "₹1,25,000"
 */
export function formatINR(value: number): string {
  const digits = Math.round(value).toString();
  if (digits.length <= 3) return `₹${digits}`;
  const last3 = digits.slice(-3);
  const rest = digits.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return `₹${rest},${last3}`;
}

/** Plain-text word count, used to keep the quotable answer within 40–60 words. */
export function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}
