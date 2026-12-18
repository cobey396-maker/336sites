/** Turns Google's phone formats into E.164 (+13365550123). US/Canada only. */
export function toE164(international?: string | null, national?: string | null): string | null {
  const intl = international?.replace(/[^\d+]/g, "");
  if (intl && /^\+\d{8,15}$/.test(intl)) return intl;
  const digits = national?.replace(/\D/g, "") ?? "";
  if (digits.length === 10) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `+${digits}`;
  return null;
}

/** +13365550123 -> (336) 555-0123 */
export function formatUS(e164: string): string {
  const m = e164.match(/^\+1(\d{3})(\d{3})(\d{4})$/);
  return m ? `(${m[1]}) ${m[2]}-${m[3]}` : e164;
}
