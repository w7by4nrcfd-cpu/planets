// أداة «سماء الليلة»: تُحمَّل عند فتحها فقط
import { byId } from './data.js';
import { analyzeNight, localNoon, moonPhase, nextPhase, eclipticOfDate, toEquatorial, altAz, msToJD, SKY_PLANETS } from './sky.js';

const CITIES = [
  ['الرياض', 24.7136, 46.6753, 'Asia/Riyadh'],
  ['جدة', 21.4858, 39.1925, 'Asia/Riyadh'],
  ['مكة المكرمة', 21.4225, 39.8262, 'Asia/Riyadh'],
  ['المدينة المنورة', 24.4672, 39.6111, 'Asia/Riyadh'],
  ['الدمام', 26.4207, 50.0888, 'Asia/Riyadh'],
  ['الطائف', 21.2703, 40.4158, 'Asia/Riyadh'],
  ['بريدة', 26.3592, 43.9818, 'Asia/Riyadh'],
  ['حائل', 27.5114, 41.7208, 'Asia/Riyadh'],
  ['تبوك', 28.3835, 36.5662, 'Asia/Riyadh'],
  ['أبها', 18.2164, 42.5053, 'Asia/Riyadh'],
  ['جازان', 16.8892, 42.5511, 'Asia/Riyadh'],
  ['نجران', 17.4933, 44.1277, 'Asia/Riyadh'],
  ['الكويت', 29.3759, 47.9774, 'Asia/Kuwait'],
  ['المنامة', 26.2285, 50.586, 'Asia/Bahrain'],
  ['الدوحة', 25.2854, 51.531, 'Asia/Qatar'],
  ['أبوظبي', 24.4539, 54.3773, 'Asia/Dubai'],
  ['دبي', 25.2048, 55.2708, 'Asia/Dubai'],
  ['مسقط', 23.588, 58.3829, 'Asia/Muscat'],
  ['صنعاء', 15.3694, 44.191, 'Asia/Aden'],
  ['بغداد', 33.3152, 44.3661, 'Asia/Baghdad'],
  ['عمّان', 31.9539, 35.9106, 'Asia/Amman'],
  ['دمشق', 33.5138, 36.2765, 'Asia/Damascus'],
  ['بيروت', 33.8938, 35.5018, 'Asia/Beirut'],
  ['القدس', 31.7683, 35.2137, 'Asia/Jerusalem'],
  ['القاهرة', 30.0444, 31.2357, 'Africa/Cairo'],
  ['الخرطوم', 15.5007, 32.5599, 'Africa/Khartoum'],
  ['طرابلس', 32.8872, 13.1913, 'Africa/Tripoli'],
  ['تونس', 36.8065, 10.1815, 'Africa/Tunis'],
  ['الجزائر', 36.7538, 3.0588, 'Africa/Algiers'],
  ['الرباط', 34.0209, -6.8416, 'Africa/Casablanca'],
  ['نواكشوط', 18.0735, -15.9582, 'Africa/Nouakchott'],
];
const DIRS = ['الشمال', 'الشمال الشرقي', 'الشرق', 'الجنوب الشرقي', 'الجنوب', 'الجنوب الغربي', 'الغرب', 'الشمال الغربي'];
const dirAr = (az) => DIRS[Math.round(az / 45) % 8];
const PHASES = [
  [8, 'محاق'], [82, 'هلال متزايد'], [98, 'تربيع أول'], [172, 'أحدب متزايد'],
  [188, 'بدر'], [262, 'أحدب متناقص'], [278, 'تربيع أخير'], [352, 'هلال متناقص'], [361, 'محاق'],
];
const phaseName = (d) => PHASES.find(([lim]) => d < lim)[1];
const DOT = { mercury: 3.6, venus: 5.4, mars: 4.4, jupiter: 5, saturn: 4.4, uranus: 2.8, neptune: 2.6 };
const NF = (d = 0) => new Intl.NumberFormat('ar-u-nu-latn', { maximumFractionDigits: d });

export function initNightSky(dlg) {
  const $ = (s) => dlg.querySelector(s);
  const citySel = $('#sky-city'), dateIn = $('#sky-date'), range = $('#sky-time');
  let place = null, night = null, tz = 'Asia/Riyadh';

  citySel.innerHTML = '<option value="geo">📍 موقعي الحالي</option>' + CITIES.map((c, i) => `<option value="${i}">${c[0]}</option>`).join('');
  const saved = JSON.parse(localStorage.getItem('atlas.sky') || 'null');
  if (saved && saved.geo) { place = saved.geo; citySel.value = 'geo'; }
  else { const i = saved && Number.isInteger(saved.i) ? saved.i : 0; citySel.value = String(i); place = cityPlace(i); }

  const todayIn = (z) => new Intl.DateTimeFormat('en-CA', { timeZone: z, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  // قبل الظهر نعرض الليلة الماضية… لا: نعرض دائمًا ليلة اليوم الحالي (من غروبه إلى شروق الغد)
  dateIn.value = todayIn(place.tz);

  function cityPlace(i) { const c = CITIES[i]; return { name: c[0], lat: c[1], lon: c[2], tz: c[3] }; }

  citySel.addEventListener('change', () => {
    if (citySel.value === 'geo') {
      if (!navigator.geolocation) return alertNote('متصفحك لا يدعم تحديد الموقع.');
      alertNote('جارٍ تحديد موقعك…');
      navigator.geolocation.getCurrentPosition((pos) => {
        place = { name: 'موقعك', lat: +pos.coords.latitude.toFixed(3), lon: +pos.coords.longitude.toFixed(3), tz: Intl.DateTimeFormat().resolvedOptions().timeZone };
        localStorage.setItem('atlas.sky', JSON.stringify({ geo: place }));
        render();
      }, () => { alertNote('تعذّر تحديد موقعك، اختر مدينة من القائمة.'); citySel.value = '0'; place = cityPlace(0); render(); }, { timeout: 12000, maximumAge: 3600000 });
      return;
    }
    place = cityPlace(+citySel.value);
    localStorage.setItem('atlas.sky', JSON.stringify({ i: +citySel.value }));
    render();
  });
  dateIn.addEventListener('change', render);
  $('#sky-today').addEventListener('click', () => { dateIn.value = todayIn(place.tz); render(); });
  range.addEventListener('input', drawChart);

  function alertNote(t) { $('#sky-sun').textContent = t; }

  let T, D;
  function render() {
    tz = place.tz;
    T = new Intl.DateTimeFormat('ar-u-nu-latn', { hour: 'numeric', minute: '2-digit', timeZone: tz });
    D = new Intl.DateTimeFormat('ar-u-nu-latn-ca-gregory', { day: 'numeric', month: 'long', year: 'numeric', timeZone: tz });
    const t = (ms) => (ms == null ? '—' : T.format(ms));
    if (!dateIn.value) dateIn.value = todayIn(tz);
    night = analyzeNight(localNoon(dateIn.value, tz), place.lat, place.lon);
    const n = night;

    $('#sky-sun').innerHTML = n.sunset
      ? `<span>غروب الشمس <b>${t(n.sunset)}</b></span><span>يحلّ الظلام <b>${t(n.dusk)}</b></span><span>شروق الشمس <b>${t(n.sunrise)}</b></span>`
      : '<span>لا تغرب الشمس أو لا تشرق في هذا الموقع اليوم.</span>';

    // شريط الوقت: من الغروب إلى الشروق
    const i0 = n.sunset ? idx(n.sunset) : 0;
    const i1 = n.sunrise ? idx(n.sunrise) : n.times.length - 1;
    range.min = i0; range.max = Math.max(i0 + 1, i1);
    const now = Date.now();
    const nowI = idx(now);
    range.value = now > n.times[i0] && now < n.times[i1] ? nowI : Math.min(i1, i0 + 12);
    drawChart();
    renderMoon(t);
    renderList(t);
  }
  const idx = (ms) => Math.max(0, Math.min(night.times.length - 1, Math.round((ms - night.times[0]) / 300000)));

  // ── خريطة السماء: الأفق دائرة، والسمت في المركز، الشمال أعلى والشرق يسار (كما ترى وأنت مستلقٍ تنظر للأعلى) ──
  function proj(alt, az) { const r = ((90 - alt) / 90) * 100; return [-r * Math.sin((az * Math.PI) / 180), -r * Math.cos((az * Math.PI) / 180)]; }
  function drawChart() {
    const i = +range.value, n = night, ms = n.times[i];
    $('#sky-time-out').textContent = T.format(ms);
    let s = `<defs><radialGradient id="skyg" r="0.6"><stop offset="0" stop-color="#16204a"/><stop offset="1" stop-color="#070a1a"/></radialGradient></defs>
      <circle r="100" fill="url(#skyg)" stroke="rgba(226,197,143,.35)"/>
      <circle r="66.7" fill="none" stroke="rgba(255,255,255,.07)"/><circle r="33.3" fill="none" stroke="rgba(255,255,255,.07)"/>
      <path d="M0-100V100M-100 0H100" stroke="rgba(255,255,255,.05)"/>`;
    // دائرة البروج: مسار الشمس والكواكب
    const jd = msToJD(ms);
    let path = '', pen = false;
    for (let lon = 0; lon <= 360; lon += 4) {
      const h = altAz(toEquatorial({ lon, lat: 0 }, jd), jd, place.lat, place.lon);
      if (h.alt > 0) { const [x, y] = proj(h.alt, h.az); path += `${pen ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`; pen = true; } else pen = false;
    }
    if (path) s += `<path d="${path}" fill="none" stroke="rgba(255,210,122,.32)" stroke-dasharray="2 2.5" stroke-width=".8"/>`;
    for (const [lbl, az] of [['شمال', 0], ['شرق', 90], ['جنوب', 180], ['غرب', 270]]) {
      const [x, y] = proj(-10.5, az);
      s += `<text x="${x.toFixed(1)}" y="${(y + 3).toFixed(1)}" class="sky__card">${lbl}</text>`;
    }
    // الأجرام
    const items = [];
    for (const id of SKY_PLANETS) { const h = n.tracks[id][i]; if (h.alt > 0) items.push({ id, ...h }); }
    const mh = n.tracks.moon[i];
    // نضع التسمية فوق الجرم، وإن تداخلت مع تسمية أخرى نجرب أسفله ثم جانبيه
    const placed = [];
    if (mh.alt > 0) { const [x, y] = proj(mh.alt, mh.az); placed.push([x, y - 11]); }
    items.sort((a, c) => DOT[c.id] - DOT[a.id]);
    for (const it of items) {
      const [x, y] = proj(it.alt, it.az);
      const c = byId[it.id].color, r = DOT[it.id];
      const tries = [[0, -r - 2.5], [0, r + 7], [-16, 2.5], [16, 2.5], [0, -r - 11]];
      let [dx, dy] = tries[0];
      for (const t of tries) { if (!placed.some(([px, py]) => Math.abs(px - (x + t[0])) < 17 && Math.abs(py - (y + t[1])) < 7.5)) { [dx, dy] = t; break; } }
      placed.push([x + dx, y + dy]);
      s += `<g class="sky__body"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r * 2.2}" fill="${c}" opacity=".18"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r / 2 + 0.6}" fill="${c}"/><text x="${(x + dx).toFixed(1)}" y="${(y + dy).toFixed(1)}">${byId[it.id].nameAr}</text></g>`;
    }
    if (mh.alt > 0) {
      const [x, y] = proj(mh.alt, mh.az);
      s += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">${moonIcon(moonPhase(ms).delta, 5.5)}<text y="-8.5" class="sky__moon">القمر</text></g>`;
    }
    $('#sky-chart').innerHTML = s;
    const up = items.map((it) => byId[it.id].nameAr).concat(mh.alt > 0 ? ['القمر'] : []);
    $('#sky-chart').setAttribute('aria-label', `خريطة السماء الساعة ${T.format(ms)}: ${up.length ? 'فوق الأفق ' + up.join('، ') : 'لا كواكب فوق الأفق'}`);
  }

  function renderMoon(t) {
    const n = night;
    const mid = n.sunset && n.sunrise ? (n.sunset + n.sunrise) / 2 : n.times[144];
    const ph = moonPhase(mid);
    const m = n.bodies.moon;
    const ev = m.crossings.map((c) => `${c.up ? 'يشرق' : 'يغرب'} <b>${t(c.t)}</b>`).join(' · ');
    const full = nextPhase(n.times[0], 180), nw = nextPhase(n.times[0], 0);
    $('#sky-moon').innerHTML = `
      <svg viewBox="-12 -12 24 24" class="moonbox__icon" aria-hidden="true">${moonIcon(ph.delta, 11)}</svg>
      <div>
        <p class="eyebrow">القمر الليلة</p>
        <h3>${phaseName(ph.delta)} <small>مضاء بنسبة ${NF().format(ph.illum * 100)}٪</small></h3>
        <p>${ev || (n.tracks.moon[144].alt > 0 ? 'فوق الأفق طوال هذه الفترة' : 'تحت الأفق طوال هذه الفترة')}</p>
        <p class="muted">البدر القادم: ${full ? D.format(full) : '—'} · المحاق القادم: ${nw ? D.format(nw) : '—'}</p>
      </div>`;
  }

  function renderList(t) {
    const n = night;
    const rows = SKY_PLANETS.map((id) => {
      const b = n.bodies[id];
      const B = byId[id];
      let head, cls = 'is-on';
      const span = b.spans.slice().sort((a, c) => (c.to - c.from) - (a.to - a.from))[0];
      if (!span) {
        cls = 'is-off';
        head = b.elong < 18 ? 'لا يُرى هذه الأيام: قريب جدًا من الشمس في السماء' : 'لا يرتفع فوق الأفق في ساعات الظلام';
      } else {
        const evening = n.dusk && span.from <= n.dusk + 20 * 60000;
        const morning = n.dawn && span.to >= n.dawn - 20 * 60000;
        const long = span.to - span.from > 3 * 3600000;
        if (evening && morning) head = 'يُرى طوال الليل';
        else if (evening) head = long ? `يُرى من أول الليل حتى ${t(span.to)}` : `يُرى مساءً بعد الغروب حتى ${t(span.to)}`;
        else if (morning) head = long ? `يُرى من ${t(span.from)} حتى الصباح` : `يُرى قبيل شروق الشمس من ${t(span.from)}`;
        else head = `يُرى من ${t(span.from)} حتى ${t(span.to)}`;
      }
      const details = [];
      if (b.best) details.push(`أعلى ارتفاع ${NF().format(b.best.alt)}° جهة ${dirAr(b.best.az)} نحو ${t(b.best.t)}`);
      const rs = b.crossings.map((c) => `${c.up ? 'يشرق' : 'يغرب'} ${t(c.t)}`).join(' · ');
      if (rs) details.push(rs);
      if (id === 'uranus' || id === 'neptune') details.push('خافت جدًا: يحتاج منظارًا أو تلسكوبًا');
      return { cls, sort: span ? 0 : 1, html: `<li class="${cls}" style="--c:${B.color}">
        <img src="assets/img/planets/${id}.webp" alt="" width="40" height="40" loading="lazy">
        <div><b>${B.nameAr}</b><p class="slist__head">${head}</p>${details.map((d) => `<p>${d}</p>`).join('')}</div></li>` };
    }).sort((a, c) => a.sort - c.sort);
    $('#sky-list').innerHTML = rows.map((r) => r.html).join('');
    const vis = SKY_PLANETS.filter((id) => id !== 'uranus' && id !== 'neptune' && n.bodies[id].spans.length).length;
    $('#sky-count').textContent = ['لا كواكب تُرى بالعين المجردة الليلة', 'كوكب واحد يُرى بالعين المجردة الليلة', 'كوكبان يُريان بالعين المجردة الليلة'][vis] || `${NF().format(vis)} كواكب تُرى بالعين المجردة الليلة`;
  }

  return { render };
}

/** أيقونة طور القمر: d = فرق الطول عن الشمس (0 محاق، 90 تربيع أول، 180 بدر) */
export function moonIcon(d, r) {
  const k = Math.cos((d * Math.PI) / 180);
  const rx = Math.abs(k) * r;
  const waxing = d < 180;
  const gib = k < 0; // أحدب
  // الطرف المضاء نصف دائرة، والفاصل نصف قطع ناقص
  const lit = `M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${rx.toFixed(2)} ${r} 0 0 ${gib ? 1 : 0} 0 ${-r}Z`;
  return `<circle r="${r}" fill="#2a2d38"/><path d="${lit}" fill="#f1ead6"${waxing ? '' : ' transform="scale(-1 1)"'}/><circle r="${r}" fill="none" stroke="rgba(255,255,255,.18)" stroke-width=".4"/>`;
}
