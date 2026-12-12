# أطلس الكواكب 🪐

أطلس عربي تفاعلي ثلاثي الأبعاد للمجموعة الشمسية — **https://planets.byyaan.com**

- مشهد Three.js للشمس والكواكب الثمانية (والقمر) بخامات حقيقية، مع مدارات متحركة ومواقع محسوبة لأي تاريخ من عناصر JPL المدارية.
- بطاقة لكل جرم: القطر، المسافة عن الشمس، طول اليوم، طول السنة، الجاذبية، درجة الحرارة، عدد الأقمار، وحقائق مدهشة.
- أدوات: مقارنة الأحجام بمقياس حقيقي، حاسبة «كم وزنك على كل كوكب»، والتحكم في سرعة الزمن واتجاهه.
- كل رقم مأخوذ من [NASA Planetary Fact Sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/) — انظر `sources.html`.

## البنية

| المسار | الوصف |
|---|---|
| `src/data.js` | كل البيانات الرقمية والحقائق (مع تعليق يوضح مصدر كل حساب) |
| `src/scene.js` | المشهد ثلاثي الأبعاد |
| `src/main.js` | الواجهة: البطاقة، الأدوات، الزمن، الروابط |
| `vendor/three/` | three.js r187 (MIT) |
| `assets/` | الخطوط والخامات والصور والملفات المبنية |
| `scripts/build.mjs` | البناء (Bun) + توليد `sources.html` من ملف البيانات |
| `scripts/verify-data.mjs` | مقارنة آلية لكل الأرقام بجدول ناسا |
| `tools/portraits.html` | توليد صور الكواكب المصغّرة |

## التطوير

```bash
bun scripts/verify-data.mjs   # التحقق من البيانات
bun scripts/build.mjs         # البناء إلى assets/js وتوليد sources.html
python3 -m http.server 8000   # معاينة محلية
```

الموقع ثابت بالكامل ويُنشر عبر GitHub Pages من جذر المستودع، والدومين محدد في `CNAME`.

## التراخيص

- الشيفرة: MIT.
- الخامات: [Solar System Scope](https://www.solarsystemscope.com/textures/) — CC BY 4.0.
- three.js: MIT · الخط IBM Plex Sans Arabic: SIL OFL 1.1.
