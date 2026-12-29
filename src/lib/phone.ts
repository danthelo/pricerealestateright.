/** US phone helpers, shared by the forms (as you type) and the server (validation). */

/** Just the 10 digits of a US number. A leading country code 1 is dropped. */
export function phoneDigits(v: string | null | undefined) {
  let d = (v || "").replace(/\D/g, "");
  if (d.length === 11 && d.startsWith("1")) d = d.slice(1);
  return d;
}

/** Valid = exactly 10 digits, and the area code and exchange don't start with 0 or 1. */
export function isValidUSPhone(v: string | null | undefined) {
  return /^[2-9]\d{2}[2-9]\d{6}$/.test(phoneDigits(v));
}

/** Formats up to 10 digits as (555) 555-5555 while typing. Extra digits are cut off. */
export function formatPhone(v: string | null | undefined) {
  const d = phoneDigits(v).slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

/** The longest a formatted number can be: "(555) 555-5555". */
export const PHONE_MAX_LENGTH = 14;
