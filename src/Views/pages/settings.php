<h1><?= $view->e($lang->get('nav.settings')) ?></h1>

<section class="card settings-section" aria-labelledby="set-theme">
  <h2 id="set-theme">المظهر</h2>
  <div class="radio-group" id="setting-theme">
    <label><input type="radio" name="theme" value="auto"> تلقائي (حسب النظام)</label>
    <label><input type="radio" name="theme" value="light"> فاتح</label>
    <label><input type="radio" name="theme" value="dark"> داكن</label>
  </div>
</section>

<section class="card settings-section" aria-labelledby="set-font">
  <h2 id="set-font">حجم خط الواجهة</h2>
  <div class="radio-group" id="setting-font">
    <label><input type="radio" name="fontSize" value="small"> صغير</label>
    <label><input type="radio" name="fontSize" value="medium"> متوسط</label>
    <label><input type="radio" name="fontSize" value="large"> كبير</label>
  </div>
</section>

<section class="card settings-section" aria-labelledby="set-rows">
  <h2 id="set-rows">الرئيسية</h2>
  <label class="checkbox-label"><input type="checkbox" id="setting-rows"> إظهار صفوف «الأكثر استخداماً» و«مفضلتي»</label>
</section>

<section class="card settings-section danger-zone" aria-labelledby="set-clear">
  <h2 id="set-clear">بياناتي المحلية</h2>
  <p>سيُحذف بالضبط: الإعدادات، المفضلة، وسجل الاستخدام من هذا المتصفح. لا يمكن التراجع.</p>
  <button type="button" class="btn btn-danger" id="clear-data">مسح كل بياناتي المحلية</button>
  <div id="clear-confirm" hidden>
    <p>تأكيد: سيُحذف <strong>كل شيء</strong> المذكور أعلاه نهائياً.</p>
    <button type="button" class="btn btn-danger" id="clear-confirm-yes">نعم، امسح كل شيء</button>
    <button type="button" class="btn btn-ghost" id="clear-confirm-no">إلغاء</button>
  </div>
</section>
