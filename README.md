# تقييمز

لعبة شلة: خمّن تقييم الألعاب، وواجه Ashz، وناقش آراء النقاد واللاعبين. الموقع خاص، والدخول بكود دعوة.

- `site/` الموقع نفسه (HTML و CSS و JavaScript بدون أي خطوة بناء). ينشره GitHub Pages مع كل تعديل.
- `site/js/config.js` إعدادات Firebase العامة. مو أسرار، والحماية كلها في القواعد.
- `database.rules.json` قواعد الحماية. تنلصق في Firebase ← Realtime Database ← Rules.
- `dev/` سيرفر تجربة محلي يشغّل نفس القواعد، واختبارات بأربع لاعبين.
- `site/js/gear.js` الصور والخلفيات والإطارات والشعارات. شروط الفوز فيها مكررة في القواعد، فإذا تغيّر شرط يتغيّر بالمكانين.
- `site/js/dira.js` قوانين ليلة الديرة لحالها (بدون شاشة)، و`site/js/dtable.js` الطاولة والليل والكتيب، و`site/voice/` صوت القائد: 12 ملف mp3، تقدر تبدل أي واحد بنفس الاسم. اختبار القوانين: `node dev/dira.js` و`node dev/rules.js`، وسلوك البوتات: `node dev/bots.js`.
- `site/js/news.js` إعلان التحديثات. كل تحديث جديد: ضف سطر فوق برقم أكبر، ويطلع لكل حساب مرة وحدة.

## الأرشيف
لعبة كورة 1 ضد 1 (`site/js/arch.js`، البطاقات في `site/data/cards.json`). بيانات الأهداف من pannadata (Opta) وStatsBomb open data وinternational_results وويكيبيديا، والأعلام من flag-icons (MIT).
