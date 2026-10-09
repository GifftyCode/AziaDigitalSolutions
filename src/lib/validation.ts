/** Small, dependency-free validators shared by the browser forms and the API routes. */

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PHONE_RE = /^[+()\d][\d\s().-]{6,19}$/;

export const clean = (v: unknown, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export const MAX_FILES = 3;
export const MAX_FILE_BYTES = 5 * 1024 * 1024;
export const ALLOWED_FILE_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "image/png",
  "image/jpeg",
];

export type FieldErrors = Record<string, string>;

export function validateContact(v: { name: string; email: string; phone?: string }): FieldErrors {
  const e: FieldErrors = {};
  if (v.name.length < 2) e.name = "Please enter your full name.";
  if (!EMAIL_RE.test(v.email)) e.email = "Please enter a valid email address.";
  if (v.phone && !PHONE_RE.test(v.phone)) e.phone = "Please enter a valid phone number.";
  return e;
}

export function referenceId(prefix: string) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 6; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return `${prefix}-${out}`;
}
