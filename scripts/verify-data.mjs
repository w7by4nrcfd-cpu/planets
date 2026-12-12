// تحقق آلي: مقارنة أرقام src/data.js بجدول NASA Planetary Fact Sheet (Metric)
// القيم أدناه منسوخة حرفيًا من https://nssdc.gsfc.nasa.gov/planetary/factsheet/ (تحديث 13 نوفمبر 2026)
// تشغيل: bun scripts/verify-data.mjs
import { byId } from '../src/data.js';

const NASA = {
  //          diam    grav  day     dist    year    temp  moons mass
  mercury: [4879, 3.7, 4222.6, 57.9, 88.0, 167, 0, 0.33],
  venus: [12104, 8.9, 2802.0, 108.2, 224.7, 464, 0, 4.87],
  earth: [12756, 9.8, 24.0, 149.6, 365.2, 15, 1, 5.97],
  moon: [3475, 1.6, 708.7, 0.384, 27.3, -20, 0, 0.073],
  mars: [6792, 3.7, 24.7, 228.0, 687.0, -65, 2, 0.642],
  jupiter: [142984, 23.1, 9.9, 778.5, 4331, -110, 95, 1898],
  saturn: [120536, 9.0, 10.7, 1432.0, 10747, -140, 274, 568],
  uranus: [51118, 8.7, 17.2, 2867.0, 30589, -195, 28, 86.8],
  neptune: [49528, 11.0, 16.1, 4515.0, 59800, -200, 16, 102],
  pluto: [2376, 0.6, 153.3, 5906.4, 90560, -225, 5, 0.013], // Pluto Fact Sheet
};
// NASA Sun Fact Sheet: نصف القطر 695,700 كم، الجاذبية 274.0، الدوران 609.12 س، الحرارة الفعالة 5772 K، الكتلة 1,988,400
const SUN = { diameterKm: 695700 * 2, gravity: 274.0, dayHours: 609.12, temp: 5772, massE24: 1988400 };

const keys = ['diameterKm', 'gravity', 'dayHours', 'distanceMkm', 'yearDays', 'temp', 'moons', 'massE24'];
let bad = 0;
for (const [id, row] of Object.entries(NASA)) {
  const b = byId[id];
  keys.forEach((k, i) => {
    const v = k === 'temp' ? b.temp.value : b[k];
    if (v !== row[i]) { bad++; console.error(`✗ ${id}.${k}: data=${v} nasa=${row[i]}`); }
  });
}
for (const [k, v] of Object.entries(SUN)) {
  const d = k === 'temp' ? byId.sun.temp.value : byId.sun[k];
  if (d !== v) { bad++; console.error(`✗ sun.${k}: data=${d} nasa=${v}`); }
}
console.log(bad ? `${bad} mismatches` : `✓ all ${Object.keys(NASA).length * keys.length + Object.keys(SUN).length} values match NASA fact sheets`);
process.exit(bad ? 1 : 0);
