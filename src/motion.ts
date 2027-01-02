// Движение при прокрутке. Каждому элементу пишем в --in, насколько он уже появился: от 0 до 1.
// data-words: слова проявляются из размытия по очереди
// data-fly:   элемент прилетает из глубины и выпрямляется
// data-grow:  блок вырастает от ширины колонки до полной ширины
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const out = (v: number) => 1 - (1 - v) ** 3;

// Где появление начинается и заканчивается, в долях высоты экрана
const range: Record<string, [number, number]> = { words: [0.98, 0.62], fly: [1.02, 0.5], grow: [0.98, 0.32] };

document.querySelectorAll<HTMLElement>('[data-words]').forEach((el) => {
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const texts: Text[] = [];
  while (walk.nextNode()) texts.push(walk.currentNode as Text);
  const words: HTMLElement[] = [];
  texts.forEach((t) => t.replaceWith(...t.data.split(/(\s+)/).filter(Boolean).map((part) => {
    if (/^\s+$/.test(part)) return document.createTextNode(part);
    const w = document.createElement('span');
    w.className = 'w';
    w.textContent = part;
    words.push(w);
    return w;
  })));
  words.forEach((w, i) => w.style.setProperty('--i', String(i / words.length)));
});

const items = Object.keys(range).flatMap((kind) =>
  [...document.querySelectorAll<HTMLElement>(`[data-${kind}]`)].map((el) => ({ el, kind, last: -1 })));

// Место элемента берём у родителя: собственный сдвиг на него не влияет
function update() {
  const h = innerHeight;
  const tops = items.map(({ el }) => el.parentElement!.getBoundingClientRect().top + (el.dataset.fly !== undefined ? 0 : el.offsetTop - el.parentElement!.offsetTop));
  items.forEach((item, i) => {
    const [from, to] = range[item.kind];
    const p = calm.matches ? 1 : clamp((from * h - tops[i]) / ((from - to) * h));
    const v = item.kind === 'words' ? p : out(p);
    if (v === item.last) return;
    item.last = v;
    item.el.style.setProperty('--in', v.toFixed(4));
  });
}

let waiting = false;
const ask = () => { if (!waiting) { waiting = true; requestAnimationFrame(() => { waiting = false; update(); }); } };
addEventListener('scroll', ask, { passive: true });
addEventListener('resize', ask);
calm.addEventListener('change', ask);
document.fonts.ready.then(update);
update();
