

Readme · MD
 
## المميزات (Features)
 
- اختيار لونين عن طريق `<input type="color">`
- تطبيق الـ Gradient على خلفية الصفحة **لحظيًا** (Live) وانت بتغيّر الألوان
- عرض كود الـ CSS الجاهز (`background: linear-gradient(...)`) تلقائيًا
- نسخ الكود للـ Clipboard بضغطة زرار، مع تأكيد بصري ("Copied!")
- **حفظ آخر لونين تم اختيارهم** حتى بعد عمل Refresh للصفحة (باستخدام `localStorage`)
## 🛠️ التقنيات المستخدمة
 
- HTML5
- CSS3 (Flexbox)
- JavaScript (Vanilla JS)
  - DOM Manipulation
  - Event Listeners (`input`, `click`)
  - Clipboard API
  - localStorage API
 
## js
 
| المفهوم | الاستخدام |
|---|---|
| `document.getElementById` | الوصول لعناصر الـ DOM |
| `.value` | قراءة القيمة الحالية لعنصر input |
| Template Literals (`` ` ` ``) | بناء نص الـ CSS ديناميكيًا |
| `addEventListener("input", ...)` | تحديث لحظي مع كل تغيير للون |
| `addEventListener("click", ...)` | تنفيذ حدث النسخ عند الضغط على الزرار |
| `element.style.background` | تغيير الخلفية من الـ JS |
| `navigator.clipboard.writeText()` | نسخ نص للـ Clipboard |
| `setTimeout()` | إرجاع نص الزرار لحالته الأصلية بعد فترة |
| `localStorage.setItem()` / `getItem()` | تخزين واسترجاع آخر لونين تم اختيارهم |
 
## ملاحظات وتحديات 
 
- **الفرق بين العنصر وقيمته**: `element` هو العنصر نفسه، أما `element.value` فهي القيمة اللي جواه — الخلط بينهم غلطة شائعة.
- **الفرق بين `input` و `change`**: `input` بيحصل لحظيًا مع كل تغيير، بينما `change` بيحصل بس بعد التأكيد على القيمة.
- **`addEventListener`**: لازم تتمرر الدالة بدون `()` وبدون quotes، وإلا هتتنفذ فورًا بدل ما تنتظر الحدث.
- **`localStorage` بيخزن نصوص بس**، والقيمة بترجع `null` لو مفيش حاجة محفوظة، فلازم التحقق بـ `if` قبل الاستخدام.
- **كود استرجاع القيم من `localStorage`** لازم يتنفذ مرة واحدة بس عند تحميل الصفحة، مش جوه دالة مرتبطة بحدث.

📌 مشروع تدريبي ضمن رحلة تعلم JavaScript.
 
