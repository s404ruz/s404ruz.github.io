// O'z-o'zini tekshirish testi. Mavzu test sahifasi va kursning aralash test sahifasi
// shu bitta funksiyadan foydalanadi.
import type { Question } from '../lib/tests';

export type QuizResult = { correct: number; total: number; best: number; at: number };
type Options = {
  storageKey?: string;
  // actions — natija panelidagi tugmalar qatori, sahifa unga o'z tugmasini qo'shishi mumkin
  onFinish?: (correct: number, total: number, actions: HTMLElement) => void;
};

const LETTERS = 'ABCD';

export function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}

// `kod` ko'rinishidagi bo'laklarni <code> qilib chiqaradi, qolgani oddiy matn.
export function inline(text: string) {
  const frag = document.createDocumentFragment();
  text.split(/`([^`]+)`/).forEach((part, i) => {
    if (!part) return;
    frag.append(i % 2 ? el('code', undefined, part) : document.createTextNode(part));
  });
  return frag;
}

export function readResult(key: string): QuizResult | null {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null');
  } catch {
    return null;
  }
}

function saveResult(key: string, correct: number, total: number) {
  const prev = readResult(key);
  const best = Math.max(correct, prev && prev.total === total ? prev.best : 0);
  try {
    localStorage.setItem(key, JSON.stringify({ correct, total, best, at: Date.now() } satisfies QuizResult));
  } catch {
    /* xotira yopiq bo'lsa natija saqlanmaydi */
  }
}

function verdict(ratio: number) {
  if (ratio >= 0.9) return "A'lo! Mavzuni yaxshi o'zlashtirgansiz.";
  if (ratio >= 0.6) return "Yaxshi. Xato qilgan savollaringizga tegishli qismlarni qayta ko'rib chiqing.";
  return 'Mavzuni yana bir bor o‘qib chiqib, qayta urinib ko‘ring.';
}

// Talaba barcha savollarga javob belgilaydi, oxirida bitta "Natijani ko'rish" tugmasi bilan tekshiriladi.
export function mountQuiz(root: HTMLElement, questions: Question[], opts: Options = {}) {
  root.replaceChildren();
  root.classList.add('quiz');
  const total = questions.length;

  const list = el('ol', 'quiz-list');
  const summary = el('div', 'quiz-summary');
  summary.hidden = true;
  summary.tabIndex = -1;

  const items = questions.map((q, qi) => {
    const multi = q.answer.length > 1;
    const item = el('li', 'q');

    const head = el('div', 'q-head');
    head.append(el('span', 'q-num', `${qi + 1}-savol`), el('span', 'badge', multi ? 'Bir nechta javob' : 'Bitta javob'));
    const text = el('p', 'q-text');
    text.append(inline(q.question));
    item.append(head, text);

    if (q.codeHtml) {
      const code = el('div', 'q-code');
      code.innerHTML = q.codeHtml; // Shiki sayt yig'ilayotganda yaratgan, matn ichidagi belgilar ekranlangan
      code.querySelector('pre')?.setAttribute('data-language', q.codeLang ?? '');
      item.append(code);
    }

    const set = el('fieldset', 'q-opts');
    set.append(el('legend', 'sr-only', `${qi + 1}-savol variantlari`));
    const name = `q-${q.id}-${Math.random().toString(36).slice(2, 8)}`;
    shuffle(q.options).forEach((o, oi) => {
      const label = el('label', 'opt');
      const input = el('input');
      input.type = multi ? 'checkbox' : 'radio';
      input.name = name;
      input.value = o.key;
      const body = el('span', 'opt-text');
      body.append(inline(o.text));
      label.append(input, el('span', 'opt-letter', LETTERS[oi]), body);
      set.append(label);
    });
    item.append(set);
    if (multi) item.append(el('p', 'q-hint', 'Barcha to‘g‘ri variantlarni belgilang'));

    const feedback = el('div', 'q-fb');
    feedback.hidden = true;
    item.append(feedback);
    list.append(item);
    return { q, multi, item, set, feedback };
  });

  // Pastki panel: nechta savolga javob berilgani va "Natijani ko'rish" tugmasi
  const bar = el('div', 'quiz-bar');
  const progress = el('span', 'quiz-progress');
  progress.setAttribute('aria-live', 'polite');
  const submit = el('button', 'btn btn-primary', 'Natijani ko‘rish');
  submit.type = 'button';
  bar.append(progress, submit);

  const isAnswered = (set: HTMLFieldSetElement) => !!set.querySelector('input:checked');
  const refresh = () => {
    const done = items.filter((x) => isAnswered(x.set)).length;
    const left = total - done;
    submit.disabled = left > 0;
    progress.textContent = left > 0
      ? `Javob berildi: ${done} / ${total}. Natijani ko‘rish uchun yana ${left} ta savolga javob bering.`
      : `Barcha ${total} ta savolga javob berildi.`;
    items.forEach((x) => x.item.classList.toggle('q-answered', isAnswered(x.set)));
  };
  list.addEventListener('change', refresh);
  refresh();

  submit.addEventListener('click', () => {
    if (items.some((x) => !isAnswered(x.set))) return;
    let correct = 0;
    for (const { q, multi, item, set, feedback } of items) {
      const chosen = [...set.querySelectorAll<HTMLInputElement>('input:checked')].map((i) => i.value);
      const ok = chosen.length === q.answer.length && chosen.every((k) => q.answer.includes(k));
      if (ok) correct++;
      set.disabled = true;
      item.querySelector('.q-hint')?.remove();
      set.querySelectorAll<HTMLLabelElement>('.opt').forEach((label) => {
        const input = label.querySelector('input')!;
        const right = q.answer.includes(input.value);
        if (right) label.classList.add(input.checked ? 'is-correct' : 'is-missed');
        else if (input.checked) label.classList.add('is-wrong');
      });
      item.classList.add(ok ? 'q-ok' : 'q-bad');
      feedback.className = `q-fb ${ok ? 'ok' : 'bad'}`;
      feedback.append(el('strong', undefined, ok ? 'To‘g‘ri!' : 'Noto‘g‘ri.'));
      if (!ok) feedback.append(document.createTextNode(multi
        ? ' To‘g‘ri javoblar yashil rangda belgilangan.'
        : ' To‘g‘ri javob yashil rangda belgilangan.'));
      if (q.explanation) {
        const p = el('p');
        p.append(inline(q.explanation));
        feedback.append(p);
      }
      feedback.hidden = false;
    }
    bar.remove();
    showSummary(correct);
  });

  function showSummary(correct: number) {
    if (opts.storageKey) saveResult(opts.storageKey, correct, total);
    const score = el('div', 'quiz-score');
    score.append(el('span', 'quiz-score-label', 'Natija'), el('strong', undefined, `${correct} / ${total}`));
    const actions = el('div', 'quiz-actions');
    const again = el('button', 'btn btn-secondary', 'Qayta yechish');
    again.type = 'button';
    again.addEventListener('click', () => {
      mountQuiz(root, questions, opts);
      root.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    actions.append(again);
    const note = el('p', undefined, `${verdict(correct / total)} Har bir savol ostida izoh berilgan.`);
    summary.append(score, note, actions);
    summary.hidden = false;
    opts.onFinish?.(correct, total, actions);
    summary.scrollIntoView({ behavior: 'smooth', block: 'center' });
    summary.focus({ preventScroll: true });
  }

  // Natija tepada chiqadi, savollar va izohlar uning ostida qoladi
  root.append(summary, list, bar);
}

