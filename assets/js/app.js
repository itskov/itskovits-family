/* The Itskovits Family Genealogy – app */
(function () {
'use strict';
const D = window.DOCS, P = window.PEOPLE, E = window.EVENTS, ERAS = window.ERAS, SZ = window.IMG_SIZES || {}, TR = window.TR || {}, TRN = window.TR_NOTES || {};
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ───────── texts ───────── */
const T = {
he: {
 skip:'דלגו לתוכן', title:'משפחת איצקוביץ · גנאלוגיה',
 subtitle:'הסיפור של יעקב ובטי ושל הדורות שלפניהם – מגאלאץ שברומניה ועד באר יעקב',
 tabTimeline:'ציר הזמן', tabTree:'עץ המשפחה',
 introText:'כאן מסופר, צעד אחר צעד, הסיפור של המשפחה – מהסבים והסבתות של יעקב ובטי, שחיו בכפרים של מזרח רומניה, ועד ימיהם האחרונים בישראל. לכל אירוע ולכל אדם צירפנו את המסמכים המקוריים שמוכיחים אותו – תעודות לידה ונישואים מגאלאץ, כרטיסי פליטים, רשימת העולים, מצבות – עם הסבר פשוט: מה רואים בכל מסמך, ולמה הוא חשוב.',
 how1:'בחרו למעלה: <b>ציר הזמן</b> או <b>עץ המשפחה</b>.',
 how2:'העבירו את העכבר על אירוע או על אדם – ויופיע תקציר קצר.', how2t:'ליד כל אירוע ואדם מופיע תקציר קצר.',
 how3:'לחצו – וייפתח הסיפור המלא עם כל המסמכים. לחיצה על מסמך מגדילה אותו.',
 legendTitle:'ליד כל אירוע ועובדה כתוב עד כמה אנחנו בטוחים בהם:',
 cert:{sure:'ודאי – יש מסמך', likely:'כמעט ודאי', memory:'מזיכרון המשפחה', unsure:'לא ודאי'},
 certX:{sure:'יש מסמך מקורי מאותה תקופה שמראה זאת במפורש.', likely:'הראיות חזקות ומתאימות זו לזו, אבל חסר מסמך שסוגר את העניין לגמרי.', memory:'כך זכרה המשפחה, או כך נכתב בזיכרונות; לא מצאנו לכך מסמך.', unsure:'יש ראיות סותרות או חלקיות – ייתכן שזה נכון, וייתכן שלא.'},
 filterLabel:'הציגו:', fAll:'את כל המשפחה', fy:'המשפחה של יעקב', fb:'המשפחה של בטי', fl:'משפחת לייב, אחיו של רפאל',
 docsN:n => n === 1 ? 'מסמך אחד' : n + ' מסמכים', photosN:n => n + ' תמונות', noDocsShort:'ללא מסמך',
 more:'לסיפור ולמסמכים', hint:'לחצו לסיפור המלא ולמסמכים', hintP:'לחצו לסיפור המלא ולמסמכים',
 close:'סגירה', prevDoc:'הקודם', nextDoc:'הבא', fit:'התאמה למסך', zoomIn:'הגדלה', zoomOut:'הקטנה',
 storyH:'הסיפור', howH:'איך אנחנו יודעים?', peopleH:'מי מופיע בסיפור', docsH:'המסמכים', docsLead:'לחצו על תמונת המסמך כדי להגדיל אותה ולקרוא אותה מקרוב.',
 photosH:'כך נראה המקום', photosLead:'תמונות מארכיון יד ושם. בני המשפחה שלנו אינם מופיעים בהן.', linksH:'לקריאה נוספת',
 what:'מה רואים במסמך', why:'למה זה חשוב', trH:'תעתוק מלא ותרגום', trHo:'תעתוק מלא', trOrig:'הנוסח המקורי', trTrans:'תרגום לעברית', trLang:{ro:'רומנית', he:'עברית', en:'אנגלית', ru:'רוסית', de:'גרמנית'},
 trNote:'(?) – קריאה לא ודאית; […] – לא קריא, חתוך או הושמט; המילים שבסוגריים מרובעים הן שלנו. במסמכים שבכתב יד פתחנו קיצורים והשלמנו סימנים חסרים באותיות; השמות והרחובות נשארו כפי שנכתבו.', factsH:'מה אנחנו יודעים', familyH:'המשפחה', eventsH:'אירועים בחייו', eventsHf:'אירועים בחייה',
 parents:'הורים', spouseM:'אשתו', spouseF:'בעלה', children:'ילדים', siblings:'אחים ואחיות', alsoH:'השם במסמכים',
 prevEv:'האירוע הקודם', nextEv:'האירוע הבא', ofN:(i, n) => 'מסמך ' + i + ' מתוך ' + n, photoOf:(i, n) => 'תמונה ' + i + ' מתוך ' + n,
 side:{y:'המשפחה של יעקב', b:'המשפחה של בטי', l:'משפחת לייב'},
 noDocs:'לאירוע הזה אין מסמך מקורי – הוא ידוע מזיכרונות המשפחה.', noDocsP:'עוד לא מצאנו מסמך על אדם זה.',
 treeHelp:'העבירו את העכבר על אדם כדי לראות מי הוא; לחצו כדי לקרוא את סיפורו ולראות את כל המסמכים. הקווים מחברים הורים לילדיהם, וטבעת ⚭ מסמנת נישואים.',
 gen1:'הסבים והסבתות של יעקב ובטי', gen2:'ההורים – וילדיהם', gen3:'יעקב ובטי',
 kidsl:'הבנים של לייב ופאני', kidsy:'האחים של יעקב', kidsb:'האחים והאחיות של בטי', kidsc:'בתם של קלרה ומאיר', kidsh:'הילדים של חיים וגולדה', mHaim:'משפחת חיים – אחיו של רפאל', mClara:'משפחת קלרה – אחותה של איטה', kidsr:'', mRahel:'משפחת רחל – אחותה של איטה',
 married:'נישאו', marriage:'החתונה', photoUnsure:'התמונה כנראה שלו – לא מוכח', memoir:'מתוך הזיכרונות',
 mFocus:'יעקב ובטי', mYParents:'ההורים של יעקב', mBParents:'ההורים של בטי', mGrand:'הסבים והסבתות',
 mOf:id => 'ההורים של ' + (P[id] ? P[id].name.he.split(' (')[0].split(' ')[0] : ''), mLeib:'משפחת לייב – אחיו של רפאל', mBrener:'ההורים של פאני',
 footSources:'המקורות: ארכיון המדינה של רומניה – סניף גאלאץ (תעודות לידה, נישואים ופטירה, 1889–1917); הספרייה המחוזית „V.A. Urechia”, גאלאץ (רשימת הבוחרים 1919, מדריך העיר 1936–1938); העיתונות הרומנית, דרך Arcanum; ארכיון ארולסן (כרטיסי פליטים, 1947–1949); יד ושם; רשימת העולים של האונייה „עצמאות” (1949); מצבות; עץ המשפחה ב-MyHeritage; וזיכרונותיו של נחום איצקוביץ, „אלה הם חיי” (2019).',
 footPhotos:'תמונות מחנה בית ביאליק: באדיבות ארכיון התצלומים של יד ושם (אוסף בורוביץ). תמונתו של אברהם: יד ושם. התמונה של ישראל (שטרול): עץ משפחה ב-MyHeritage.',
 footNote:'המחקר נערך ב-2026. מצאתם טעות, או שיש לכם תמונה, מסמך או זיכרון? ספרו על כך למי ששלח לכם את הדף – נשמח מאוד לשמוע.',
 textSize:'גודל הטקסט', textSmaller:'הקטנת הטקסט', textLarger:'הגדלת הטקסט', print:'הדפסה',
 zoomHint:'הגדלה', openStory:'לסיפור', unknown:'לא ידוע', docWord:'מסמך', viewDoc:'הצגה', stillborn:'',
 kidsNoteH:'ילדיהם'
},
en: {
 skip:'Skip to content', title:'The Itskovits Family Genealogy',
 subtitle:'The story of Yaakov and Betty and the generations before them – from Galați, Romania, to Be\'er Ya\'akov',
 tabTimeline:'Timeline', tabTree:'Family tree',
 introText:'Here, step by step, is the story of the family – from Yaakov and Betty\'s grandparents, who lived in the villages of eastern Romania, to their last days in Israel. For every event and every person we have attached the original documents that prove it – birth and marriage records from Galați, refugee cards, the immigrants\' arrival list, headstones – with a simple explanation of what you see in each document and why it matters.',
 how1:'Choose at the top: the <b>Timeline</b> or the <b>Family tree</b>.',
 how2:'Point at an event or a person with the mouse – a short summary appears.', how2t:'Every event and person comes with a short summary.',
 how3:'Click – and the full story opens, with all the documents. Click a document to enlarge it.',
 legendTitle:'Next to every event and fact we say how sure we are:',
 cert:{sure:'Certain – documented', likely:'Almost certain', memory:'Family memory', unsure:'Not certain'},
 certX:{sure:'An original document of the time shows it plainly.', likely:'The evidence is strong and consistent, but no single document settles it completely.', memory:'This is how the family remembered it, or how the memoir tells it; we have found no document.', unsure:'The evidence is partial or conflicting – it may be true, or not.'},
 filterLabel:'Show:', fAll:'The whole family', fy:'Yaakov\'s family', fb:'Betty\'s family', fl:'Leib\'s family (Refael\'s brother)',
 docsN:n => n === 1 ? '1 document' : n + ' documents', photosN:n => n + ' photographs', noDocsShort:'no document',
 more:'Story and documents', hint:'Click for the full story and documents', hintP:'Click for the full story and documents',
 close:'Close', prevDoc:'Previous', nextDoc:'Next', fit:'Fit to screen', zoomIn:'Zoom in', zoomOut:'Zoom out',
 storyH:'The story', howH:'How do we know?', peopleH:'Who is in this story', docsH:'The documents', docsLead:'Click a document\'s picture to enlarge it and read it closely.',
 photosH:'What the place looked like', photosLead:'Photographs from the Yad Vashem archive. Our family does not appear in them.', linksH:'Further reading',
 what:'What you see in it', why:'Why it matters', trH:'Full transcription and translation', trHo:'Full transcription', trOrig:'The original text', trTrans:'English translation', trLang:{ro:'Romanian', he:'Hebrew', en:'English', ru:'Russian', de:'German'},
 trNote:'(?) = uncertain reading; […] = illegible, cut off or left out; words in [square brackets] are ours. In handwritten records we opened abbreviations and supplied missing accents; names and streets are left as written.', factsH:'What we know', familyH:'Family', eventsH:'Events in his life', eventsHf:'Events in her life',
 parents:'Parents', spouseM:'Wife', spouseF:'Husband', children:'Children', siblings:'Brothers and sisters', alsoH:'Name in the records',
 prevEv:'Previous event', nextEv:'Next event', ofN:(i, n) => 'Document ' + i + ' of ' + n, photoOf:(i, n) => 'Photograph ' + i + ' of ' + n,
 side:{y:'Yaakov\'s family', b:'Betty\'s family', l:'Leib\'s family'},
 noDocs:'There is no original document for this event – it is known from family memory.', noDocsP:'We have not yet found a document about this person.',
 treeHelp:'Point at a person to see who they are; click to read their story and see all the documents. The lines connect parents to their children, and a ring ⚭ marks a marriage.',
 gen1:'Yaakov and Betty\'s grandparents', gen2:'The parents – and their children', gen3:'Yaakov and Betty',
 kidsl:'Leib and Fani\'s sons', kidsy:'Yaakov\'s brothers', kidsb:'Betty\'s brothers and sisters', kidsc:'Clara and Meier\'s daughter', kidsh:'Haim and Golda\'s children', mHaim:'Haim\'s family – Refael\'s brother', mClara:'Clara\'s family – Ita\'s sister', kidsr:'', mRahel:'Rahel\'s family – Ita\'s sister',
 married:'married', marriage:'The wedding', photoUnsure:'Probably his photo – not proven', memoir:'From the memoir',
 mFocus:'Yaakov and Betty', mYParents:'Yaakov\'s parents', mBParents:'Betty\'s parents', mGrand:'The grandparents',
 mOf:id => (P[id] ? P[id].name.en.split(' (')[0].split(' ')[0] : '') + '\'s parents', mLeib:'Leib\'s family – Refael\'s brother', mBrener:'Fani\'s parents',
 footSources:'Sources: the Romanian National Archives, Galați branch (birth, marriage and death records, 1889–1917); the "V.A. Urechia" county library, Galați (voters\' list 1919, city directory 1936–1938); the Romanian press, via Arcanum; the Arolsen Archives (refugee cards, 1947–1949); Yad Vashem; the arrival list of the ship "Atzmaut" (1949); headstones; the family tree on MyHeritage; and Nahum Itskovits\'s memoir, "Ele Hem Hayai" (2019).',
 footPhotos:'Photographs of the Beth Bialik camp: courtesy of the Yad Vashem Photo Archive (Borowicz Collection). Avraham\'s photograph: Yad Vashem. The photograph of Israel (Strul): a family tree on MyHeritage.',
 footNote:'Research carried out in 2026. Found a mistake, or have a photo, a document or a memory? Please tell whoever sent you this page – we would love to hear.',
 textSize:'Text size', textSmaller:'Smaller text', textLarger:'Larger text', print:'Print',
 zoomHint:'Enlarge', openStory:'Story', unknown:'unknown', docWord:'document', viewDoc:'View', stillborn:'',
 kidsNoteH:'Their children'
}};
const SIDE_COLORS = {y:'var(--y)', b:'var(--b)', l:'var(--l)'};
const ICON = {
 doc:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg>',
 arrow:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
 zoom:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M8 11h6M11 8v6M16.5 16.5 21 21"/></svg>',
 ext:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
 people:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 14.3c2.6.2 4.3 1.8 4.9 4.7"/></svg>',
 cal:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
 photo:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/></svg>',
 link:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
 ring:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="14" r="5"/><circle cx="15" cy="14" r="5"/></svg>',
 list:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/></svg>',
 book:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/></svg>',
 cert:{sure:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
       likely:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" opacity=".9"/></svg>',
       memory:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h14v10H10l-4 4v-4H5z"/></svg>',
       unsure:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 9a2.5 2.5 0 1 1 3.6 2.3c-.8.4-1.1 1-1.1 1.8v.4M12 17h.01"/></svg>'}
};

/* ───────── state ───────── */
let lang = (() => {
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'en' || q === 'he') return q;
  try { const s = localStorage.getItem('itsk-lang'); if (s === 'en' || s === 'he') return s; } catch (e) {}
  return 'he';
})();
let filter = 'all';
const FS = [1, 1.12, 1.25, 1.4];
let fsLevel = (() => { try { const v = +localStorage.getItem('itsk-fs'); return FS[v] ? v : 0; } catch (e) { return 0; } })();
function applyFs() {
  document.documentElement.style.setProperty('--fs', FS[fsLevel]);
  $$('.fs-btn').forEach(b => { b.disabled = (b.dataset.fs === '-1' && fsLevel === 0) || (b.dataset.fs === '1' && fsLevel === FS.length - 1); });
  try { localStorage.setItem('itsk-fs', fsLevel); } catch (e) {}
  requestAnimationFrame(() => { measureTop(); fitTree(); drawLines(); if (!$('#viewer').hidden) vFit(); });
}
let pushed = 0;                     // history entries we created
let current = {view:'timeline', modal:null, viewer:null};
const t = k => T[lang][k];
const L = o => o ? (o[lang] != null ? o[lang] : o.he) : '';

/* ───────── helpers ───────── */
function certBadge(c, short) {
  return '<span class="cert ' + c + '">' + ICON.cert[c] + esc(T[lang].cert[c]) + '</span>';
}
function certDot(c) { return '<span class="cert-dot ' + c + '" title="' + esc(T[lang].cert[c]) + '">' + ICON.cert[c] + '</span>'; }
function initials(p) {
  const n = L(p.name).replace(/[„”"]/g, '').trim();
  return esc(n.charAt(0));
}
function avatar(id, cls) {
  const p = P[id];
  if (p.photo) return '<span class="av photo ' + p.side + ' ' + (cls || '') + '"><img src="' + p.photo + '" alt=""></span>';
  return '<span class="av ' + p.side + ' ' + (cls || '') + '" aria-hidden="true">' + initials(p) + '</span>';
}
function firstName(id) { return L(P[id].name).split(' (')[0].split(' ').slice(0, id === 'avram_g' ? 1 : 1)[0]; }
function shortName(id) {
  const n = L(P[id].name);
  return n.replace(/ \(.*?\)/, '').replace(/,.*$/, '');
}
function docImg(id, thumb) { return 'assets/img/' + (thumb ? 'thumb' : 'doc') + '/' + id + '.jpg'; }
function eventsOf(id) { return E.filter(e => e.people.includes(id)); }
function childrenOf(id) { return Object.keys(P).filter(k => (P[k].parents || []).includes(id)).sort((a, b) => yearOf(a) - yearOf(b)); }
function yearOf(id) { const m = (P[id].years.en || '').match(/\d{4}/); return m ? +m[0] : 9999; }
function siblingsOf(id) {
  const ps = P[id].parents || []; if (!ps.length) return [];
  return Object.keys(P).filter(k => k !== id && (P[k].parents || []).some(x => ps.includes(x))).sort((a, b) => yearOf(a) - yearOf(b));
}
function marriageOf(id) {
  const sp = P[id].spouse;
  return sp ? E.find(e => /marriage$/.test(e.id) && e.people.slice(0, 2).includes(id) && e.people.slice(0, 2).includes(sp)) : null;
}

/* ───────── language ───────── */
function applyLang() {
  const h = document.documentElement;
  h.lang = lang; h.dir = lang === 'he' ? 'rtl' : 'ltr';
  document.title = T[lang].title + (lang === 'he' ? ' | The Itskovits Family Genealogy' : ' | משפחת איצקוביץ');
  $$('[data-t]').forEach(el => { const k = el.dataset.t; el.innerHTML = (!canHover && T[lang][k + 't']) ? T[lang][k + 't'] : T[lang][k]; });
  $$('[data-t-aria]').forEach(el => { el.setAttribute('aria-label', T[lang][el.dataset.tAria]); el.title = T[lang][el.dataset.tAria]; });
  $$('.lang-btn').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  try { localStorage.setItem('itsk-lang', lang); } catch (e) {}
  renderLegend(); renderFilters(); renderTimeline(); renderTree();
  if (current.modal) renderModal(current.modal);
  if (current.viewer) showViewerItem();
  measureTop();
}

/* ───────── legend & filters ───────── */
function renderLegend() {
  $('#legend').innerHTML = ['sure', 'likely', 'memory', 'unsure'].map(c =>
    '<li>' + certDot(c) + '<span><b>' + esc(T[lang].cert[c]) + '</b> – ' + esc(T[lang].certX[c]) + '</span></li>').join('');
}
function renderFilters() {
  const f = [['all', ''], ['y', 'var(--y)'], ['b', 'var(--b)'], ['l', 'var(--l)']];
  $('#filters').innerHTML = '<span class="filters-label">' + esc(t('filterLabel')) + '</span>' + f.map(([k, c]) =>
    '<button type="button" class="chip" data-filter="' + k + '" aria-pressed="' + (filter === k) + '">' +
    (c ? '<span class="sw" style="background:' + c + '"></span>' : '') + esc(t(k === 'all' ? 'fAll' : 'f' + k)) + '</button>').join('');
}

/* ───────── timeline ───────── */
function renderTimeline() {
  const list = E.filter(e => filter === 'all' || e.side.includes(filter));
  let html = '';
  $('#era-nav').innerHTML = ERAS.filter(er => list.some(e => e.era === er.id)).map(er =>
    '<button type="button" class="era-link" data-era="' + er.id + '">' + esc(L(er.title)) + '<span class="yrs">' + esc(L(er.years)) + '</span></button>').join('');
  for (const er of ERAS) {
    const evs = list.filter(e => e.era === er.id);
    if (!evs.length) continue;
    html += '<section class="era" id="era-' + er.id + '"><div class="era-head"><h3>' + esc(L(er.title)) + '</h3><span class="yrs">' + esc(L(er.years)) + '</span></div>' +
      '<p class="era-intro">' + esc(L(er.intro)) + '</p><ol class="events">';
    for (const e of evs) {
      const docs = e.docs.filter(d => D[d]);
      const thumbs = docs.slice(0, 3).map(d => '<img src="' + docImg(d, true) + '" alt="" loading="lazy">').join('') ||
        (e.photos ? e.photos.slice(0, 2).map(ph => '<img src="' + ph.thumb + '" alt="" loading="lazy" referrerpolicy="no-referrer">').join('') : '');
      const ppl = e.people.slice(0, 4).map(id => '<span class="pchip">' + avatar(id) + esc(shortName(id)) + '</span>').join('') +
        (e.people.length > 4 ? '<span class="pchip">+' + (e.people.length - 4) + '</span>' : '');
      const nd = docs.length, np = (e.photos || []).length;
      html += '<li class="ev' + (e.star ? ' star' : '') + '" data-side="' + e.side.join(' ') + '">' +
        '<div class="ev-date">' + esc(L(e.when)) + '</div><span class="ev-dot" aria-hidden="true"></span>' +
        '<button type="button" class="ev-card" data-open="e:' + e.id + '" data-tip="e:' + e.id + '">' +
          '<span class="ev-top"><span class="ev-title">' + esc(L(e.title)) + '</span>' + certBadge(e.c) + '</span>' +
          '<span class="ev-short">' + esc(L(e.short)) + '</span>' +
          '<span class="ev-meta"><span class="ev-people">' + ppl + '</span>' +
          '<span class="ev-docs">' + ICON.doc + esc(nd ? t('docsN')(nd) : t('noDocsShort')) + (np ? ' · ' + esc(t('photosN')(np)) : '') + '</span>' +
          '<span class="ev-more">' + esc(t('more')) + ICON.arrow + '</span>' +
          '<span class="ev-thumbs" aria-hidden="true">' + thumbs + '</span></span>' +
        '</button></li>';
    }
    html += '</ol></section>';
  }
  $('#timeline').innerHTML = html;
}

/* ───────── family tree ───────── */
const TREE = {
  top: [['moise_brener', 'sura_malca'], ['iancu_itic', 'malca'], ['itic_segal', 'ita_segal'], ['avram_goldstein', 'rebeca'], ['eliyahu', 'mariasa']],
  mid: [{c:['fani', 'leib'], kids:['iancu_sulem', 'moise', 'haim_strul'], k:'kidsl', side:'l'},
        {c:['golda_i', 'haim'], kids:['lea_brena', 'iancu_h'], k:'kidsh', side:'y'},
        {c:['refael', 'rachel'], kids:['isac', 'avraham', 'pascu'], k:'kidsy', side:'y', down:'yaakov'},
        {c:['nahman', 'ita'], kids:['avram_g', 'mariesa', 'tony', 'avram_1919', 'yosef'], k:'kidsb', side:'b', down:'betty'},
        {c:['clara', 'meier_aizenfrati'], kids:['ana_aizenfrati'], k:'kidsc', side:'b'},
        {c:['rahel', 'haim_lupu'], kids:[], k:'kidsr', side:'b'}],
  links: [[['moise_brener', 'sura_malca'], ['fani']], [['iancu_itic', 'malca'], ['haim', 'leib', 'refael']], [['itic_segal', 'ita_segal'], ['rachel']],
          [['avram_goldstein', 'rebeca'], ['nahman']], [['eliyahu', 'mariasa'], ['ita', 'clara', 'rahel']]]
};
let treeScale = 1, treeAuto = true;

function pcard(id, size) {
  const p = P[id];
  return '<button type="button" class="pcard ' + p.side + ' ' + size + (p.focus ? ' focus' : '') + '" data-open="p:' + id + '" data-tip="p:' + id + '" data-pid="' + id + '">' +
    avatar(id) + (p.photoUnsure ? '<span class="unsure-photo" title="' + esc(t('photoUnsure')) + '">?</span>' : '') +
    '<span class="nm">' + esc(L(p.name)) + '</span>' +
    '<span class="yrs">' + esc(L(p.years)) + '</span>' +
    (L(p.role) && size !== 'xs' ? '<span class="role">' + esc(L(p.role)) + '</span>' : '') + '</button>';
}
function couple(a, b, size) {
  const m = marriageOf(a);
  const ring = m ? '<button type="button" data-open="e:' + m.id + '" data-tip="e:' + m.id + '" aria-label="' + esc(t('marriage')) + '">' + ICON.ring + '</button><span class="yr">' + esc(m.d.slice(0, 4)) + '</span>'
                 : '<span>' + ICON.ring + '</span>';
  return '<div class="couple" data-couple="' + a + '+' + b + '">' + pcard(a, size) + '<div class="ring">' + ring + '</div>' + pcard(b, size) + '</div>';
}
function renderTree() {
  const st = $('#tree-stage');
  let h = '<svg class="tree-lines" id="tree-lines" aria-hidden="true"></svg>';
  h += '<div class="gen-label">' + esc(t('gen1')) + '</div><div class="trow" data-row="1">' + TREE.top.map(c => couple(c[0], c[1], 'gp')).join('') + '</div>';
  h += '<div class="trow" data-row="2" style="margin-top:3.2rem">' +
    TREE.mid.map(f => '<div class="fam" data-fam="' + f.c.join('+') + '">' + couple(f.c[0], f.c[1], '') +
      (f.kids.length ? '<div class="fam-kids"><p class="fam-kids-h">' + esc(t(f.k)) + '</p><div class="fam-kids-row">' + f.kids.map(k => pcard(k, 'xs')).join('') + '</div></div>' : '') + '</div>').join('') + '</div>';
  h += '<div class="trow" data-row="3" style="margin-top:4.6rem"><div class="focus-row"><span class="gen-label">' + esc(t('gen3')) + '</span>' + couple('yaakov', 'betty', 'focus') +
    '<p class="focus-kids">' + esc(L(P.yaakov.kids)) + '</p></div></div>';
  st.innerHTML = h;
  renderTreeMobile();
  requestAnimationFrame(() => { fitTree(); drawLines(); });
}
function posIn(el, root) {
  let x = 0, y = 0, n = el;
  while (n && n !== root) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
  return {x, y, w:el.offsetWidth, h:el.offsetHeight};
}
function drawLines() {
  const st = $('#tree-stage'), svg = $('#tree-lines');
  if (!st || !svg || !st.offsetWidth) return;
  svg.setAttribute('width', st.offsetWidth); svg.setAttribute('height', st.offsetHeight);
  svg.setAttribute('viewBox', '0 0 ' + st.offsetWidth + ' ' + st.offsetHeight);
  let d = '';
  const card = id => st.querySelector('.pcard[data-pid="' + id + '"]');
  for (const [par, kids] of TREE.links) {
    const cp = st.querySelector('[data-couple="' + par.join('+') + '"]'); if (!cp) continue;
    const ring = cp.querySelector('.ring'); const r = posIn(ring, st), c = posIn(cp, st);
    const x0 = r.x + r.w / 2, y0 = c.y + c.h;
    const tops = kids.map(k => { const p = posIn(card(k), st); return {x:p.x + p.w / 2, y:p.y}; });
    const ymid = y0 + (Math.min(...tops.map(q => q.y)) - y0) / 2;
    d += 'M' + x0 + ' ' + (c.y + c.h / 2 + 18) + 'V' + ymid;
    const xs = tops.map(q => q.x).concat([x0]);
    d += 'M' + Math.min(...xs) + ' ' + ymid + 'H' + Math.max(...xs);
    for (const q of tops) d += 'M' + q.x + ' ' + ymid + 'V' + q.y;
  }
  let dd = '';
  for (const f of TREE.mid) {
    if (!f.down) continue;
    const fam = st.querySelector('[data-fam="' + f.c.join('+') + '"]'); const fp = posIn(fam, st);
    const k = posIn(card(f.down), st);
    const x0 = fp.x + fp.w / 2, y0 = fp.y + fp.h, x1 = k.x + k.w / 2, y1 = k.y;
    const ym = y0 + (y1 - y0) * 0.45;
    dd += 'M' + x0 + ' ' + y0 + 'V' + ym + 'H' + x1 + 'V' + y1;
  }
  svg.innerHTML = '<path d="' + d + '"/><path class="down" d="' + dd + '"/>';
}
function fitTree(force) {
  const sc = $('#tree-scroll'), st = $('#tree-stage');
  if (!sc || !st || !sc.offsetWidth) return;
  if (treeAuto || force) {
    const avail = sc.clientWidth - 32, nat = st.offsetWidth;
    treeScale = Math.max(0.3, Math.min(1, avail / nat));
  }
  const s = treeScale, W = st.offsetWidth, H = st.offsetHeight;
  st.style.transform = 'scale(' + s + ')';
  st.style.marginBottom = ((s - 1) * H) + 'px';
  const extra = Math.max(0, ((sc.clientWidth - 32) - W * s) / 2);
  if (lang === 'he') { st.style.marginRight = extra + 'px'; st.style.marginLeft = ((s - 1) * W) + 'px'; }
  else { st.style.marginLeft = extra + 'px'; st.style.marginRight = ((s - 1) * W) + 'px'; }
  sc.classList.toggle('pannable', sc.scrollWidth > sc.clientWidth + 4);
}
function mperson(id) {
  return '<button type="button" class="mperson" data-open="p:' + id + '">' + avatar(id) +
    '<span><span class="nm">' + esc(L(P[id].name)) + '</span><span class="yrs">' + esc(L(P[id].years)) + '</span></span></button>';
}
function mcouple(a, b) { return '<div class="mcouple">' + mperson(a) + '<span class="amp" aria-hidden="true">⚭</span>' + mperson(b) + '</div>'; }
function mkids(list, k) { return '<div class="mkids"><p class="mkids-h">' + esc(t(k)) + '</p><div class="mkids-list">' + list.map(mperson).join('') + '</div></div>'; }
function renderTreeMobile() {
  const g = (h, inner) => '<section class="mgen"><h3>' + esc(h) + '</h3>' + inner + '</section>';
  const fam = (h, inner) => '<div class="mfam">' + (h ? '<p class="mfam-h">' + esc(h) + '</p>' : '') + inner + '</div>';
  let h = '';
  h += g(t('mFocus'), fam('', mcouple('yaakov', 'betty') + '<p class="kids-note">' + esc(L(P.yaakov.kids)) + '</p>'));
  h += g(t('mYParents'), fam('', mcouple('refael', 'rachel') + mkids(['isac', 'avraham', 'pascu'], 'kidsy')));
  h += g(t('mBParents'), fam('', mcouple('nahman', 'ita') + mkids(['avram_g', 'mariesa', 'tony', 'avram_1919', 'yosef'], 'kidsb')));
  h += g(t('mGrand'), fam(t('mOf')('refael'), mcouple('iancu_itic', 'malca')) + fam(t('mOf')('rachel'), mcouple('itic_segal', 'ita_segal')) +
         fam(t('mOf')('nahman'), mcouple('avram_goldstein', 'rebeca')) + fam(t('mOf')('ita'), mcouple('eliyahu', 'mariasa')));
  h += g(t('mLeib'), fam('', mcouple('leib', 'fani') + mkids(['iancu_sulem', 'moise', 'haim_strul'], 'kidsl')) + fam(t('mBrener'), mcouple('moise_brener', 'sura_malca')));
  h += g(t('mHaim'), fam('', mcouple('haim', 'golda_i') + mkids(['lea_brena', 'iancu_h'], 'kidsh')));
  h += g(t('mClara'), fam('', mcouple('clara', 'meier_aizenfrati') + mkids(['ana_aizenfrati'], 'kidsc')));
  h += g(t('mRahel'), fam('', mcouple('rahel', 'haim_lupu')));
  $('#tree-mobile').innerHTML = h;
}

/* drag the enlarged tree with the mouse */
(function treePan() {
  const sc = $('#tree-scroll'); let drag = null;
  sc.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !sc.classList.contains('pannable') || e.target.closest('button')) return;
    drag = {x:e.clientX, y:e.clientY, sl:sc.scrollLeft, moved:false}; sc.setPointerCapture(e.pointerId); sc.classList.add('panning');
  });
  sc.addEventListener('pointermove', e => {
    if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    sc.scrollLeft = drag.sl - dx; if (Math.abs(dy) > 2) { window.scrollBy(0, -dy); drag.y = e.clientY; }
  });
  const end = () => { drag = null; sc.classList.remove('panning'); };
  sc.addEventListener('pointerup', end); sc.addEventListener('pointercancel', end);
})();

/* ───────── tooltip ───────── */
const tip = $('#tip'); let tipTarget = null, tipTimer = 0;
function tipHtml(key) {
  const [k, id] = key.split(':');
  if (k === 'e') {
    const e = E.find(x => x.id === id); if (!e) return '';
    const d = e.docs.find(x => D[x]);
    const img = d ? '<img src="' + docImg(d, true) + '" alt="">' : (e.photos ? '<img src="' + e.photos[0].thumb + '" alt="" referrerpolicy="no-referrer">' : '');
    return '<div class="tip-when">' + esc(L(e.when)) + '</div><h4>' + esc(L(e.title)) + '</h4><div class="tip-row">' + img + '<p>' + esc(L(e.short)) + '</p></div>' +
      certBadge(e.c) + '<div class="tip-hint">' + ICON.arrow + esc(t('hint')) + '</div>';
  }
  const p = P[id]; if (!p) return '';
  const img = p.photo ? '<img src="' + p.photo + '" alt="">' : '';
  return '<div class="tip-when">' + esc(L(p.years)) + (L(p.role) ? ' · ' + esc(L(p.role)) : '') + '</div><h4>' + esc(L(p.name)) + '</h4><div class="tip-row">' + img + '<p>' + esc(L(p.summary)) + '</p></div>' +
    '<div class="tip-hint">' + ICON.arrow + esc(t('hintP')) + '</div>';
}
function placeTip(x, y) {
  const w = tip.offsetWidth, h = tip.offsetHeight, vw = innerWidth, vh = innerHeight, pad = 14;
  let left = x + 18, top = y + 20;
  if (lang === 'he') left = x - w - 18;
  if (left + w > vw - pad) left = x - w - 18;
  if (left < pad) left = Math.min(vw - w - pad, x + 18);
  if (top + h > vh - pad) top = y - h - 16;
  if (top < pad) top = pad;
  tip.style.left = left + 'px'; tip.style.top = top + 'px';
}
if (canHover) {
  document.addEventListener('mouseover', ev => {
    const el = ev.target.closest('[data-tip]');
    if (!el || el === tipTarget) return;
    if (el.closest('.modal')) return;
    tipTarget = el; clearTimeout(tipTimer);
    tipTimer = setTimeout(() => { tip.innerHTML = tipHtml(el.dataset.tip); tip.hidden = false; placeTip(ev.clientX, ev.clientY); }, 180);
  });
  document.addEventListener('mousemove', ev => { if (!tip.hidden) placeTip(ev.clientX, ev.clientY); });
  document.addEventListener('mouseout', ev => {
    const el = ev.target.closest('[data-tip]');
    if (el && !el.contains(ev.relatedTarget)) { tipTarget = null; clearTimeout(tipTimer); tip.hidden = true; }
  });
  document.addEventListener('scroll', () => { tip.hidden = true; tipTarget = null; }, {passive:true});
}
document.addEventListener('focusin', ev => {
  const el = ev.target.closest('[data-tip]');
  if (!el || !canHover || el.closest('.modal')) return;
  tip.innerHTML = tipHtml(el.dataset.tip); tip.hidden = false;
  const r = el.getBoundingClientRect(); placeTip(lang === 'he' ? r.left : r.right, r.top + 10);
});
document.addEventListener('focusout', () => { tip.hidden = true; });

/* ───────── routing ───────── */
function hashFor(st) {
  let h = '#/' + st.view;
  if (st.modal) h += '/' + st.modal.k + '/' + st.modal.id;
  if (st.modal && st.viewer != null) h += '/v/' + st.viewer;
  return h;
}
function parseHash() {
  const parts = decodeURIComponent(location.hash.replace(/^#\/?/, '')).split('/');
  const st = {view: parts[0] === 'tree' ? 'tree' : 'timeline', modal:null, viewer:null};
  if ((parts[1] === 'e' && E.some(e => e.id === parts[2])) || (parts[1] === 'p' && P[parts[2]])) st.modal = {k:parts[1], id:parts[2]};
  if (st.modal && parts[3] === 'v' && parts[4] != null) st.viewer = parts[4];
  return st;
}
function go(st, replace) {
  const h = hashFor(st);
  if (replace) history.replaceState(null, '', h); else { history.pushState(null, '', h); pushed++; }
  route();
}
function route() {
  const st = parseHash();
  setView(st.view);
  if (st.modal) {
    const same = current.modal && current.modal.k === st.modal.k && current.modal.id === st.modal.id;
    current.modal = st.modal;
    if (!same || $('#modal').hidden) openModalUI();
  } else if (current.modal) { current.modal = null; closeModalUI(); }
  if (st.viewer != null && current.modal) { current.viewer = st.viewer; openViewerUI(); }
  else if (current.viewer != null) { current.viewer = null; closeViewerUI(); }
}
window.addEventListener('popstate', () => { pushed = Math.max(0, pushed - 1); route(); });
function back(fallback) {
  if (pushed > 0) history.back();
  else go(fallback, true);
}

/* ───────── view switching ───────── */
function setView(v) {
  if (current.view === v && document.body.dataset.view === v) return;
  current.view = v; document.body.dataset.view = v;
  $('#view-timeline').hidden = v !== 'timeline';
  $('#view-tree').hidden = v !== 'tree';
  $$('.tab').forEach(b => { b.setAttribute('aria-selected', String(b.dataset.view === v)); b.setAttribute('role', 'tab'); });
  if (v === 'tree') requestAnimationFrame(() => { fitTree(); drawLines(); });
}

/* ───────── modal ───────── */
let lastFocus = null;
function openModalUI() {
  if ($('#modal').hidden) lastFocus = document.activeElement;
  tip.hidden = true;
  renderModal(current.modal);
  $('#modal').hidden = false; document.body.style.overflow = 'hidden'; document.body.classList.add('modal-open');
  const box = $('.modal-box'); box.scrollTop = 0; box.focus({preventScroll:true});
}
function closeModalUI() {
  $('#modal').hidden = true; document.body.style.overflow = ''; document.body.classList.remove('modal-open');
  if (lastFocus && document.contains(lastFocus)) lastFocus.focus({preventScroll:true});
}
function renderModal(m) {
  if (m.k === 'e') renderEvent(m.id); else renderPerson(m.id);
  $('.modal-box').scrollTop = 0;
}
/* the transcription of a document: the original, and its translation into the language of the page */
function trText(s, orig) {
  if (orig && lang === 'he') s = s.replace(/\[([^\]]+)\]/g, (m, x) => TRN[x] ? '[' + TRN[x] + ']' : m);
  return s.split('\n').map(p => '<p>' + esc(p).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\[[^\]]*\]/g, m => '<i class="ed"><bdi>' + m + '</bdi></i>') + '</p>').join('');
}
function trBody(id) {
  const r = TR[id], tr = r.l !== lang ? r[lang] : '';
  const block = (label, text, l, orig) => '<div class="tr-b"><span class="tr-l">' + esc(label) + '</span><div class="tr-t' + (text.length / text.split('\n').length < 60 ? ' tight' : '') + '" lang="' + l + '" dir="' + (l === 'he' ? 'rtl' : 'ltr') + '">' + trText(text, orig) + '</div></div>';
  return '<div class="tr-cols' + (tr ? '' : ' one') + '">' + block(t('trOrig') + ' – ' + t('trLang')[r.l], r.o, r.l, true) + (tr ? block(t('trTrans'), tr, lang) : '') + '</div>' +
    (r.n ? '<p class="tr-n">' + esc(L(r.n)) + '</p>' : '') + (/\(\?\)|\[/.test(r.o + tr) ? '<p class="tr-n">' + esc(t('trNote')) + '</p>' : '');
}
const trHead = id => t(TR[id].l !== lang ? 'trH' : 'trHo');
function trDetails(id) {
  const r = TR[id]; if (!r) return '';
  return '<details class="tr"' + (r.op || r.o.length < 700 ? ' open' : '') + '><summary>' + ICON.book + '<span>' + esc(trHead(id)) + '</span></summary>' + trBody(id) + '</details>';
}
function docCard(id, i) {
  const d = D[id]; const wide = SZ[id] && SZ[id][0] > SZ[id][1] * 1.15;
  return '<article class="doc' + (wide ? ' wide' : '') + '">' +
    '<button type="button" class="doc-thumb" data-view-doc="' + i + '" aria-label="' + esc(t('zoomHint') + ': ' + L(d.title)) + '"><img src="' + docImg(id, true) + '" alt="" loading="lazy"><span class="zoom-hint">' + ICON.zoom + esc(t('zoomHint')) + '</span></button>' +
    '<div><h4>' + esc(L(d.title)) + '</h4><p class="src">' + esc(L(d.source)) + '</p>' +
    '<span class="lbl">' + esc(t('what')) + '</span><p class="txt">' + L(d.what) + '</p>' +
    '<span class="lbl">' + esc(t('why')) + '</span><p class="txt">' + L(d.why) + '</p></div>' + trDetails(id) + '</article>';
}
function personBtn(id, sub) {
  return '<button type="button" class="pbtn" data-open="p:' + id + '">' + avatar(id) + '<span class="pb-t">' + esc(L(P[id].name)) +
    '<small>' + esc(sub || L(P[id].years)) + '</small></span></button>';
}
let viewerList = [];
function renderEvent(id) {
  const i = E.findIndex(e => e.id === id), e = E[i], er = ERAS.find(x => x.id === e.era);
  $('#modal-kicker').textContent = L(er.title) + ' · ' + L(er.years);
  const docs = e.docs.filter(d => D[d]);
  viewerList = docs.map(d => ({k:'d', id:d})).concat((e.photos || []).map((ph, j) => ({k:'ph', ph, id:'ph' + j})));
  let h = '<div class="m-hero"><div><div class="m-when">' + esc(L(e.when)) + '</div><h2 class="m-title" id="modal-title">' + esc(L(e.title)) + '</h2>' +
    '<div class="m-tags">' + certBadge(e.c) + e.side.map(s => '<span class="side-tag ' + s + '">' + esc(T[lang].side[s]) + '</span>').join('') + '</div></div></div>';
  h += '<div class="m-story">' + L(e.story) + '</div>';
  if (e.quote) h += '<blockquote class="quote">' + esc(L(e.quote)) + '<cite>' + esc(t('memoir')) + ' – ' + esc(L(e.quote.src)) + '</cite></blockquote>';
  h += '<div class="how ' + e.c + '"><h3>' + esc(t('howH')) + ' ' + certBadge(e.c) + '</h3><p>' + esc(L(e.how)) + '</p></div>';
  if (e.people.length) h += '<section class="m-section"><h3>' + ICON.people + esc(t('peopleH')) + '</h3><div class="people-row">' + e.people.map(p => personBtn(p, L(P[p].role) || L(P[p].years))).join('') + '</div></section>';
  h += '<section class="m-section"><h3>' + ICON.doc + esc(t('docsH')) + '</h3>' + (docs.length ? '<p class="lead">' + esc(t('docsLead')) + '</p><div class="docs">' + docs.map((d, j) => docCard(d, j)).join('') + '</div>' : '<p class="empty">' + esc(t('noDocs')) + '</p>') + '</section>';
  if (e.photos) h += '<section class="m-section"><h3>' + ICON.photo + esc(t('photosH')) + '</h3><p class="lead">' + esc(t('photosLead')) + '</p><div class="photos">' +
    e.photos.map((ph, j) => '<figure class="photo"><button type="button" data-view-doc="' + (docs.length + j) + '" aria-label="' + esc(t('zoomHint') + ': ' + L(ph.cap)) + '"><img src="' + ph.thumb + '" alt="" loading="lazy" referrerpolicy="no-referrer"></button><figcaption>' + esc(L(ph.cap)) +
      '<span class="credit"><a href="' + L(ph.page) + '" target="_blank" rel="noopener">' + esc(L(ph.credit)) + '</a></span></figcaption></figure>').join('') + '</div></section>';
  if (e.links && e.links.length) h += '<section class="m-section"><h3>' + ICON.link + esc(t('linksH')) + '</h3><ul class="links">' +
    e.links.map(l => '<li><a href="' + esc(L(l.u)) + '" target="_blank" rel="noopener">' + ICON.ext + esc(L(l.t) || l.t.en) + '</a></li>').join('') + '</ul></section>';
  const prev = E[i - 1], next = E[i + 1];
  h += '<nav class="m-nav">' + (prev ? '<button type="button" data-open="e:' + prev.id + '" data-replace><svg class="flip" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span><small>' + esc(t('prevEv')) + ' · ' + esc(L(prev.when)) + '</small>' + esc(L(prev.title)) + '</span></button>' : '<span></span>') +
    (next ? '<button type="button" data-open="e:' + next.id + '" data-replace><span><small>' + esc(t('nextEv')) + ' · ' + esc(L(next.when)) + '</small>' + esc(L(next.title)) + '</span><svg class="flip" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>' : '<span></span>') + '</nav>';
  $('#modal-body').innerHTML = h;
}
function renderPerson(id) {
  const p = P[id];
  $('#modal-kicker').textContent = T[lang].side[p.side];
  const docs = (p.docs || []).filter(d => D[d]);
  viewerList = docs.map(d => ({k:'d', id:d}));
  const photo = p.photo ? '<span class="av photo ' + p.side + '"><img src="' + p.photo + '" alt=""></span>' : avatar(id);
  let h = '<div class="m-hero">' + photo + '<div><div class="m-when">' + esc(L(p.years)) + (L(p.role) ? ' · ' + esc(L(p.role)) : '') + '</div>' +
    '<h2 class="m-title" id="modal-title">' + esc(L(p.name)) + '</h2><p class="m-sub"><b>' + esc(t('alsoH')) + ':</b> ' + esc(L(p.also)) + '</p>' +
    (p.photoNote ? '<p class="m-sub">' + (p.photoUnsure ? certBadge('unsure') + ' ' : '') + esc(L(p.photoNote)) + '</p>' : '') + '</div></div>';
  h += '<div class="m-story">' + L(p.story) + '</div>';
  if (p.facts && p.facts.length) h += '<section class="m-section"><h3>' + ICON.list + esc(t('factsH')) + '</h3><ul class="facts">' + p.facts.map(f =>
    '<li class="fact">' + certDot(f.c) + '<div><div class="ftxt">' + esc(L(f)) + ' <span class="cert ' + f.c + '" style="margin-inline-start:.3rem">' + esc(T[lang].cert[f.c]) + '</span></div>' +
    (f.d.length ? '<div class="fdocs">' + f.d.map(d => '<button type="button" class="dlink" data-view-docid="' + d + '">' + ICON.doc + esc(L(D[d].title)) + '</button>').join('') + '</div>' : '') + '</div></li>').join('') + '</ul></section>';
  const fam = [];
  if (p.parents) fam.push(['parents', p.parents]);
  if (p.spouse) fam.push([p.g === 'm' ? 'spouseM' : 'spouseF', [p.spouse]]);
  const sib = siblingsOf(id); if (sib.length) fam.push(['siblings', sib]);
  const ch = childrenOf(id); if (ch.length) fam.push(['children', ch]);
  if (fam.length || p.kids) h += '<section class="m-section"><h3>' + ICON.people + esc(t('familyH')) + '</h3>' + fam.map(([k, ids]) =>
    '<p style="margin:.4rem 0 .35rem;font-weight:800;color:var(--muted)">' + esc(t(k)) + '</p><div class="people-row">' + ids.map(x => personBtn(x)).join('') + '</div>').join('') +
    (p.kids ? '<p class="kids-note">' + esc(L(p.kids)) + '</p>' : '') + '</section>';
  const evs = eventsOf(id);
  if (evs.length) h += '<section class="m-section"><h3>' + ICON.cal + esc(t(p.g === 'f' ? 'eventsHf' : 'eventsH')) + '</h3><ul class="evlist">' + evs.map(e =>
    '<li><button type="button" class="evlink" data-open="e:' + e.id + '"><span class="d">' + esc(L(e.when)) + '</span><span class="t">' + esc(L(e.title)) + '</span>' + certBadge(e.c) + '</button></li>').join('') + '</ul></section>';
  h += '<section class="m-section"><h3>' + ICON.doc + esc(t('docsH')) + '</h3>' + (docs.length ? '<p class="lead">' + esc(t('docsLead')) + '</p><div class="docs">' + docs.map((d, j) => docCard(d, j)).join('') + '</div>' : '<p class="empty">' + esc(t('noDocsP')) + '</p>') + '</section>';
  $('#modal-body').innerHTML = h;
}

/* ───────── viewer ───────── */
const V = {s:1, x:0, y:0, w:0, h:0, fit:1};
function viewerIndex() {
  if (current.viewer == null) return -1;
  return viewerList.findIndex(it => it.id === current.viewer);
}
function openViewerUI() {
  if (!viewerList.length) renderModal(current.modal);
  $('#viewer').hidden = false; tip.hidden = true;
  showViewerItem();
  $('[data-vclose]').focus({preventScroll:true});
}
function closeViewerUI() { $('#viewer').hidden = true; }
function showViewerItem() {
  let i = viewerIndex();
  if (i < 0 && D[current.viewer]) { viewerList.push({k:'d', id:current.viewer}); i = viewerList.length - 1; }
  if (i < 0) return;
  const it = viewerList[i], img = $('#viewer-img'), info = $('#viewer-info');
  let src, html;
  if (it.k === 'd') {
    const d = D[it.id]; src = docImg(it.id, false);
    const sz = SZ[it.id] || [1000, 1400]; V.w = sz[0]; V.h = sz[1];
    html = '<p class="viewer-count">' + esc(t('ofN')(i + 1, viewerList.length)) + '</p><h2 id="viewer-title">' + esc(L(d.title)) + '</h2><p class="src">' + esc(L(d.source)) + '</p>' +
      '<span class="lbl">' + esc(t('what')) + '</span><p>' + L(d.what) + '</p><span class="lbl">' + esc(t('why')) + '</span><p>' + L(d.why) + '</p>' +
      (TR[it.id] ? '<section class="tr"><h3>' + esc(trHead(it.id)) + '</h3>' + trBody(it.id) + '</section>' : '');
    img.removeAttribute('referrerpolicy');
  } else {
    src = it.ph.img; V.w = 0; V.h = 0;
    html = '<p class="viewer-count">' + esc(t('photoOf')(i + 1, viewerList.length)) + '</p><h2 id="viewer-title">' + esc(L(it.ph.cap)) + '</h2><p class="src"><a href="' + L(it.ph.page) + '" target="_blank" rel="noopener">' + esc(L(it.ph.credit)) + '</a></p>';
    img.setAttribute('referrerpolicy', 'no-referrer');
  }
  info.innerHTML = html; info.scrollTop = 0;
  $('[data-vnav="prev"]').disabled = i === 0;
  $('[data-vnav="next"]').disabled = i === viewerList.length - 1;
  img.style.opacity = '0';
  img.onload = () => { if (!V.w) { V.w = img.naturalWidth; V.h = img.naturalHeight; } img.style.width = V.w + 'px'; img.style.height = V.h + 'px'; vFit(); img.style.opacity = '1'; };
  if (img.getAttribute('src') !== src) img.src = src; else if (img.complete) img.onload();
}
function vApply() { $('#viewer-img').style.transform = 'translate(' + V.x + 'px,' + V.y + 'px) scale(' + V.s + ')'; }
function vFit() {
  const st = $('#viewer-stage'), W = st.clientWidth, H = st.clientHeight;
  if (!V.w) return;
  V.fit = Math.min(W / V.w, H / V.h) * 0.96; V.s = V.fit;
  V.x = (W - V.w * V.s) / 2; V.y = (H - V.h * V.s) / 2; vApply();
}
function vZoom(f, cx, cy) {
  const st = $('#viewer-stage');
  if (cx == null) { cx = st.clientWidth / 2; cy = st.clientHeight / 2; }
  const ns = Math.max(V.fit * 0.8, Math.min(V.fit * 8, V.s * f));
  V.x = cx - (cx - V.x) * (ns / V.s); V.y = cy - (cy - V.y) * (ns / V.s); V.s = ns; vApply();
}
(function viewerGestures() {
  const st = $('#viewer-stage'); const pts = new Map(); let last = null, pinch = null;
  st.addEventListener('pointerdown', e => { st.setPointerCapture(e.pointerId); pts.set(e.pointerId, {x:e.clientX, y:e.clientY}); st.classList.add('dragging');
    if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = {d:Math.hypot(a.x - b.x, a.y - b.y), s:V.s}; } else last = {x:e.clientX, y:e.clientY}; });
  st.addEventListener('pointermove', e => {
    if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, {x:e.clientX, y:e.clientY});
    const r = st.getBoundingClientRect();
    if (pts.size === 2 && pinch) { const [a, b] = [...pts.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); vZoom((pinch.s * d / pinch.d) / V.s, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top); return; }
    if (last) { V.x += e.clientX - last.x; V.y += e.clientY - last.y; last = {x:e.clientX, y:e.clientY}; vApply(); } });
  const up = e => { pts.delete(e.pointerId); if (pts.size < 2) pinch = null; if (!pts.size) { last = null; st.classList.remove('dragging'); } else { const v = [...pts.values()][0]; last = {x:v.x, y:v.y}; } };
  st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up);
  st.addEventListener('wheel', e => { e.preventDefault(); const r = st.getBoundingClientRect(); vZoom(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX - r.left, e.clientY - r.top); }, {passive:false});
  st.addEventListener('dblclick', e => { const r = st.getBoundingClientRect(); if (V.s > V.fit * 1.5) vFit(); else vZoom(2.2, e.clientX - r.left, e.clientY - r.top); });
})();
function viewerGo(delta) {
  const i = viewerIndex() + delta; if (i < 0 || i >= viewerList.length) return;
  current.viewer = viewerList[i].id; history.replaceState(null, '', hashFor({view:current.view, modal:current.modal, viewer:current.viewer})); showViewerItem();
}

/* ───────── clicks & keys ───────── */
document.addEventListener('click', ev => {
  const lb = ev.target.closest('.lang-btn'); if (lb) { if (lb.dataset.lang !== lang) { lang = lb.dataset.lang; applyLang(); } return; }
  const fb2 = ev.target.closest('.fs-btn'); if (fb2) { fsLevel = Math.max(0, Math.min(FS.length - 1, fsLevel + (+fb2.dataset.fs))); applyFs(); return; }
  if (ev.target.closest('[data-print]')) { window.print(); return; }
  const tab = ev.target.closest('.tab'); if (tab) { go({view:tab.dataset.view, modal:null, viewer:null}, true); scrollToView(); return; }
  const fb = ev.target.closest('[data-filter]'); if (fb) { filter = fb.dataset.filter; renderFilters(); renderTimeline(); return; }
  const era = ev.target.closest('[data-era]'); if (era) { const s = $('#era-' + era.dataset.era); if (s) window.scrollTo({top:s.getBoundingClientRect().top + scrollY - ($('.topbar').offsetHeight + $('.tl-tools').offsetHeight + 10), behavior:'smooth'}); return; }
  const vd = ev.target.closest('[data-view-doc]'); if (vd) { const it = viewerList[+vd.dataset.viewDoc]; if (it) go({view:current.view, modal:current.modal, viewer:it.id}); return; }
  const vdi = ev.target.closest('[data-view-docid]'); if (vdi) { go({view:current.view, modal:current.modal, viewer:vdi.dataset.viewDocid}); return; }
  const op = ev.target.closest('[data-open]');
  if (op) { const [k, id] = op.dataset.open.split(':'); tip.hidden = true; go({view:current.view, modal:{k, id}, viewer:null}, op.hasAttribute('data-replace') && current.modal); return; }
  if (ev.target.closest('[data-close]')) { back({view:current.view, modal:null, viewer:null}); return; }
  if (ev.target.closest('[data-vclose]')) { back({view:current.view, modal:current.modal, viewer:null}); return; }
  const vn = ev.target.closest('[data-vnav]'); if (vn) { viewerGo(vn.dataset.vnav === 'next' ? 1 : -1); return; }
  const vz = ev.target.closest('[data-vzoom]'); if (vz) { const z = vz.dataset.vzoom; if (z === 'fit') vFit(); else vZoom(z === 'in' ? 1.4 : 1 / 1.4); return; }
  const tz = ev.target.closest('[data-zoom]'); if (tz) { const z = tz.dataset.zoom; treeAuto = z === 'fit'; if (z === 'in') treeScale = Math.min(1.4, treeScale + 0.12); if (z === 'out') treeScale = Math.max(0.5, treeScale - 0.12); fitTree(z === 'fit'); drawLines(); return; }
});
document.addEventListener('keydown', ev => {
  if (!$('#viewer').hidden) {
    if (ev.key === 'Escape') { ev.preventDefault(); back({view:current.view, modal:current.modal, viewer:null}); }
    else if (ev.key === 'ArrowLeft') viewerGo(lang === 'he' ? 1 : -1);
    else if (ev.key === 'ArrowRight') viewerGo(lang === 'he' ? -1 : 1);
    else if (ev.key === '+' || ev.key === '=') vZoom(1.3); else if (ev.key === '-') vZoom(1 / 1.3);
    return;
  }
  if (!$('#modal').hidden) {
    if (ev.key === 'Escape') { ev.preventDefault(); back({view:current.view, modal:null, viewer:null}); return; }
    if (ev.key === 'Tab') {
      const f = $$('.modal-box button, .modal-box a[href], .modal-box [tabindex]:not([tabindex="-1"])').filter(x => x.offsetParent);
      if (!f.length) return; const first = f[0], lastEl = f[f.length - 1];
      if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); lastEl.focus(); }
      else if (!ev.shiftKey && document.activeElement === lastEl) { ev.preventDefault(); first.focus(); }
    }
  }
});

/* ───────── layout ───────── */
function scrollToView() {
  const sec = $(current.view === 'tree' ? '#view-tree' : '#view-timeline');
  const sticky = getComputedStyle($('.topbar')).position === 'sticky' ? $('.topbar').offsetHeight : 0;
  requestAnimationFrame(() => window.scrollTo({top:Math.max(0, sec.getBoundingClientRect().top + scrollY - sticky - 8), behavior:'smooth'}));
}
function measureTop() { document.documentElement.style.setProperty('--top', $('.topbar').offsetHeight + 'px'); }
let rz = 0;
window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { measureTop(); fitTree(); drawLines(); if (!$('#viewer').hidden) vFit(); }, 120); });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { measureTop(); fitTree(); drawLines(); });

/* ───────── compact header after scrolling (desktop) ───────── */
let compact = false;
window.addEventListener('scroll', () => {
  const want = compact ? scrollY > 40 : scrollY > 160;
  if (want !== compact) { compact = want; document.body.classList.toggle('compact', compact); measureTop(); }
}, {passive:true});

/* ───────── back to top ───────── */
const topBtn = document.createElement('button');
topBtn.type = 'button'; topBtn.className = 'to-top'; topBtn.hidden = true;
topBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg><span></span>';
document.body.appendChild(topBtn);
topBtn.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
window.addEventListener('scroll', () => { topBtn.hidden = scrollY < 900 || !$('#modal').hidden; topBtn.querySelector('span').textContent = lang === 'he' ? 'למעלה' : 'Top'; }, {passive:true});

/* ───────── start ───────── */
applyFs();
applyLang();
if (!/^#\//.test(location.hash)) history.replaceState(null, '', '#/timeline');
route();
})();
