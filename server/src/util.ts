export interface Env {
  DB: D1Database;
  LIMITER?: { limit(o: { key: string }): Promise<{ success: boolean }> };
  ALLOWED_ORIGINS: string;
  BOT_USERNAME: string;
  WEBHOOK_SECRET: string;
  TEACHER_IDS?: string;
  NOTION_TOKEN?: string;
  NOTION_API?: string; // faqat avtomatik testlarda
}

/** Foydalanuvchiga ko'rsatiladigan xato. */
export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

export const now = () => Math.floor(Date.now() / 1000);

export function randomToken(bytes = 32): string {
  const b = crypto.getRandomValues(new Uint8Array(bytes));
  return btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/** Teng taqsimlangan tasodifiy belgilar (modul og'ishisiz). */
export function randomChars(alphabet: string, length: number): string {
  const max = 256 - (256 % alphabet.length);
  let out = '';
  while (out.length < length) {
    for (const x of crypto.getRandomValues(new Uint8Array(length * 2))) {
      if (x < max && out.length < length) out += alphabet[x % alphabet.length];
    }
  }
  return out;
}

// O'xshash belgilar (0/O, 1/I/L) yo'q: kod doskadan ko'chiriladi
export const newCode = (length: number) => randomChars('ABCDEFGHJKMNPQRSTUVWXYZ23456789', length);

export async function sha256(s: string): Promise<string> {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(d)].map((x) => x.toString(16).padStart(2, '0')).join('');
}

/** Xeshlarni solishtirish vaqt bo'yicha ma'lumot bermaydi. */
export async function sameSecret(a: string, b: string): Promise<boolean> {
  return (await sha256(a)) === (await sha256(b));
}

export async function readJson(req: Request): Promise<Record<string, unknown>> {
  const text = await req.text();
  if (text.length > 64 * 1024) throw new ApiError(413, "Ma'lumot juda katta.");
  try {
    const v = JSON.parse(text || '{}');
    if (v && typeof v === 'object' && !Array.isArray(v)) return v;
  } catch { /* quyida xato qaytadi */ }
  throw new ApiError(400, "So'rov noto'g'ri tuzilgan.");
}

export function str(v: unknown, what: string, max = 100): string {
  const s = typeof v === 'string' ? v.replace(/\s+/g, ' ').trim() : '';
  if (!s) throw new ApiError(400, `${what} yozilmagan.`);
  if (s.length > max) throw new ApiError(400, `${what} juda uzun (ko'pi bilan ${max} belgi).`);
  return s;
}

export const normalizeCode = (v: unknown, what: string) => str(v, what, 20).toUpperCase().replace(/[^A-Z0-9]/g, '');

export function int(v: unknown, what: string): number {
  const n = Number(v);
  if (!Number.isSafeInteger(n) || n <= 0) throw new ApiError(400, `${what} noto'g'ri.`);
  return n;
}
