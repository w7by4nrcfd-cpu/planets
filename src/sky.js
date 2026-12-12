// حسابات «سماء الليلة»: مواقع الكواكب والشمس والقمر في سماء مدينة ما، وأوقات الشروق والغروب
// - الكواكب والشمس: عناصر JPL المدارية (data.js) ← مواقع مركزية أرضية مع تصحيح زمن الضوء،
//   ثم تحويل من بروج J2000 إلى بروج التاريخ بإضافة المبادرة العامة في الطول (≈ 1.39697° لكل قرن)
// - القمر: الصيغ منخفضة الدقة من «التقويم الفلكي» (The Astronomical Almanac، ص D22) — دقة نحو 0.5°
// - التوقيت النجمي: صيغة GMST المعتمدة من IAU (Meeus، المعادلة 12.4)
import { heliocentric } from './data.js';

const D2R = Math.PI / 180;
const R2D = 180 / Math.PI;
const sind = (x) => Math.sin(x * D2R);
const cosd = (x) => Math.cos(x * D2R);
const norm360 = (x) => ((x % 360) + 360) % 360;
const C_AU_PER_DAY = 173.1446327; // سرعة الضوء بالوحدة الفلكية لكل يوم
export const msToJD = (ms) => ms / 86400000 + 2440587.5;
const centuries = (jd) => (jd - 2451545.0) / 36525;

export const SKY_PLANETS = ['mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'];

/** موقع جرم في بروج التاريخ: {lon, lat} بالدرجات، والمسافة بالوحدة الفلكية */
export function eclipticOfDate(id, jd) {
  const T = centuries(jd);
  const prec = 1.3969713 * T;
  if (id === 'moon') {
    const L = 218.32 + 481267.881 * T + 6.29 * sind(135.0 + 477198.87 * T) - 1.27 * sind(259.3 - 413335.36 * T)
      + 0.66 * sind(235.7 + 890534.22 * T) + 0.21 * sind(269.9 + 954397.74 * T) - 0.19 * sind(357.5 + 35999.05 * T) - 0.11 * sind(186.5 + 966404.03 * T);
    const B = 5.13 * sind(93.3 + 483202.02 * T) + 0.28 * sind(228.2 + 960400.89 * T) - 0.28 * sind(318.3 + 6003.15 * T) - 0.17 * sind(217.6 - 407332.21 * T);
    const P = 0.9508 + 0.0518 * cosd(135.0 + 477198.87 * T) + 0.0095 * cosd(259.3 - 413335.36 * T) + 0.0078 * cosd(235.7 + 890534.22 * T) + 0.0028 * cosd(269.9 + 954397.74 * T);
    return { lon: norm360(L), lat: B, dist: 1 / sind(P) / 23454.78, parallax: P };
  }
  const e = heliocentric('earth', jd);
  let x, y, z;
  if (id === 'sun') { x = -e.x; y = -e.y; z = -e.z; }
  else {
    // تصحيح زمن الضوء: نأخذ موقع الكوكب لحظة انطلاق الضوء الذي نراه الآن
    let p = heliocentric(id, jd);
    let d = Math.hypot(p.x - e.x, p.y - e.y, p.z - e.z);
    p = heliocentric(id, jd - d / C_AU_PER_DAY);
    x = p.x - e.x; y = p.y - e.y; z = p.z - e.z;
  }
  return { lon: norm360(Math.atan2(y, x) * R2D + prec), lat: Math.atan2(z, Math.hypot(x, y)) * R2D, dist: Math.hypot(x, y, z) };
}

export function toEquatorial({ lon, lat }, jd) {
  const eps = 23.439291 - 0.0130042 * centuries(jd);
  const ra = Math.atan2(sind(lon) * cosd(eps) - Math.tan(lat * D2R) * sind(eps), cosd(lon));
  const dec = Math.asin(sind(lat) * cosd(eps) + cosd(lat) * sind(eps) * sind(lon));
  return { ra: norm360(ra * R2D), dec: dec * R2D };
}

export function gmst(jd) {
  const T = centuries(jd);
  return norm360(280.46061837 + 360.98564736629 * (jd - 2451545.0) + 0.000387933 * T * T - (T * T * T) / 38710000);
}

/** الارتفاع والسمت (من الشمال باتجاه الشرق) بالدرجات */
export function altAz({ ra, dec }, jd, lat, lon) {
  const H = (gmst(jd) + lon - ra) * D2R;
  const phi = lat * D2R, d = dec * D2R;
  const alt = Math.asin(Math.sin(phi) * Math.sin(d) + Math.cos(phi) * Math.cos(d) * Math.cos(H));
  const az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(phi) - Math.tan(d) * Math.cos(phi));
  return { alt: alt * R2D, az: norm360(az * R2D + 180) };
}

/** موقع جرم في سماء مكان ما. للقمر يُطرح اختلاف المنظر ليعطي الارتفاع كما يُرى من سطح الأرض */
export function horizontal(id, ms, lat, lon) {
  const jd = msToJD(ms);
  const ecl = eclipticOfDate(id, jd);
  const h = altAz(toEquatorial(ecl, jd), jd, lat, lon);
  if (id === 'moon') h.alt -= ecl.parallax * Math.cos(h.alt * D2R);
  return h;
}

/** الاستطالة عن الشمس (الزاوية بين الجرم والشمس كما تُرى من الأرض) */
export function elongation(id, ms) {
  const jd = msToJD(ms);
  const s = eclipticOfDate('sun', jd), b = eclipticOfDate(id, jd);
  const c = sind(s.lat) * sind(b.lat) + cosd(s.lat) * cosd(b.lat) * cosd(b.lon - s.lon);
  return Math.acos(Math.max(-1, Math.min(1, c))) * R2D;
}

/** طور القمر: فرق الطول عن الشمس (0 محاق، 180 بدر)، ونسبة الجزء المضاء */
export function moonPhase(ms) {
  const jd = msToJD(ms);
  const s = eclipticOfDate('sun', jd), m = eclipticOfDate('moon', jd);
  const delta = norm360(m.lon - s.lon);
  const psi = elongation('moon', ms);
  return { delta, illum: (1 - cosd(psi)) / 2 };
}

/** البحث عن اللحظة التالية التي يبلغ فيها فرق الطول قيمة معينة (0 محاق، 180 بدر) */
export function nextPhase(ms, target) {
  const f = (t) => ((moonPhase(t).delta - target + 540) % 360) - 180; // يقطع الصفر صعودًا عند الطور
  let t = ms, prev = f(t);
  for (let i = 0; i < 24 * 32; i++) {
    const t2 = t + 3600000, cur = f(t2);
    if (prev < 0 && cur >= 0 && cur - prev < 90) {
      let a = t, b = t2;
      for (let k = 0; k < 20; k++) { const mid = (a + b) / 2; if (f(mid) < 0) a = mid; else b = mid; }
      return (a + b) / 2;
    }
    t = t2; prev = cur;
  }
  return null;
}

// ارتفاع الأفق المعتمد للشروق والغروب: انكسار الضوء 34′ (+ نصف القطر الظاهري 16′ للشمس، ومعادلة Meeus للقمر)
const H0 = { sun: -0.8333, moon: null, planet: -0.5667 };

/**
 * تحليل ليلة كاملة لمدينة: من ظهر اليوم المحلي إلى ظهر اليوم التالي بخطوة 5 دقائق
 * noonMs: لحظة ظهر اليوم المحلي (UTC ms)
 */
export function analyzeNight(noonMs, lat, lon) {
  const STEP = 5 * 60000, N = 288;
  const times = Array.from({ length: N + 1 }, (_, i) => noonMs + i * STEP);
  const ids = ['sun', 'moon', ...SKY_PLANETS];
  const tracks = {};
  for (const id of ids) tracks[id] = times.map((t) => horizontal(id, t, lat, lon));
  const crossings = (id, h0) => {
    const tr = tracks[id], out = [];
    for (let i = 0; i < N; i++) {
      const a = tr[i].alt - h0, b = tr[i + 1].alt - h0;
      if ((a < 0) !== (b < 0)) out.push({ t: times[i] + (STEP * a) / (a - b), up: b > a });
    }
    return out;
  };
  const sunH = crossings('sun', H0.sun);
  const sunset = sunH.find((c) => !c.up)?.t ?? null;
  const sunrise = sunH.find((c) => c.up && (!sunset || c.t > sunset))?.t ?? null;
  const civ = crossings('sun', -6);
  const dusk = civ.find((c) => !c.up)?.t ?? null;
  const dawn = civ.find((c) => c.up && (!dusk || c.t > dusk))?.t ?? null;
  const moonP = eclipticOfDate('moon', msToJD(noonMs + 12 * 3600000)).parallax;

  const bodies = {};
  for (const id of ['moon', ...SKY_PLANETS]) {
    const h0 = id === 'moon' ? 0.7275 * moonP - 0.5667 : H0.planet;
    // للقمر نستخدم الارتفاع المركزي الأرضي مع ارتفاع الأفق الخاص به
    const cr = id === 'moon' ? crossingsGeo(times, lat, lon, h0) : crossings(id, h0);
    const tr = tracks[id];
    // فترات الرؤية: الجرم أعلى من 5° والشمس أدنى من −6° (ظلام كافٍ لرؤية الكواكب اللامعة)
    const spans = [];
    let cur = null, best = null;
    for (let i = 0; i <= N; i++) {
      const ok = tr[i].alt > 5 && tracks.sun[i].alt < -6;
      if (ok) {
        if (!cur) cur = { from: times[i], to: times[i] };
        cur.to = times[i];
        if (!best || tr[i].alt > best.alt) best = { t: times[i], alt: tr[i].alt, az: tr[i].az };
      } else if (cur) { spans.push(cur); cur = null; }
    }
    if (cur) spans.push(cur);
    bodies[id] = {
      rise: cr.find((c) => c.up)?.t ?? null,
      set: cr.find((c) => !c.up)?.t ?? null,
      crossings: cr,
      spans,
      best,
      elong: elongation(id, noonMs + 12 * 3600000),
    };
  }
  return { times, tracks, sunset, sunrise, dusk, dawn, bodies };
}

function crossingsGeo(times, lat, lon, h0) {
  const out = [];
  const geoAlt = (t) => { const jd = msToJD(t); return altAz(toEquatorial(eclipticOfDate('moon', jd), jd), jd, lat, lon).alt - h0; };
  let a = geoAlt(times[0]);
  for (let i = 0; i < times.length - 1; i++) {
    const b = geoAlt(times[i + 1]);
    if ((a < 0) !== (b < 0)) out.push({ t: times[i] + ((times[i + 1] - times[i]) * a) / (a - b), up: b > a });
    a = b;
  }
  return out;
}

/** فرق التوقيت (بالدقائق) لمنطقة زمنية في لحظة ما */
export function tzOffsetMinutes(timeZone, ms) {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }).formatToParts(new Date(ms));
  const g = (t) => +parts.find((p) => p.type === t).value;
  const asUTC = Date.UTC(g('year'), g('month') - 1, g('day'), g('hour') % 24, g('minute'), g('second'));
  return Math.round((asUTC - ms) / 60000);
}

/** لحظة ظهر يوم محلي (YYYY-MM-DD) في منطقة زمنية */
export function localNoon(dateStr, timeZone) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const guess = Date.UTC(y, m - 1, d, 12);
  return guess - tzOffsetMinutes(timeZone, guess) * 60000;
}
