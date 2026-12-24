import { mountTool } from '../core/tool.js';
import { initFavoriteButton } from '../core/favorites.js';
import { copyText, toast } from '../core/ui.js';
import { createSharedLink } from '../core/share.js';

document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('tool-root');
  if (!root) return;
  const slug = root.dataset.slug;

  const favButton = document.getElementById('tool-favorite');
  if (favButton) initFavoriteButton(favButton);

  const copyLink = document.getElementById('tool-copy-link');
  if (copyLink) {
    copyLink.addEventListener('click', async () => {
      const link = root.dataset.shareState === 'true' ? await createSharedLink(slug, root) : window.location.href;
      const ok = await copyText(link);
      toast(ok ? 'تم نسخ الرابط ✓' : 'تعذر نسخ الرابط', ok ? 'success' : 'error');
    });
  }

  mountTool(slug, root);
});
