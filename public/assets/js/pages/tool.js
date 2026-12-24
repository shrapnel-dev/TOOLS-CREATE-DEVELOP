import { mountTool } from '../core/tool.js';
import { initFavoriteButton } from '../core/favorites.js';
import { copyText, toast } from '../core/ui.js';

document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('tool-root');
  if (!root) return;
  const slug = root.dataset.slug;

  const favButton = document.getElementById('tool-favorite');
  if (favButton) initFavoriteButton(favButton);

  const copyLink = document.getElementById('tool-copy-link');
  if (copyLink) {
    copyLink.addEventListener('click', async () => {
      const ok = await copyText(window.location.href);
      toast(ok ? 'تم نسخ الرابط ✓' : 'تعذر نسخ الرابط', ok ? 'success' : 'error');
    });
  }

  mountTool(slug, root);
});
