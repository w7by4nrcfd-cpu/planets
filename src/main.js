import { byId, PLANET_IDS, ALL_IDS, EARTH_G, AU_KM, C_KMS } from './data.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const NF = (d = 0, min = d) => new Intl.NumberFormat('ar-u-nu-latn', { maximumFractionDigits: d, minimumFractionDigits: min });
const fmt = (n, d = 0, min) => NF(d, min ?? 0).format(n);
const portrait = (id) => `assets/img/planets/${id}.webp`;
const RING_K = 2.3; // صورة زحل تشمل الحلقات: عرضها ≈ 2.3 × قطر الكوكب
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ── جودة العرض حسب الجهاز ──
function detectQuality() {
  const mobile = matchMedia('(pointer: coarse)').matches || Math.min(screen.width, screen.height) < 700;
  const mem = navigator.deviceMemory || 4;
  const cores = navigator.hardwareConcurrency || 4;
  if (!mobile && mem >= 4) return 'high';
  if (mem <= 2 || cores <= 4) return 'low';
  return 'mid';
}

// ── تنسيق قيم البطاقة ──
function stats(b) {
  const E = byId.earth;
  const out = [];
  out.push({ k: 'القطر', v: fmt(b.diameterKm), u: 'كم', s: b.id === 'earth' ? 'المرجع للمقارنة' : `${fmt(b.diameterKm / E.diameterKm, b.diameterKm / E.diameterKm < 10 ? 2 : 1)} × قطر الأرض` });
  if (b.id === 'sun') out.push({ k: 'المسافة عن الشمس', v: '—', u: '', s: 'مركز المجموعة الشمسية' });
  else if (b.distanceFromEarth) out.push({ k: 'المسافة عن الأرض', v: fmt(b.distanceMkm * 1000), u: 'ألف كم', s: 'متوسط بعده عن الأرض' });
  else out.push({ k: 'المسافة عن الشمس', v: fmt(b.distanceMkm, 1), u: 'مليون كم', s: `${fmt(b.distanceMkm / 149.6, 2)} وحدة فلكية` });

  if (b.dayHours < 48) out.push({ k: 'طول اليوم', v: fmt(b.dayHours, 1), u: 'ساعة', s: b.rotationHours < 0 ? 'دوران تراجعي (معاكس للأرض)' : 'من ظهيرة إلى ظهيرة' });
  else out.push({ k: b.id === 'sun' ? 'دورة حول محورها' : 'طول اليوم', v: fmt(b.dayHours / 24, 1), u: 'يوم أرضي', s: b.dayNote || `${fmt(b.dayHours, 1)} ساعة${b.rotationHours < 0 ? ' · دوران تراجعي' : ''}` });

  if (b.yearDays == null) out.push({ k: 'طول السنة', v: '—', u: '', s: 'لا تدور حول نجم' });
  else if (b.id === 'moon') out.push({ k: 'دورته حول الأرض', v: fmt(b.yearDays, 1), u: 'يوم', s: 'الدورة الفلكية' });
  else if (b.yearDays < 1000) out.push({ k: 'طول السنة', v: fmt(b.yearDays, 1), u: 'يوم أرضي', s: `${fmt(b.yearDays / 365.25, 2)} سنة أرضية` });
  else out.push({ k: 'طول السنة', v: fmt(b.yearDays / 365.25, 1), u: 'سنة أرضية', s: `${fmt(b.yearDays)} يوم أرضي` });

  out.push({ k: 'الجاذبية', v: fmt(b.gravity, 1, 1), u: 'م/ث²', s: `${fmt(b.gravity / EARTH_G, 2)} × جاذبية الأرض` });
  if (b.temp.unit === 'K') out.push({ k: 'درجة الحرارة', v: fmt(b.temp.value), u: 'كلفن', s: b.temp.note });
  else out.push({ k: 'متوسط الحرارة', v: fmt(b.temp.value), u: '°م', s: b.temp.note || 'متوسط على كامل السطح' });
  if (b.id === 'sun') out.push({ k: 'الأقمار', v: '—', u: '', s: 'تدور حولها 8 كواكب' });
  else out.push({ k: 'عدد الأقمار', v: fmt(b.moons), u: b.moons === 0 ? '' : b.moons === 1 ? 'قمر' : b.moons === 2 ? 'قمران' : b.moons <= 10 ? 'أقمار' : 'قمرًا', s: b.id === 'moon' ? 'تابع للأرض' : b.moons > 0 ? 'مؤكدة رسميًا (IAU)' : 'لا أقمار له' });
  return out;
}

const icons = {
  'القطر': '<path d="M4 12h16M7 9l-3 3 3 3M17 9l3 3-3 3"/>',
  'المسافة عن الشمس': '<circle cx="5" cy="12" r="2.5"/><path d="M10 12h10M17 9l3 3-3 3"/>',
  'المسافة عن الأرض': '<circle cx="5" cy="12" r="2.5"/><path d="M10 12h10M17 9l3 3-3 3"/>',
  'طول اليوم': '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
  'دورة حول محورها': '<path d="M20 12a8 8 0 1 1-3-6.2"/><path d="M20 4v4h-4"/>',
  'طول السنة': '<ellipse cx="12" cy="12" rx="9" ry="5"/><circle cx="12" cy="12" r="1.8"/><circle cx="20" cy="11" r="1.4"/>',
  'دورته حول الأرض': '<ellipse cx="12" cy="12" rx="9" ry="5"/><circle cx="12" cy="12" r="1.8"/><circle cx="20" cy="11" r="1.4"/>',
  'الجاذبية': '<path d="M12 3v14M7 12l5 5 5-5M5 21h14"/>',
  'درجة الحرارة': '<path d="M14 14V5a2 2 0 1 0-4 0v9a4 4 0 1 0 4 0z"/>',
  'متوسط الحرارة': '<path d="M14 14V5a2 2 0 1 0-4 0v9a4 4 0 1 0 4 0z"/>',
  'عدد الأقمار': '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
  'الأقمار': '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
};
const svgIcon = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${icons[k] || ''}</svg>`;

// ── بطاقة الكوكب ──
const card = $('#card');
let current = null;
function renderCard(id) {
  const b = byId[id];
  current = id;
  card.style.setProperty('--accent', b.color);
  $('#card-img').src = portrait(id);
  $('#card-img').alt = `صورة ${b.nameAr}`;
  $('#card-kind').textContent = b.kind;
  $('#card-name').textContent = b.nameAr;
  $('#card-en').textContent = b.nameEn;
  $('#card-tag').textContent = b.tagline;
  $('#card-stats').innerHTML = stats(b).map((s) => `
    <div class="stat">
      <dt>${svgIcon(s.k)}<span>${s.k}</span></dt>
      <dd><b>${s.v}</b>${s.u ? ` <small>${s.u}</small>` : ''}</dd>
      ${s.s ? `<p>${s.s}</p>` : ''}
    </div>`).join('');
  $('#card-facts').innerHTML = b.facts.map((f) => `<li>${f}</li>`).join('');
  const i = ALL_IDS.indexOf(id);
  $('#card-prev').dataset.go = ALL_IDS[(i - 1 + ALL_IDS.length) % ALL_IDS.length];
  $('#card-next').dataset.go = ALL_IDS[(i + 1) % ALL_IDS.length];
  $('#card-prev').setAttribute('aria-label', `السابق: ${byId[$('#card-prev').dataset.go].nameAr}`);
  $('#card-next').setAttribute('aria-label', `التالي: ${byId[$('#card-next').dataset.go].nameAr}`);
  $('#card-body').scrollTop = 0;
}

function openCard(id, { push = true } = {}) {
  if (!byId[id]) return;
  renderCard(id);
  card.hidden = false;
  requestAnimationFrame(() => card.classList.add('is-open'));
  document.body.classList.add('has-card');
  scene && scene.focus(id);
  scene && scene.upgrade && scene.upgrade(id);
  $$('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.id === id)));
  const chip = $(`.chip[data-id="${id}"]`);
  chip && chip.scrollIntoView({ inline: 'center', block: 'nearest', behavior: reduceMotion ? 'auto' : 'smooth' });
  if (push && location.hash !== `#${id}`) history.replaceState(null, '', `#${id}`);
  document.title = `${byId[id].nameAr} · أطلس الكواكب`;
}
function closeCard() {
  card.classList.remove('is-open');
  document.body.classList.remove('has-card');
  setTimeout(() => { if (!card.classList.contains('is-open')) card.hidden = true; }, 350);
  $$('.chip').forEach((c) => c.setAttribute('aria-pressed', 'false'));
  scene && scene.home();
  current = null;
  history.replaceState(null, '', location.pathname);
  document.title = 'أطلس الكواكب — أطلس تفاعلي ثلاثي الأبعاد للمجموعة الشمسية';
}
$('#card-close').addEventListener('click', () => { stopTour(); closeCard(); });
$('#card-prev').addEventListener('click', (e) => { stopTour(); openCard(e.currentTarget.dataset.go); });
$('#card-next').addEventListener('click', (e) => { stopTour(); openCard(e.currentTarget.dataset.go); });
$('#card-weight').addEventListener('click', () => openTool('weight'));
$('#card-compare').addEventListener('click', () => {
  if (current) compareState.b = current;
  if (compareState.a === compareState.b) compareState.a = current === 'earth' ? 'jupiter' : 'earth';
  openTool('compare');
});

// سحب البطاقة للأسفل لإغلاقها على الجوال
(function dragToClose() {
  const handle = $('#card-handle');
  let y0 = null, dy = 0;
  const start = (e) => { y0 = e.touches[0].clientY; dy = 0; card.style.transition = 'none'; };
  const move = (e) => { if (y0 == null) return; dy = Math.max(0, e.touches[0].clientY - y0); card.style.transform = `translateY(${dy}px)`; };
  const end = () => { if (y0 == null) return; card.style.transition = ''; card.style.transform = ''; if (dy > 90) closeCard(); y0 = null; };
  for (const el of [handle, $('.card__head')]) {
    el.addEventListener('touchstart', start, { passive: true });
    el.addEventListener('touchmove', move, { passive: true });
    el.addEventListener('touchend', end);
  }
})();

// ── شريط الكواكب ──
$('#strip').innerHTML = ALL_IDS.map((id) => `
  <button class="chip" type="button" data-id="${id}" aria-pressed="false" style="--c:${byId[id].color}">
    <img src="${portrait(id)}" alt="" width="28" height="28" loading="lazy" decoding="async">
    <span>${byId[id].nameAr}</span>
  </button>`).join('');
$('#strip').addEventListener('click', (e) => {
  const c = e.target.closest('.chip');
  if (!c) return;
  stopTour();
  if (current === c.dataset.id) closeCard(); else openCard(c.dataset.id);
});

// ── التحكم في الزمن ──
const SPEEDS = [
  { d: 1 / 24, label: 'ساعة/ث' },
  { d: 1, label: 'يوم/ث' },
  { d: 7, label: 'أسبوع/ث' },
  { d: 30, label: 'شهر/ث' },
  { d: 365.25, label: 'سنة/ث' },
];
let speedIndex = 1;
let direction = 1;
const dateFmt = new Intl.DateTimeFormat('ar-u-nu-latn-ca-gregory', { day: 'numeric', month: 'long', year: 'numeric' });
function applySpeed() {
  if (!scene) return;
  scene.setSpeed(SPEEDS[speedIndex].d * direction);
  $$('#speeds button').forEach((b, i) => b.setAttribute('aria-pressed', String(i === speedIndex)));
  $('#reverse').setAttribute('aria-pressed', String(direction < 0));
}
$('#speeds').innerHTML = SPEEDS.map((s, i) => `<button type="button" data-i="${i}" aria-pressed="false">${s.label}</button>`).join('');
$('#speeds').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  speedIndex = +b.dataset.i;
  if (scene.paused) togglePause(false);
  applySpeed();
});
function togglePause(force) {
  const p = force ?? !scene.paused;
  scene.setPaused(p);
  $('#play').setAttribute('aria-pressed', String(!p));
  $('#play').setAttribute('aria-label', p ? 'تشغيل الزمن' : 'إيقاف الزمن مؤقتًا');
  $('#play').classList.toggle('is-paused', p);
}
$('#play').addEventListener('click', () => togglePause());
$('#reverse').addEventListener('click', () => { direction *= -1; applySpeed(); });
$('#now').addEventListener('click', () => { scene.setDate(Date.now()); speedIndex = 1; direction = 1; applySpeed(); });

// صيغة العدد مع التمييز وفق قواعد العربية
function daysAr(n) {
  if (n >= 3650) return `${fmt(n / 365.25, 1)} سنة`;
  if (n === 1) return 'يوم واحد';
  if (n === 2) return 'يومين';
  const m = n % 100;
  if (m >= 3 && m <= 10) return `${fmt(n)} أيام`;
  if (m === 0 || m === 1 || m === 2) return `${fmt(n)} يوم`;
  return `${fmt(n)} يومًا`;
}
let lastDateStr = '';
function onTime(ms) {
  const s = dateFmt.format(new Date(ms));
  if (s !== lastDateStr) {
    lastDateStr = s;
    $('#sim-date').textContent = s;
    const diffDays = Math.round((ms - Date.now()) / 86400000);
    $('#sim-delta').textContent = Math.abs(diffDays) < 1 ? 'اليوم' : `${diffDays > 0 ? 'بعد' : 'قبل'} ${daysAr(Math.abs(diffDays))}`;
  }
}

// ── الأدوات (نوافذ) ──
const tools = { compare: $('#tool-compare'), weight: $('#tool-weight'), age: $('#tool-age'), tools: $('#tool-tools'), sky: $('#tool-sky'), shot: $('#tool-shot') };
let nightSky = null;
function openTool(name) {
  const dlg = tools[name];
  if (!dlg) return;
  if (name === 'compare') renderCompare();
  if (name === 'weight') renderWeight();
  if (name === 'age') renderAge();
  if (name === 'sky') {
    if (nightSky) nightSky.render();
    else import('./nightsky.js').then(({ initNightSky }) => { nightSky = initNightSky(dlg); nightSky.render(); });
  }
  for (const d of Object.values(tools)) if (d !== dlg && d.open) d.close();
  if (!dlg.open) dlg.showModal();
  const navName = ['compare', 'weight', 'age'].includes(name) ? 'tools' : name;
  $$('.nav__btn').forEach((b) => b.setAttribute('aria-current', String(b.dataset.tool === navName)));
  history.replaceState(null, '', `#${name}`);
}
for (const [name, dlg] of Object.entries(tools)) {
  dlg.addEventListener('close', () => {
    $$('.nav__btn').forEach((b) => b.setAttribute('aria-current', String(b.dataset.tool === 'atlas')));
    history.replaceState(null, '', current ? `#${current}` : location.pathname);
  });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  $('.dlg__close', dlg).addEventListener('click', () => dlg.close());
}
$$('.nav__btn').forEach((b) => b.addEventListener('click', () => {
  const t = b.dataset.tool;
  if (t === 'atlas') {
    stopTour(); Object.values(tools).forEach((d) => d.open && d.close()); if (current) closeCard(); }
  else openTool(t);
}));

$('#hub').addEventListener('click', (e) => {
  const b = e.target.closest('.hub__item');
  if (!b) return;
  const go = b.dataset.go;
  if (tools[go]) return openTool(go);
  tools.tools.close();
  if (go === 'real') setRealScale(true);
  if (go === 'light') startJourney();
  if (go === 'tour') startTour();
});

// ── مقارنة الأحجام ──
const compareState = { a: 'earth', b: 'jupiter', sun: false };
function optionList(sel) { return ALL_IDS.map((id) => `<option value="${id}" ${id === sel ? 'selected' : ''}>${byId[id].nameAr}</option>`).join(''); }
function renderCompare() {
  const A = byId[compareState.a], B = byId[compareState.b];
  $('#cmp-a').innerHTML = optionList(A.id);
  $('#cmp-b').innerHTML = optionList(B.id);
  const big = A.diameterKm >= B.diameterKm ? A : B;
  const small = big === A ? B : A;
  const ratio = big.diameterKm / small.diameterKm;
  const vol = ratio ** 3;
  const sizeA = (A.diameterKm / big.diameterKm) * 100;
  const sizeB = (B.diameterKm / big.diameterKm) * 100;
  const disc = (b, size) => `
    <figure class="cmp__fig" style="--c:${b.color}">
      <div class="cmp__disc"><img src="${portrait(b.id)}" alt="${b.nameAr}" style="width:${b.id === 'saturn' ? size * RING_K : size}%;max-width:none"></div>
      <figcaption><b>${b.nameAr}</b><span>${fmt(b.diameterKm)} كم</span></figcaption>
    </figure>`;
  $('#cmp-stage').innerHTML = disc(A, Math.max(sizeA, 0.6)) + disc(B, Math.max(sizeB, 0.6));
  const same = A.id === B.id;
  const volText = vol >= 1000 ? fmt(vol) : vol >= 10 ? fmt(vol, 0) : fmt(vol, 1);
  $('#cmp-facts').innerHTML = same ? '<li>اختر جرمين مختلفين للمقارنة.</li>' : `
    <li><span>القطر</span><b>قطر ${big.nameAr} ≈ ${fmt(ratio, ratio < 10 ? 2 : 1)} ضعف قطر ${small.nameAr}</b></li>
    <li><span>الحجم</span><b>يتسع ${big.nameAr} لنحو ${volText} ${small.nameAr === 'الأرض' ? 'أرض' : `جرم بحجم ${small.nameAr}`}</b></li>
    <li><span>الجاذبية</span><b>${A.nameAr} ${fmt(A.gravity, 1, 1)} م/ث² مقابل ${B.nameAr} ${fmt(B.gravity, 1, 1)} م/ث²</b></li>
    <li><span>الكتلة</span><b>${massText(A, B)}</b></li>`;
  renderLineup();
}
function massText(A, B) {
  const r = A.massE24 / B.massE24;
  if (r >= 1) return `كتلة ${A.nameAr} ≈ ${fmt(r, r < 10 ? 2 : 0)} ضعف كتلة ${B.nameAr}`;
  return `كتلة ${B.nameAr} ≈ ${fmt(1 / r, 1 / r < 10 ? 2 : 0)} ضعف كتلة ${A.nameAr}`;
}
$('#cmp-a').addEventListener('change', (e) => { compareState.a = e.target.value; renderCompare(); });
$('#cmp-b').addEventListener('change', (e) => { compareState.b = e.target.value; renderCompare(); });
$('#cmp-swap').addEventListener('click', () => { [compareState.a, compareState.b] = [compareState.b, compareState.a]; renderCompare(); });
$('#cmp-sun').addEventListener('change', (e) => { compareState.sun = e.target.checked; renderLineup(); });

function renderLineup() {
  const el = $('#lineup');
  const H = el.clientHeight || 190;
  const maxD = compareState.sun ? byId.sun.diameterKm : byId.jupiter.diameterKm;
  const px = (d) => (d / maxD) * (compareState.sun ? H * 7.5 : H * 0.88);
  let html = '';
  if (compareState.sun) {
    const s = px(byId.sun.diameterKm);
    html += `<div class="lineup__sun" style="width:${s}px;height:${s}px;margin-inline-start:${-(s - H * 0.5)}px" title="الشمس"><span>الشمس</span></div>`;
  }
  for (const id of [...PLANET_IDS, 'pluto']) {
    const b = byId[id];
    const d = Math.max(px(b.diameterKm), 1.5);
    const w = id === 'saturn' ? d * RING_K : d;
    html += `<button type="button" class="lineup__item" data-id="${id}" aria-label="${b.nameAr}: ${fmt(b.diameterKm)} كم">
      <img src="${portrait(id)}" alt="" style="width:${w}px;height:${w}px;margin:${(d - w) / 2}px ${(d - w) / 4}px" loading="lazy">
      <span>${b.nameAr}</span></button>`;
  }
  el.innerHTML = html;
}
$('#lineup').addEventListener('click', (e) => {
  const b = e.target.closest('.lineup__item');
  if (!b) return;
  compareState.b = b.dataset.id;
  if (compareState.a === compareState.b) compareState.a = 'earth';
  renderCompare();
  $('#cmp-stage').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
});

// ── كم وزنك؟ ──
const weightInput = $('#w-input');
const weightRange = $('#w-range');
const saved = +localStorage.getItem('atlas.weight') || 70;
weightInput.value = saved;
weightRange.value = saved;
function renderWeight() {
  const w = Math.max(0, Math.min(500, +weightInput.value || 0));
  localStorage.setItem('atlas.weight', String(w));
  const maxG = byId.jupiter.gravity;
  const rows = ALL_IDS.filter((id) => id !== 'sun').map((id) => {
    const b = byId[id];
    const val = (w * b.gravity) / EARTH_G;
    const jump = (50 * EARTH_G) / b.gravity;
    return `<li style="--c:${b.color};--p:${(b.gravity / maxG) * 100}%">
      <img src="${portrait(id)}" alt="" width="40" height="40" loading="lazy">
      <div class="wrow__main">
        <div class="wrow__top"><b>${b.nameAr}</b><output>${fmt(val, 1)} <small>كغ</small></output></div>
        <div class="wrow__bar"><i></i></div>
        <p>قفزة 50 سم على الأرض تصبح ${jump >= 100 ? `${fmt(jump / 100, 1)} م` : `${fmt(jump, 0)} سم`}</p>
      </div></li>`;
  });
  const sunVal = (w * byId.sun.gravity) / EARTH_G;
  $('#w-list').innerHTML = rows.join('');
  $('#w-sun').innerHTML = `ولو أمكنك الوقوف على الشمس لقرأ الميزان <b>${fmt(sunVal)} كغ</b>!`;
}
weightInput.addEventListener('input', () => { weightRange.value = weightInput.value; renderWeight(); });
weightRange.addEventListener('input', () => { weightInput.value = weightRange.value; renderWeight(); });

// ── صيغ العدد العربية ──
// كلمة التمييز حسب العدد: 3–10 جمع مجرور، 11–99 مفرد منصوب، وما ينتهي بـ 00–02 مفرد
function countAr(n, base, few, many) {
  const m = Math.round(n) % 100;
  if (m >= 3 && m <= 10) return `${fmt(n)} ${few}`;
  if (m <= 2 && Math.round(n) > 2) return `${fmt(n)} ${base}`;
  if (Math.round(n) <= 2) return `${fmt(n)} ${base}`;
  return `${fmt(n)} ${many}`;
}
function fmtDur(sec) {
  if (sec < 60) return `${fmt(sec, sec < 10 ? 1 : 0)} ث`;
  if (sec < 3600) return `${Math.floor(sec / 60)} د ${String(Math.floor(sec % 60)).padStart(2, '0')} ث`;
  return `${Math.floor(sec / 3600)} س ${String(Math.floor((sec % 3600) / 60)).padStart(2, '0')} د`;
}

// ── وضع الحجم الحقيقي ──
const realBtn = $('#real-btn');
const realNote = $('#real-note');
const SCALE_NOTE = $('#scale-note').textContent;
function realNoteHTML() {
  const S = byId.sun.diameterKm;
  const mm = (byId.earth.diameterKm / S) * 1000;
  const dE = (byId.earth.distanceMkm * 1e6) / S;
  const dN = (byId.neptune.distanceMkm * 1e6) / S / 1000;
  return `<b>مقياس رسم حقيقي واحد:</b> لو كانت الشمس كرة قطرها متر واحد لكانت الأرض حبة قطرها ${fmt(mm, 1)} مم على بعد ${countAr(Math.round(dE), 'متر', 'أمتار', 'مترًا')}، ولكان نبتون على بعد ${fmt(dN, 1)} كم. اضغط اسم أي كوكب للاقتراب منه.`;
}
function setRealScale(on) {
  if (!scene) return;
  scene.setRealScale(on);
  realBtn.setAttribute('aria-pressed', String(on));
  document.body.classList.toggle('is-real', on);
  realNote.innerHTML = realNoteHTML();
  realNote.hidden = !on;
  $('#scale-note').textContent = on ? 'الأحجام والمسافات بمقياس رسم حقيقي واحد · المواقع محسوبة لتاريخ المحاكاة' : SCALE_NOTE;
}
realBtn.addEventListener('click', () => setRealScale(!scene.realScale));

// ── رحلة الضوء ──
const J = { on: false, k: 300, elapsed: 0, raf: 0, last: 0, targets: [], wasPaused: false, lastText: '' };
const journeyEl = $('#journey');
function startJourney() {
  if (!scene) return;
  stopTour();
  Object.values(tools).forEach((d) => d.open && d.close());
  if (current) closeCard(); else scene.home();
  if (!J.on) { J.wasPaused = scene.paused; togglePause(true); }
  J.on = true;
  J.elapsed = 0;
  J.targets = [...PLANET_IDS, 'pluto']
    .map((id) => { const au = scene.distanceAU(id); return { id, au, sec: (au * AU_KM) / C_KMS, hit: false }; })
    .sort((a, b) => a.sec - b.sec);
  $('#j-list').innerHTML = J.targets.map((t) => {
    const b = byId[t.id];
    return `<li data-id="${t.id}" style="--c:${b.color}">
      <img src="${portrait(t.id)}" alt="" width="34" height="34" loading="lazy">
      <div class="jrow__main">
        <div class="jrow__top"><b>${b.nameAr}</b><span>${fmtDur(t.sec)}</span></div>
        <div class="jrow__bar"><i></i></div>
        <p>${fmt((t.au * AU_KM) / 1e6, 1)} مليون كم</p>
      </div></li>`;
  }).join('');
  J.rows = $$('#j-list li');
  scene.clearFlash();
  journeyEl.hidden = false;
  requestAnimationFrame(() => journeyEl.classList.add('is-open'));
  document.body.classList.add('journey-on');
  $('#light-btn').setAttribute('aria-pressed', 'true');
  cancelAnimationFrame(J.raf);
  J.last = performance.now();
  J.raf = requestAnimationFrame(jTick);
}
function jTick(now) {
  if (!J.on) return;
  const dt = Math.min(0.1, (now - J.last) / 1000);
  J.last = now;
  const end = J.targets[J.targets.length - 1].sec;
  J.elapsed = Math.min(end, J.elapsed + dt * J.k);
  scene.setLightFront((J.elapsed * C_KMS) / AU_KM);
  J.targets.forEach((t, i) => {
    const row = J.rows[i];
    row.style.setProperty('--p', `${Math.min(100, (J.elapsed / t.sec) * 100)}%`);
    if (!t.hit && J.elapsed >= t.sec) {
      t.hit = true;
      row.classList.add('is-hit');
      scene.flash(t.id);
      if (!reduceMotion) row.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  });
  const txt = fmtDur(J.elapsed);
  if (txt !== J.lastText) { J.lastText = txt; $('#j-elapsed').textContent = txt; }
  if (J.elapsed < end) J.raf = requestAnimationFrame(jTick);
  else journeyEl.classList.add('is-done');
}
function endJourney() {
  if (!J.on) return;
  J.on = false;
  cancelAnimationFrame(J.raf);
  scene.setLightFront(null);
  scene.clearFlash();
  journeyEl.classList.remove('is-open', 'is-done');
  setTimeout(() => { if (!J.on) journeyEl.hidden = true; }, 350);
  document.body.classList.remove('journey-on');
  $('#light-btn').setAttribute('aria-pressed', 'false');
  togglePause(J.wasPaused);
}
$('#light-btn').addEventListener('click', () => (J.on ? endJourney() : startJourney()));
$('#j-close').addEventListener('click', endJourney);
$('#j-restart').addEventListener('click', () => { journeyEl.classList.remove('is-done'); startJourney(); });
$('#j-speeds').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  J.k = +b.dataset.k;
  $$('#j-speeds button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
});


// ── الجولة الموجّهة ──
const TOUR_MS = 9000;
const tourState = { on: false, i: 0, timer: 0 };
const tourEl = $('#tour');
function startTour() {
  if (!scene) return;
  Object.values(tools).forEach((d) => d.open && d.close());
  if (J.on) endJourney();
  tourState.on = true;
  tourState.i = 0;
  document.body.classList.add('touring');
  tourEl.hidden = false;
  $('#tour-btn').setAttribute('aria-pressed', 'true');
  tourStep();
}
function tourStep() {
  clearTimeout(tourState.timer);
  const id = ALL_IDS[tourState.i];
  openCard(id);
  $('#tour-step').textContent = `${fmt(tourState.i + 1)} من ${fmt(ALL_IDS.length)} · ${byId[id].nameAr}`;
  $('#tour-next').textContent = tourState.i === ALL_IDS.length - 1 ? 'إنهاء' : 'التالي';
  const bar = $('#tour-bar');
  bar.classList.remove('is-run');
  void bar.offsetWidth;
  bar.style.setProperty('--dur', `${TOUR_MS}ms`);
  bar.classList.add('is-run');
  tourState.timer = setTimeout(tourNext, TOUR_MS);
}
function tourNext() {
  if (!tourState.on) return;
  tourState.i++;
  if (tourState.i >= ALL_IDS.length) stopTour(true);
  else tourStep();
}
function stopTour(close = false) {
  if (!tourState.on) return;
  tourState.on = false;
  clearTimeout(tourState.timer);
  tourEl.hidden = true;
  document.body.classList.remove('touring');
  $('#tour-btn').setAttribute('aria-pressed', 'false');
  if (close && current) closeCard();
}
$('#tour-btn').addEventListener('click', () => (tourState.on ? stopTour(true) : startTour()));
$('#tour-next').addEventListener('click', tourNext);
$('#tour-stop').addEventListener('click', () => stopTour(true));

// ── لقطة للمشاركة ──
let shotBlob = null;
async function takeShot() {
  if (!scene) return;
  const src = scene.snapshot();
  const labels = scene.labelRects();
  const k = Math.min(1, 1600 / Math.max(src.width, src.height));
  const W = Math.round(src.width * k), H = Math.round(src.height * k);
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  g.drawImage(src, 0, 0, W, H);
  await document.fonts.ready;
  const px = W / innerWidth; // نسبة بكسلات اللقطة إلى بكسلات الصفحة
  g.direction = 'rtl';
  g.textBaseline = 'middle';
  // تسميات الأجرام الظاهرة
  g.font = `500 ${Math.round(12 * px)}px "Plex Arabic", sans-serif`;
  for (const { id, rect } of labels) {
    const x = (rect.left + rect.width / 2) * px, y = (rect.top + rect.height / 2) * px;
    const w = g.measureText(byId[id].nameAr).width + 26 * px, h = 22 * px;
    g.fillStyle = 'rgba(6,8,16,0.6)';
    g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, h / 2); g.fill();
    g.fillStyle = byId[id].color;
    g.beginPath(); g.arc(x + w / 2 - 10 * px, y, 3 * px, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#eef1f8';
    g.textAlign = 'center';
    g.fillText(byId[id].nameAr, x - 3 * px, y);
  }
  // شريط العلامة
  const band = Math.round(Math.max(64, H * 0.11));
  const grad = g.createLinearGradient(0, H - band * 1.8, 0, H);
  grad.addColorStop(0, 'rgba(3,4,10,0)'); grad.addColorStop(1, 'rgba(3,4,10,0.92)');
  g.fillStyle = grad; g.fillRect(0, H - band * 1.8, W, band * 1.8);
  const pad = band * 0.42;
  g.textAlign = 'right';
  g.fillStyle = '#e2c58f';
  g.font = `700 ${Math.round(band * 0.36)}px "Plex Arabic", sans-serif`;
  const title = current ? `${byId[current].nameAr} · أطلس الكواكب` : 'أطلس الكواكب';
  g.fillText(title, W - pad, H - band * 0.62);
  g.fillStyle = '#b7bfd3';
  g.font = `400 ${Math.round(band * 0.2)}px "Plex Arabic", sans-serif`;
  g.fillText(`${dateFmt.format(new Date(scene.date))}${scene.realScale ? ' · بالمقياس الحقيقي' : ''}`, W - pad, H - band * 0.26);
  g.textAlign = 'left';
  g.direction = 'ltr';
  g.fillStyle = '#e2c58f';
  g.font = `600 ${Math.round(band * 0.22)}px "Plex Arabic", sans-serif`;
  g.fillText('planets.byyaan.com', pad, H - band * 0.45);
  const url = c.toDataURL('image/png');
  $('#shot-img').src = url;
  $('#shot-dl').href = url;
  shotBlob = await new Promise((r) => c.toBlob(r, 'image/png'));
  const file = shotBlob && new File([shotBlob], 'atlas-planets.png', { type: 'image/png' });
  $('#shot-share').hidden = !(file && navigator.canShare && navigator.canShare({ files: [file] }));
  openTool('shot');
}
$('#shot-btn').addEventListener('click', takeShot);
$('#shot-share').addEventListener('click', async () => {
  const file = new File([shotBlob], 'atlas-planets.png', { type: 'image/png' });
  try { await navigator.share({ files: [file], title: 'أطلس الكواكب', text: 'استكشف المجموعة الشمسية: https://planets.byyaan.com' }); } catch {}
});

// ── عمرك على الكواكب ──
const ageInput = $('#age-date');
ageInput.max = new Date().toISOString().slice(0, 10);
ageInput.value = localStorage.getItem('atlas.birth') || '2000-01-01';
ageInput.addEventListener('input', () => renderAge());
function renderAge() {
  const v = ageInput.value;
  const birth = v ? Date.parse(`${v}T00:00:00`) : NaN;
  const now = Date.now();
  if (!Number.isFinite(birth) || birth > now) {
    $('#age-earth').textContent = '';
    $('#age-list').innerHTML = '<li class="alist__empty">اختر تاريخ ميلاد صحيحًا لا يتجاوز اليوم.</li>';
    return;
  }
  localStorage.setItem('atlas.birth', v);
  const days = (now - birth) / 86400000;
  $('#age-earth').innerHTML = `عشت حتى اليوم <b>${countAr(Math.floor(days), 'يوم', 'أيام', 'يومًا')}</b> على الأرض.`;
  $('#age-list').innerHTML = [...PLANET_IDS, 'pluto'].map((id) => {
    const b = byId[id];
    const age = days / b.yearDays;
    const n = Math.floor(age) + 1;
    const next = birth + n * b.yearDays * 86400000;
    const inDays = Math.max(1, Math.ceil((next - now) / 86400000));
    const local = (days * 24) / b.dayHours;
    const ageBig = `${fmt(age, age < 10 ? 2 : 1)} <small>سنة</small>`;
    const nextLabel = n === 1 ? 'تُكمل سنتك الأولى هناك' : `عيد ميلادك رقم ${fmt(n)} هناك`;
    const inText = inDays >= 3650 ? `بعد نحو ${fmt(inDays / 365.25)} سنة` : `بعد ${daysAr(inDays)}`;
    return `<li style="--c:${b.color}"${id === 'earth' ? ' class="is-ref"' : ''}>
      <img src="${portrait(id)}" alt="" width="44" height="44" loading="lazy">
      <div class="arow__main">
        <div class="arow__top"><b>${b.nameAr}</b><output>${ageBig}</output></div>
        <p>${nextLabel}: <span>${dateFmt.format(new Date(next))}</span> · ${inText}</p>
        <p>عشت هناك ${countAr(Math.floor(local), 'يوم', 'أيام', 'يومًا')} محليًا</p>
      </div></li>`;
  }).join('');
}

// ── التوجيه عبر الرابط ──
function route() {
  const h = decodeURIComponent(location.hash.slice(1));
  if (tools[h] && h !== 'shot') openTool(h);
  else if (byId[h]) openCard(h, { push: false });
}

// ── المشهد ثلاثي الأبعاد ──
let scene = null;
const loaderEl = $('#loader');
function supportsWebGL() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}

addEventListener('hashchange', route);

async function boot() {
  route();
  if (!supportsWebGL()) {
    loaderEl.querySelector('p').textContent = 'متصفحك لا يدعم WebGL، لكن يمكنك تصفح البطاقات والأدوات.';
    loaderEl.classList.add('is-error');
    setTimeout(() => loaderEl.classList.add('is-done'), 2500);
    return;
  }
  const { createScene } = await import('./scene.js');
  scene = createScene({
    canvas: $('#scene'),
    labelsEl: $('#labels'),
    quality: detectQuality(),
    onSelect: (id) => { stopTour(); if (current !== id) openCard(id); },
    onProgress: (p) => { $('#loader-bar').style.transform = `scaleX(${p})`; },
    onReady: () => { loaderEl.classList.add('is-done'); document.body.classList.add('is-ready'); },
  });
  scene.onTime(onTime);
  applySpeed();
  if (reduceMotion) togglePause(true);
  if (current) scene.focus(current);
  setTimeout(() => loaderEl.classList.add('is-done'), 9000); // احتياط
}

addEventListener('keydown', (e) => {
  if (e.target.matches('input, select, textarea')) return;
  if (e.key === 'Escape' && !Object.values(tools).some((d) => d.open)) { if (tourState.on) stopTour(true); else if (current) closeCard(); else if (J.on) endJourney(); }
  if (e.key === ' ' && scene && !Object.values(tools).some((d) => d.open)) { e.preventDefault(); togglePause(); }
  if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && current) {
    // في الواجهة العربية: السهم الأيسر = التالي
    openCard(e.key === 'ArrowLeft' ? $('#card-next').dataset.go : $('#card-prev').dataset.go);
  }
});

boot();

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
