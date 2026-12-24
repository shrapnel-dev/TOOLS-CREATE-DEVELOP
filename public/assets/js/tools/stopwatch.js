import { el } from '../core/ui.js';
import { formatStopwatch } from '../core/time.js';

export function run({ elapsedMs = 0, laps = [] }) {
  const elapsed = Number(elapsedMs);
  if (elapsed < 0 || !Number.isFinite(elapsed)) throw new Error('زمن الساعة غير صالح.');
  const formatted = formatStopwatch(elapsed);
  return { text: `${formatted}\n${laps.map((lap, index) => `الفة ${index + 1}: ${formatStopwatch(lap)}`).join('\n')}`, formatted, elapsedMs: elapsed, laps };
}

export default {
  mount(root, ctx) {
    const display = el('div', { class: 'timer-display', 'aria-live': 'polite', text: '00:00.00' });
    const lapsList = el('ol', { class: 'laps-list' });
    let elapsed = 0; let started = 0; let timer = null; let laps = [];
    const render = () => { display.textContent = formatStopwatch(elapsed); };
    const toggle = el('button', { type: 'button', class: 'btn btn-primary', text: 'ابدأ' });
    toggle.addEventListener('click', () => {
      if (timer) { elapsed += performance.now() - started; clearInterval(timer); timer = null; toggle.textContent = 'استئناف'; }
      else { started = performance.now(); timer = setInterval(() => { elapsed = (timer ? performance.now() - started : 0) + (Number(display.dataset.base) || 0); render(); }, 31); toggle.textContent = 'إيقاف'; }
      display.dataset.base = elapsed; ctx.recordUsage();
    });
    const lap = el('button', { type: 'button', class: 'btn btn-secondary', text: 'فة' });
    lap.addEventListener('click', () => { laps.push(elapsed); lapsList.replaceChildren(...laps.map((value, index) => el('li', { text: `الفة ${index + 1}: ${formatStopwatch(value)}` }))); });
    const reset = el('button', { type: 'button', class: 'btn btn-ghost', text: 'إعادة' });
    reset.addEventListener('click', () => { if (timer) clearInterval(timer); timer = null; elapsed = 0; laps = []; display.dataset.base = 0; toggle.textContent = 'ابدأ'; lapsList.replaceChildren(); render(); });
    root.append(display, el('div', { class: 'tool-actions' }, toggle, lap, reset), lapsList);
  },
};
