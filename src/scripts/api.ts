// Megabit serveri bilan aloqa va hisob sahifalari uchun kichik yordamchilar.
import site from '../data/site.json';

export const API: string = import.meta.env.DEV ? 'http://localhost:8787' : site.apiUrl;
const TOKEN_KEY = 'megabit:token';

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (t: string | null) => (t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY));

export class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

export async function api<T = unknown>(method: string, path: string, body?: unknown, examToken?: string | null): Promise<T> {
  // Test sahifasi o'z tokeni bilan ishlaydi; uning 401 xatosi sayt hisobidan chiqarmaydi
  const token = examToken ?? getToken();
  let res: Response;
  try {
    res = await fetch(API + path, {
      method,
      headers: { ...(body !== undefined && { 'Content-Type': 'application/json' }), ...(token && { Authorization: `Bearer ${token}` }) },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new HttpError(0, "Serverga ulanib bo'lmadi. Internetni tekshirib, qayta urinib ko'ring.");
  }
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    if (res.status === 401 && !examToken) setToken(null);
    throw new HttpError(res.status, data?.error ?? "Xatolik yuz berdi. Qayta urinib ko'ring.");
  }
  return data as T;
}

export interface Me {
  firstName: string;
  teacher: boolean;
  memberships: { id: number; status: 'pending' | 'approved'; group: string; student: string }[];
  exams: { code: string; title: string }[];
}

type Child = Node | string | false | null | undefined;

/** DOM element yasaydi. Matnlar matn tugun sifatida qo'yiladi: ismlardagi HTML ishga tushmaydi. */
export function el<K extends keyof HTMLElementTagNameMap>(tag: K, props: Record<string, unknown> = {}, ...children: Child[]): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2), v as EventListener);
    else if (v === true) node.setAttribute(k, '');
    else if (v !== false && v !== undefined && v !== null) node.setAttribute(k, String(v));
  }
  node.append(...children.filter((c): c is Node | string => c !== false && c !== null && c !== undefined));
  return node;
}

export const byId = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;

export function say(msg: HTMLElement, text: string, kind: 'ok' | 'bad' = 'ok') {
  msg.textContent = text;
  msg.hidden = !text;
  msg.className = `form-msg ${kind}`;
}

/** Amal bajarilayotganda tugmani bloklaydi, xatoni `msg` ga yozadi. */
export async function run(btn: HTMLButtonElement | null, msg: HTMLElement, fn: () => Promise<unknown>) {
  say(msg, '');
  if (btn) btn.disabled = true;
  try {
    await fn();
  } catch (e) {
    say(msg, e instanceof Error ? e.message : String(e), 'bad');
    msg.scrollIntoView({ block: 'center' });
  } finally {
    if (btn) btn.disabled = false;
  }
}

/** Qaytarib bo'lmaydigan amal uchun: birinchi bosish so'raydi, ikkinchisi bajaradi. */
export function confirmButton(label: string, question: string, action: (btn: HTMLButtonElement) => void): HTMLButtonElement {
  const btn = el('button', { type: 'button', class: 'link-btn danger' }, label);
  let timer: number | undefined;
  const disarm = () => {
    clearTimeout(timer);
    delete btn.dataset.armed;
    btn.textContent = label;
  };
  btn.addEventListener('click', () => {
    if (btn.dataset.armed) {
      disarm();
      action(btn);
    } else {
      btn.dataset.armed = '1';
      btn.textContent = question;
      timer = window.setTimeout(disarm, 4000);
    }
  });
  return btn;
}
