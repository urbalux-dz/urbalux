# موقع URBALUX

موقع واجهة وكتالوج لـ URBALUX، بالعربية والفرنسية. هو ملف واحد `index.html` مع الصور اللي في `img/`، وما يحتاجش لا build لا قاعدة بيانات.

## التعديل (كلش في أعلى الـ `<script>` داخل `index.html`)
- `CONFIG`: رقم الواتساب وروابط فيسبوك وإنستغرام وتيك توك. الرابط الفارغ ما يبانش في الموقع.
- `CATS`: المجالين (ÉNERGIE SOLAIRE و ÉCLAIRAGE PUBLIC).

## الكتالوج (`catalogue.js`)
- `GROUPS`: المجموعات (16). كل وحدة عندها `id`، المجال `d` (`energie` ولا `eclairage`)، الاسم بالفرنسية `fr` وبالعربية `ar`، وصورة الغلاف `cover`.
- `CATALOG`: المنتجات. كل منتوج `{"n": "الاسم + القوة", "g": "id تاع المجموعة", "i": "اسم الصورة"}`، والصور في `img/catalogue/`.
- كل مجموعة عندها صفحة وحدها: `index.html#gamme/<id>`، فيها بحث وفلترة بالقوة (W / KW / Ah).
- الأسماء والصور جاو من قائمة الأسعار تاع ديسمبر 2026، بلا أسعار وبلا ماركات.

## الفيشات التقنية (`fiches.js`)
- `SPECS`: المفتاح هو اسم المنتوج بالضبط كيما في `CATALOG`.
- كل فيش فيها: `sub` (جملة تعريف)، `hl` (4 أرقام مهمة)، `s` (سطور الجدول؛ السطر `["#عنوان"]` يبدا قسم جديد)، و`v` كي يكون المنتوج عندو أكثر من قوة (القيمة تكون array بنفس الترتيب)، و`t` (جدول الموديلات)، و`use` (الاستعمالات)، و`note`.
- المنتوج اللي عندو فيش يبانلو "Fiche technique" في الكارت، وكي يضغط عليه الزبون تتحل نافذة فيها الجدول، وبوطون الواتساب، والطباعة / PDF.
- المنتوج اللي ما عندوش فيش تتحل نافذة فيها بوطون "Recevoir la fiche technique" في الواتساب.

## النشر
اسحب مجلد `urbalux/` في Netlify (Deploy manually)، ولا استعمل GitHub Pages.

## Page « Guide » (guide.html)
`guide.html` est générée automatiquement à partir de `index.html` par `tools/build-guide.js`
(Netlify la régénère à chaque mise en ligne, voir `netlify.toml`). Ne pas la modifier à la main :
modifier `index.html`, puis lancer `node tools/build-guide.js` pour la voir en local.
