// بناء الموقع: bun scripts/build.mjs
// 1) تجميع وتصغير الشيفرة (مع Three.js) في assets/js
// 2) توليد صفحة المصادر من ملف البيانات نفسه حتى لا تختلف الأرقام بين الصفحتين
import { BODIES, FACTSHEET_UPDATED } from '../src/data.js';
import { writeFileSync, rmSync, mkdirSync } from 'node:fs';

const root = new URL('..', import.meta.url).pathname;
rmSync(root + 'assets/js', { recursive: true, force: true });
mkdirSync(root + 'assets/js', { recursive: true });

const res = await Bun.build({
  entrypoints: [root + 'src/main.js'],
  outdir: root + 'assets/js',
  naming: { entry: 'app.js', chunk: '[name]-[hash].js' },
  target: 'browser',
  format: 'esm',
  splitting: true,
  minify: true,
  sourcemap: 'none',
});
if (!res.success) { console.error(res.logs); process.exit(1); }
for (const o of res.outputs) console.log(o.path.replace(root, ''), (o.size / 1024).toFixed(1) + ' KB');

// ── صفحة المصادر ──
const n = (v, d = 0) => (v == null ? '—' : new Intl.NumberFormat('en-US', { maximumFractionDigits: d, minimumFractionDigits: d }).format(v));
const rows = BODIES.map((b) => `
        <tr>
          <th scope="row">${b.nameAr}<small lang="en">${b.nameEn}</small></th>
          <td>${n(b.diameterKm)}</td>
          <td>${b.distanceMkm == null ? '—' : n(b.distanceMkm, b.distanceMkm < 1 ? 3 : 1) + (b.distanceFromEarth ? '<sup>*</sup>' : '')}</td>
          <td>${n(b.dayHours, b.id === 'sun' ? 2 : 1)}${b.id === 'sun' ? '<sup>†</sup>' : ''}</td>
          <td>${b.yearDays == null ? '—' : n(b.yearDays, b.yearDays < 1000 ? 1 : 0) + (b.id === 'moon' ? '<sup>*</sup>' : '')}</td>
          <td>${n(b.gravity, 1)}</td>
          <td>${b.temp.unit === 'K' ? n(b.temp.value) + ' K' : n(b.temp.value) + ' °C'}</td>
          <td>${b.moons == null ? '—' : n(b.moons)}</td>
          <td>${n(b.massE24, b.massE24 < 1 ? 3 : b.massE24 < 10 ? 2 : b.massE24 < 1000 ? 1 : 0)}</td>
        </tr>`).join('');

const html = `<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>المصادر والمنهجية · أطلس الكواكب</title>
  <meta name="description" content="مصادر بيانات أطلس الكواكب: صحيفة حقائق الكواكب من ناسا، وصحيفة حقائق الشمس وبلوتو، وعناصر المدارات من مختبر الدفع النفاث، مع جدول كامل بكل الأرقام المستخدمة.">
  <meta name="theme-color" content="#04050b">
  <link rel="canonical" href="https://planets.byyaan.com/sources.html">
  <link rel="icon" href="assets/img/icon.svg" type="image/svg+xml">
  <meta property="og:title" content="المصادر والمنهجية · أطلس الكواكب">
  <meta property="og:image" content="https://planets.byyaan.com/assets/img/og.jpg">
  <link rel="preload" href="assets/fonts/plex-arabic-regular.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="assets/css/style.css">
  <link rel="stylesheet" href="assets/css/doc.css">
</head>
<body class="doc">
  <header class="top top--doc">
    <a class="brand" href="./" aria-label="أطلس الكواكب — الرئيسية">
      <svg class="brand__mark" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="5.5" fill="url(#g1)"/><ellipse cx="20" cy="20" rx="17" ry="7" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".55" transform="rotate(-24 20 20)"/><circle cx="34.6" cy="13.3" r="2.4" fill="#cfe3ff"/><defs><radialGradient id="g1"><stop offset="0" stop-color="#fff3d1"/><stop offset=".6" stop-color="#ffbf5e"/><stop offset="1" stop-color="#ff8a2a"/></radialGradient></defs></svg>
      <span class="brand__text"><b>أطلس الكواكب</b><small>المجموعة الشمسية بالأبعاد الثلاثة</small></span>
    </a>
    <a class="pill" href="./">العودة إلى الأطلس ←</a>
  </header>

  <main class="doc__main">
    <p class="eyebrow">الشفافية أولًا</p>
    <h1>المصادر والمنهجية</h1>
    <p class="lead">كل رقم في أطلس الكواكب منقول من مصدر علمي رسمي أو محسوب منه مباشرة. المصدر الأساسي هو <b>صحيفة حقائق الكواكب</b> (Planetary Fact Sheet) التي يصدرها مركز ناسا الوطني لبيانات علوم الفضاء (NSSDCA) في مركز غودارد لرحلات الفضاء.</p>

    <section>
      <h2>المصادر العلمية</h2>
      <ol class="src">
        <li>
          <b>NASA — Planetary Fact Sheet (Metric)</b>
          <span>القطر، المسافة عن الشمس، طول اليوم، طول السنة، الجاذبية، متوسط الحرارة، عدد الأقمار، الكتلة، الكثافة، ميل المحور، والضغط الجوي لجميع الكواكب والقمر. آخر تحديث للصحيفة: ${FACTSHEET_UPDATED}.</span>
          <a href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/" lang="en" dir="ltr">nssdc.gsfc.nasa.gov/planetary/factsheet/</a>
        </li>
        <li>
          <b>NASA — Planetary Fact Sheet Notes</b>
          <span>تعريفات القيم: «طول اليوم» هو اليوم الشمسي (من ظهيرة إلى ظهيرة)، و«الجاذبية» عند خط الاستواء، وللعمالقة الغازية تُقاس الجاذبية والحرارة عند مستوى ضغط 1 بار، و«عدد الأقمار» هو الأقمار المؤكدة رسميًا من الاتحاد الفلكي الدولي.</span>
          <a href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/planetfact_notes.html" lang="en" dir="ltr">nssdc.gsfc.nasa.gov/planetary/factsheet/planetfact_notes.html</a>
        </li>
        <li>
          <b>NASA — Sun Fact Sheet</b>
          <span>قيم الشمس: نصف القطر الحجمي (695,700 كم)، الكتلة، الجاذبية السطحية (274.0 م/ث²)، فترة الدوران المعتمدة عند خط عرض 16° (609.12 ساعة)، درجة الحرارة الفعّالة (5,772 كلفن)، وحرارة اللب.</span>
          <a href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html" lang="en" dir="ltr">nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html</a>
        </li>
        <li>
          <b>NASA JPL — Approximate Positions of the Planets (Table 1)</b>
          <span>العناصر المدارية الكبلرية ومعدلات تغيرها (صالحة للفترة 1800–2050م)، وتُستخدم لحساب مواقع الكواكب في المشهد لأي تاريخ تختاره عبر التحكم في الزمن.</span>
          <a href="https://ssd.jpl.nasa.gov/planets/approx_pos.html" lang="en" dir="ltr">ssd.jpl.nasa.gov/planets/approx_pos.html</a>
        </li>
        <li>
          <b>NASA — Pluto Fact Sheet</b>
          <span>قيم بلوتو: القطر، الكتلة، الجاذبية، طول اليوم، الدورة الفلكية (90,560 يومًا)، متوسط البعد عن الشمس، الحضيض، درجة الحرارة، عدد الأقمار، والعناصر المدارية المتوسطة المستخدمة لحساب موقعه في المشهد.</span>
          <a href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/plutofact.html" lang="en" dir="ltr">nssdc.gsfc.nasa.gov/planetary/factsheet/plutofact.html</a>
        </li>
        <li>
          <b>NASA Science — Pluto Facts</b>
          <span>اكتشاف بلوتو عام 1930، وإعادة تصنيفه كوكبًا قزمًا من الاتحاد الفلكي الدولي عام 2006، وكون قمره شارون نحو نصف حجمه.</span>
          <a href="https://science.nasa.gov/dwarf-planets/pluto/facts/" lang="en" dir="ltr">science.nasa.gov/dwarf-planets/pluto/facts/</a>
        </li>
        <li>
          <b>IAU — Resolution B2 (2012) و BIPM — النظام الدولي للوحدات</b>
          <span>الوحدة الفلكية = 149,597,870.7 كم بالضبط، وسرعة الضوء في الفراغ = 299,792.458 كم/ث بالضبط. يُستخدمان في وضع الحجم الحقيقي ورحلة الضوء.</span>
          <a href="https://www.iau.org/static/resolutions/IAU2012_English.pdf" lang="en" dir="ltr">iau.org/static/resolutions/IAU2012_English.pdf</a>
        </li>
        <li>
          <b>The Astronomical Almanac — Low-precision formulas for the Moon (p. D22)</b>
          <span>صيغ موقع القمر (الطول والعرض البروجي واختلاف المنظر) المستخدمة في «سماء الليلة» لحساب طوره وشروقه وغروبه، بدقة نحو نصف درجة.</span>
        </li>
        <li>
          <b>Jean Meeus — Astronomical Algorithms (2nd ed.)</b>
          <span>التوقيت النجمي المتوسط في غرينتش (المعادلة 12.4)، وتحويل الإحداثيات إلى ارتفاع وسمت، وارتفاع الأفق المعتمد للشروق والغروب (−0.8333° للشمس، و0.7275π − 0.5667° للقمر، و−0.5667° للكواكب).</span>
        </li>
        <li>
          <b>للتحقق: U.S. Naval Observatory و NASA JPL Horizons</b>
          <span>قارنّا نتائج «سماء الليلة» للرياض في 12 ديسمبر 2026 ببيانات المرصد البحري الأمريكي: الغروب 17:05 مقابل 17:06، والشروق 06:28 مطابق، وغروب القمر 19:57 مطابق، ونسبة إضاءة القمر 10% مطابقة، وموعد البدر التالي يختلف 12 دقيقة. وموقع المشتري يختلف عن JPL Horizons بنحو 0.03° فقط.</span>
          <a href="https://aa.usno.navy.mil/data/RS_OneDay" lang="en" dir="ltr">aa.usno.navy.mil/data/RS_OneDay</a>
        </li>
      </ol>
    </section>

    <section>
      <h2>جدول البيانات الكامل</h2>
      <p class="muted">القيم كما وردت في صحف حقائق ناسا وبوحداتها. مرّر الجدول أفقيًا على الجوال.</p>
      <div class="table-wrap" tabindex="0" role="region" aria-label="جدول البيانات">
        <table>
          <thead>
            <tr>
              <th scope="col">الجرم</th>
              <th scope="col">القطر<small>كم</small></th>
              <th scope="col">المسافة عن الشمس<small>مليون كم</small></th>
              <th scope="col">طول اليوم<small>ساعة</small></th>
              <th scope="col">طول السنة<small>يوم أرضي</small></th>
              <th scope="col">الجاذبية<small>م/ث²</small></th>
              <th scope="col">متوسط الحرارة</th>
              <th scope="col">الأقمار</th>
              <th scope="col">الكتلة<small>×10²⁴ كغ</small></th>
            </tr>
          </thead>
          <tbody>${rows}
          </tbody>
        </table>
      </div>
      <p class="muted"><sup>*</sup> للقمر: المسافة متوسط بعده عن الأرض، والسنة هي مدة دورته الفلكية حول الأرض. <sup>†</sup> للشمس: فترة الدوران الفلكية عند خط عرض 16°، وحرارتها هي درجة الحرارة الفعّالة للسطح بالكلفن. قطر الشمس = ضعف نصف قطرها الحجمي.</p>
    </section>

    <section>
      <h2>كيف حسبنا ما لم يرد حرفيًا؟</h2>
      <ul class="method">
        <li><b>الحقائق المدهشة</b> في بطاقات الكواكب منقولة من الجداول أعلاه أو مشتقة منها بعملية حسابية بسيطة؛ مثل: يوم عطارد = 4,222.6 ÷ 24 ≈ 176 يومًا، أي سنتين عطارديتين (2 × 88).</li>
        <li><b>كتلة المشتري</b> (1,898) أكبر من ضعفي مجموع كتل الكواكب السبعة الأخرى (768.6) — بالمليون مليار مليار كيلوغرام.</li>
        <li><b>زمن وصول الضوء</b> = المسافة ÷ سرعة الضوء (299,792 كم/ث): نحو 499 ثانية للأرض، ونحو 4 ساعات و11 دقيقة لنبتون.</li>
        <li><b>حاسبة الوزن</b>: قراءة الميزان على أي جرم = وزنك على الأرض × جاذبية الجرم ÷ 9.8 م/ث². وارتفاع القفزة يتناسب عكسيًا مع الجاذبية.</li>
        <li><b>مقارنة الأحجام</b>: نسبة الأقطار الاستوائية، ونسبة الحجوم تقريبية بتكعيب نسبة الأقطار (مع إهمال تفلطح الكواكب).</li>
        <li><b>المشهد ثلاثي الأبعاد</b>: في الوضع المعتاد الأحجام والمسافات مضغوطة عمدًا حتى تظهر الأجرام كلها على الشاشة، والميل المداري للكواكب مضخّم ثلاث مرات للوضوح (بلوتو بميله الحقيقي)، أما اتجاهات الأجرام حول الشمس فمحسوبة فعليًا لتاريخ المحاكاة من عناصر JPL المدارية (وعناصر بلوتو المتوسطة من صحيفة حقائقه).</li>
        <li><b>وضع الحجم الحقيقي</b>: مقياس رسم واحد للأحجام والمسافات معًا (وحدة فلكية واحدة = 100 وحدة في المشهد، ونصف قطر كل جرم = قطره ÷ 2 بالمقياس نفسه)، ودون أي تضخيم للميل المداري؛ لذلك تبدو الكواكب نقاطًا لا تُرى من بعيد. مثال: لو كانت الشمس كرة قطرها متر واحد لكانت الأرض بقطر 12,756 ÷ 1,391,400 م ≈ 9.2 مم على بعد 149.6 مليون ÷ 1.3914 مليون ≈ 108 أمتار، ونبتون على بعد ≈ 3.2 كم.</li>
        <li><b>رحلة الضوء</b>: زمن وصول ضوء الشمس إلى كل جرم = بعده الفعلي عن الشمس في تاريخ المحاكاة لحظة الانطلاق (من عناصر المدار) × 149,597,870.7 ÷ 299,792.458 ثانية. لذا يتراوح زمن وصوله إلى الأرض بين نحو 8 دقائق و10 ثوانٍ في يناير و8 دقائق و27 ثانية في يوليو.</li>
        <li><b>سماء الليلة</b>: موقع كل كوكب كما يُرى من الأرض = موقعه حول الشمس ناقص موقع الأرض (مع تصحيح زمن وصول الضوء)، ثم يُحوَّل إلى بروج التاريخ بإضافة المبادرة (1.39697° لكل قرن)، فإلى المطلع المستقيم والميل، فإلى الارتفاع والسمت لمدينتك ووقتك. يُعدّ الكوكب «مرئيًا» إذا كان أعلى من 5° والشمس أدنى من −6° تحت الأفق (نهاية الشفق المدني). وإذا لم يحقق الكوكب ذلك وكانت استطالته عن الشمس أقل من 18° نوضح أنه قريب جدًا منها في السماء. أورانوس ونبتون أخفت من أن يُريا بالعين المجردة.</li>
        <li><b>أطوار القمر</b>: الطور من فرق الطول البروجي بين القمر والشمس (0° محاق، 90° تربيع أول، 180° بدر، 270° تربيع أخير)، ونسبة الإضاءة = (1 − جتا الاستطالة) ÷ 2. موعدا البدر والمحاق القادمين يُحسبان بالبحث عن لحظة بلوغ الفرق 180° أو 0°، بدقة نحو ربع ساعة.</li>
        <li><b>عمرك على الكواكب</b>: عمرك هناك = عدد الأيام التي عشتها ÷ طول سنة الكوكب بالأيام الأرضية (الدورة الفلكية)، وعيد ميلادك القادم = تاريخ ميلادك + (عمرك الصحيح + 1) × طول سنة الكوكب، و«الأيام المحلية» = ساعات عمرك ÷ طول اليوم الشمسي هناك. يُحفظ تاريخ ميلادك على جهازك فقط ولا يُرسل إلى أي مكان.</li>
      </ul>
    </section>

    <section>
      <h2>الخامات والبرمجيات والخطوط</h2>
      <ul class="method">
        <li><b>خامات الكواكب والشمس ودرب التبانة</b>: من <a href="https://www.solarsystemscope.com/textures/" lang="en">Solar System Scope</a>، مرخّصة بموجب <a href="https://creativecommons.org/licenses/by/4.0/" lang="en">CC BY 4.0</a>، وهي مبنية على بيانات ناسا. ضُغطت إلى صيغة WebP لتسريع التحميل.</li>
        <li><b>أضواء المدن</b>: خريطة الأرض الليلية من Solar System Scope (CC BY 4.0)، وتظهر في المشهد على الجانب الذي لا تصله أشعة الشمس فقط.</li>
        <li><b>خامة بلوتو</b>: فسيفساء ألوان التقطتها مركبة نيو هورايزنز (<span lang="en">NASA/JHUAPL/SwRI</span>، ملكية عامة). المنطقة الجنوبية التي لم تُصوَّر أثناء التحليق (نحو 30% من الخريطة) مُلئت بلون متوسط لسطح بلوتو، فهي ليست تضاريس حقيقية.</li>
        <li><b>محرك العرض ثلاثي الأبعاد</b>: مكتبة <a href="https://threejs.org/" lang="en">three.js</a> (رخصة MIT).</li>
        <li><b>الخط</b>: <span lang="en">IBM Plex Sans Arabic</span> (رخصة SIL Open Font License 1.1).</li>
      </ul>
    </section>

    <p class="doc__foot">لاحظت رقمًا يحتاج إلى تحديث؟ تُحدَّث صحيفة حقائق ناسا دوريًا (خاصة أعداد الأقمار)، وهذه الصفحة تعكس نسخة ${FACTSHEET_UPDATED}.</p>
  </main>
</body>
</html>
`;
writeFileSync(root + 'sources.html', html);
console.log('sources.html written');
