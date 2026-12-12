تحديث موقع أحمد الشخصي — ملف العروض وإضافة التصميم الجرافيكي
==========================================================

محتويات الحزمة:
1) offers.html       صفحة عروض الخدمات الجديدة.
2) css/offers.css    تنسيق صفحة العروض.
3) js/offers.js      تشغيل تبديل العربية/الإنجليزية والوضع الفاتح/الداكن.

أولاً: أين ترفع الملفات؟
-----------------------
ارفع الملفات إلى مستودع ahmad-portfolio في GitHub مع الحفاظ على المجلدات:
- offers.html في جذر المشروع بجانب index.html.
- offers.css داخل مجلد css.
- offers.js داخل مجلد js.

لا تستبدل index.html أو css/style.css أو js/main.js بهذه الحزمة؛ هذه الحزمة إضافية فقط.

ثانياً: أضف رابط صفحة العروض إلى القائمة في index.html
------------------------------------------------------
افتح index.html وابحث داخل <nav id="mainNav"> عن السطر:
<a href="#projects" data-i18n="navProjects">أعمالي</a>

أضف بعده مباشرة:
<a href="offers.html" data-i18n="navOffers">العروض</a>

ثالثاً: أضف ترجمة رابط العروض في js/main.js
------------------------------------------
افتح js/main.js وابحث في قاموس ar عن السطر:
navProcess: "طريقة العمل", navProjects: "أعمالي", navContact: "تواصل معي",

استبدله بهذا:
navProcess: "طريقة العمل", navProjects: "أعمالي", navOffers: "العروض", navContact: "تواصل معي", offersButton: "استعرض عروض الخدمات",

ثم ابحث في قاموس en عن السطر:
navProcess: "Process", navProjects: "Projects", navContact: "Contact",

استبدله بهذا:
navProcess: "Process", navProjects: "Projects", navOffers: "Offers", navContact: "Contact", offersButton: "View Service Offers",

رابعاً: تحديث تعريفك المهني وإضافة التصميم الجرافيكي في index.html
-------------------------------------------------------------------
1) ابحث عن وصفك الحالي داخل العنصر الذي يحمل data-i18n="heroDescription"، واستبدل النص العربي فقط بهذا:
مطور ويب ومصمم جرافيك، أعمل على بناء مواقع وتجارب رقمية واضحة، وتصميم هويات بصرية ومواد جرافيكية تعكس شخصية المشاريع.

2) ابحث عن البطاقة الثالثة التي تحمل data-i18n="serviceThreeTitle" واجعل عنوانها:
التصميم الجرافيكي والهوية البصرية

واجعل وصفها الذي يحمل data-i18n="serviceThreeDescription":
تصميم شعارات وهويات بصرية ومواد تسويقية تساعد مشروعك على الظهور بصورة متناسقة ومميزة.

3) حدّث نبذة "من أنا" حتى يظهر مجال التصميم الجرافيكي أيضاً. ابحث عن العنصر الذي يحمل data-i18n="aboutLead" واجعل النص العربي:
أنا أحمد، مطور ويب ومصمم جرافيك، أعمل على بناء مواقع وتجارب رقمية وتصميم هويات بصرية ومواد جرافيكية للمشاريع.

4) أضف زر صفحة العروض داخل div الذي يحمل class="hero-actions" بعد زر "لنبدأ مشروعًا":
<a class="btn btn-secondary" href="offers.html" data-i18n="offersButton">استعرض عروض الخدمات</a>

خامساً: إضافة الترجمات الإنجليزية في js/main.js
------------------------------------------------
في قاموس ar ابحث عن قيمة heroDescription واستبدلها بالنص العربي المذكور أعلاه.
وفي قاموس ar حدّث aboutLead إلى:
aboutLead: "أنا أحمد، مطور ويب ومصمم جرافيك، أعمل على بناء مواقع وتجارب رقمية وتصميم هويات بصرية ومواد جرافيكية للمشاريع.",

وفي قاموس en اجعل القيم المقابلة كالتالي:
heroDescription: "Web developer and graphic designer creating clear digital experiences, websites, visual identities and graphic materials that reflect each project's character.",
serviceThreeTitle: "Graphic Design & Visual Identity",
serviceThreeDescription: "Logo design, visual identities and marketing materials that help a brand look consistent and distinctive.",
aboutLead: "I am Ahmad, a web developer and graphic designer creating websites, digital experiences, visual identities and graphic materials for businesses.",

مهم: لا تضف هذه الأسطر كمفاتيح جديدة إذا كانت موجودة؛ استبدل قيم المفاتيح الحالية فقط.

سادساً: رابط الصفحة بعد الرفع
-----------------------------
بعد نشر Netlify سيكون الرابط:
https://ahmad-designs.netlify.app/offers.html

ملاحظات مهمة حول الأسعار والمحتوى:
---------------------------------
- الأسعار بالدولار هي أسعار بداية مقترحة وليست عرضاً نهائياً ثابتاً.
- الموقع الأساسي يبدأ من 350 دولاراً.
- الموقع مع لوحة تحكم CMS يبدأ من 550 دولاراً، حسب الوظائف المطلوبة. لوحة التحكم خدمة إضافية مدفوعة وليست بونصاً.
- تصميم واجهات المستخدم يبدأ من 250 دولاراً.
- الهوية البصرية تبدأ من 250 دولاراً.
- تحسين تجربة المستخدم يبدأ من 200 دولار.
- الباقة المتكاملة تبدأ من 850 دولاراً، ولا تشمل لوحة تحكم CMS.
- التصميم الجرافيكي يُسعّر حسب نوع وعدد التصاميم ونطاق العمل.
- لا تعد العميل باختبار أمني متقدم أو امتثال كامل لإمكانية الوصول؛ النص الحالي يذكر مراجعات أساسية ومراعاة مبادئ الاستخدام.

قبل النشر:
-----------
افتح رابط /offers.html على الهاتف، وجرّب تبديل اللغة والوضع الفاتح/الداكن، وتأكد من أن الروابط تفتح واتساب وأن صفحة العروض تظهر بشكل جيد على الهاتف.
