import { el, input } from '../core/ui.js';
import { formatDuration } from '../core/time.js';

export function run({ phase = 'work', workMinutes = 25, breakMinutes = 5, elapsedSeconds = 0, cycles = 0 }) {
  const work = Number(workMinutes); const rest = Number(breakMinutes); const elapsed = Number(elapsedSeconds);
  if (work <= 0 || rest <= 0 || elapsed < 0) throw new Error('مدد بومودورو غير صالحة.');
  const duration = (phase === 'work' ? work : rest) * 60;
  const remaining = Math.max(0, duration - elapsed);
  return { text: `${phase === 'work' ? 'عمل' : 'راحة'}: ${formatDuration(remaining)}`, remaining, formatted: formatDuration(remaining), nextPhase: phase === 'work' ? 'break' : 'work', cycles: Number(cycles) };
}

export default {
  mount(root, ctx) {
    const work = input({ id: 'pomodoro-work', label: 'دقائق العمل', type: 'number', value: 25 }).querySelector('input');
    const rest = input({ id: 'pomodoro-break', label: 'دقائق الراحة', type: 'number', value: 5 }).querySelector('input');
    const display = el('div', { class: 'timer-display', 'aria-live': 'polite', text: '25:00' });
    const status = el('p', { class: 'page-sub', text: 'جاهز للتركيز' });
    let phase = 'work'; let elapsed = 0; let timer = null;
    const tick = () => {
      elapsed += 1;
      const result = run({ phase, workMinutes: work.value, breakMinutes: rest.value, elapsedSeconds: elapsed });
      display.textContent = result.formatted;
      if (result.remaining === 0) {
        clearInterval(timer); timer = null; phase = result.nextPhase; elapsed = 0;
        status.textContent = phase === 'break' ? 'انتهى العمل، خذ استراحة' : 'انتهت الراحة، عد للتركيز';
        display.textContent = formatDuration((phase === 'work' ? work.value : rest.value) * 60);
      }
    };
    const toggle = el('button', { type: 'button', class: 'btn btn-primary', text: 'ابدأ' });
    toggle.addEventListener('click', () => {
      if (timer) { clearInterval(timer); timer = null; toggle.textContent = 'استئناف'; status.textContent = 'متوقف مؤقتاً'; }
      else { timer = setInterval(tick, 1000); toggle.textContent = 'إيقاف مؤقت'; status.textContent = phase === 'work' ? 'جلسة تركيز' : 'استراحة'; ctx.recordUsage(); }
    });
    const reset = el('button', { type: 'button', class: 'btn btn-ghost', text: 'إعادة' });
    reset.addEventListener('click', () => { if (timer) clearInterval(timer); timer = null; elapsed = 0; phase = 'work'; toggle.textContent = 'ابدأ'; display.textContent = formatDuration(work.value * 60); status.textContent = 'جاهز للتركيز'; });
    root.append(work.parentElement, rest.parentElement, display, status, el('div', { class: 'tool-actions' }, toggle, reset));
  },
};
