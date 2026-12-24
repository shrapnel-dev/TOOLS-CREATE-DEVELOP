<?php
$labNames = [];
foreach ($registry->labs() as $l) {
    $labNames[$l['id']] = $l['name_ar'];
}
$kindLabels = [
    'convert' => 'محوّل', 'format' => 'منسّق', 'generate' => 'مولّد',
    'analyze' => 'محلّل', 'edit' => 'محرّر', 'reference' => 'مرجع', 'calculate' => 'حاسبة',
];
$statusLabels = ['todo' => 'لم يبدأ', 'in-progress' => 'قيد العمل', 'done' => 'تم'];
$isDone = $tool['status'] === 'done';
$tag = $isDone ? 'a' : 'div';
?>
<<?php echo $tag; ?> class="tool-card"<?php if ($isDone): ?> href="/tools/<?= $view->e($tool['slug']) ?>"<?php endif; ?><?php if (!$isDone): ?> aria-disabled="true"<?php endif; ?>>
  <div class="tool-card-head">
    <h3><?= $view->e($tool['name_ar']) ?></h3>
    <?php if (!$isDone): ?><span class="badge badge-status"><?= $view->e($statusLabels[$tool['status']] ?? $tool['status']) ?></span><?php endif; ?>
  </div>
  <p class="tool-card-desc"><?= $view->e($tool['desc_ar']) ?></p>
  <div class="tool-card-meta">
    <span class="badge"><?= $view->e($labNames[$tool['lab']] ?? $tool['lab']) ?></span>
    <span class="badge"><?= $view->e($kindLabels[$tool['kind']] ?? $tool['kind']) ?></span>
    <?php if ($tool['privacy'] === 'local'): ?>
      <span class="badge badge-local"><?= $view->e($lang->get('tool.local_badge')) ?></span>
    <?php else: ?>
      <span class="badge badge-server"><?= $view->e($lang->get('tool.server_badge')) ?></span>
    <?php endif; ?>
  </div>
</<?php echo $tag; ?>>
