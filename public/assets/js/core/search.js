import { loadRegistry, searchTools, toolUrl } from './registry.js';

function closeAll(except) {
  document.querySelectorAll('.search-results').forEach((box) => {
    if (box !== except) box.hidden = true;
  });
}

async function setupSearchForm(form) {
  const input = form.querySelector('input[type="search"]');
  const box = form.querySelector('.search-results');
  if (!input || !box) return;
  let tools = null;

  async function ensureTools() {
    if (!tools) {
      const registry = await loadRegistry();
      tools = registry.tools;
    }
    return tools;
  }

  function render(query) {
    ensureTools()
      .then((all) => {
        const results = searchTools(all, query).slice(0, 8);
        box.textContent = '';
        if (results.length === 0) {
          const empty = document.createElement('a');
          empty.className = 'search-empty';
          empty.href = '/search?q=' + encodeURIComponent(query);
          empty.textContent = 'لا نتائج — عرض صفحة البحث كاملة';
          box.appendChild(empty);
        } else {
          for (const tool of results) {
            const link = document.createElement('a');
            link.className = 'search-result';
            link.href = toolUrl(tool);
            const name = document.createElement('span');
            name.className = 'search-result-name';
            name.textContent = tool.name_ar;
            link.appendChild(name);
            if (tool.status !== 'done') {
              const status = document.createElement('span');
              status.className = 'badge badge-status';
              status.textContent = tool.status === 'in-progress' ? 'قيد العمل' : 'لم يبدأ';
              link.appendChild(status);
            }
            box.appendChild(link);
          }
        }
        box.hidden = false;
      })
      .catch(() => {
        box.hidden = true;
      });
  }

  input.addEventListener('input', () => {
    const q = input.value.trim();
    if (q.length < 2) {
      box.hidden = true;
      return;
    }
    render(q);
  });

  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      const first = box.querySelector('a.search-result');
      if (first && !box.hidden) {
        event.preventDefault();
        window.location.href = first.href;
      }
    } else if (event.key === 'Escape') {
      box.hidden = true;
      input.blur();
    }
  });

  input.addEventListener('focus', () => {
    if (input.value.trim().length >= 2) render(input.value.trim());
  });

  document.addEventListener('click', (event) => {
    if (!form.contains(event.target)) box.hidden = true;
  });
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.js-search').forEach((form) => setupSearchForm(form));
  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      const headerInput = document.querySelector('#header-search input[type="search"]');
      if (headerInput) headerInput.focus();
    }
    if (event.key === 'Escape') closeAll(null);
  });
});
