# StockFlow Website

صفحة تعريفية ثابتة ومتجاوبة لـ StockFlow، جاهزة للنشر على Cloudflare Pages أو GitHub Pages.

## قبل النشر
1. افتح `script.js` وضع رابط ملف APK الحقيقي بدل `#` في `downloadUrl`.
2. راجع رقم واتساب الدعم في `whatsappNumber`.
3. عدّل النصوص والمميزات لتطابق الوظائف المتاحة فعليًا في إصدار التطبيق.
4. استبدل معاينة الهاتف التوضيحية بصور حقيقية من التطبيق عندما تكون جاهزة.

## تجربة الموقع محليًا
افتح `index.html` مباشرة في المتصفح.

## النشر على Cloudflare Pages
1. ارفع ملفات هذا المجلد إلى مستودع GitHub.
2. افتح Cloudflare Dashboard ثم Workers & Pages.
3. اختر Create application ثم Pages ثم Connect to Git.
4. اختر المستودع.
5. اترك Build command فارغًا، واجعل Build output directory هو `/` أو المجلد الجذر حسب إعداد المستودع.
6. أكمل النشر.

الموقع لا يحتاج إلى قاعدة بيانات أو إعدادات بناء.
