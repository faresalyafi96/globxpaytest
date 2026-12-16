/* ============================================================================
   GlobXpay Knowledge Base — منطق التطبيق
   لا يوجد أي كود متعلق بالمساعد الذكي أو المحادثة.
   ============================================================================ */
'use strict';

const $  = id => document.getElementById(id);
const el = sel => document.querySelector(sel);

/* ============================== الحالة واللغة ============================== */
const LS = { lang: 'gxkb:lang', recent: 'gxkb:recent', views: 'gxkb:views', collapsed: 'gxkb:collapsed', theme: 'gxkb:theme', navOpen: 'gxkb:navOpen' };

function store(key, fallback) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch { return fallback; }
}
function save(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch { /* التخزين غير متاح */ }
}

let lang = store(LS.lang, 'ar');
if (!I18N[lang]) lang = 'ar';
let t = I18N[lang];

function applyLang() {
    t = I18N[lang];
    if (typeof buildIndex === 'function') buildIndex();
    document.documentElement.lang = t.lang;
    document.documentElement.dir = t.dir;
    save(LS.lang, lang);
    renderShell();
    route();
}

function toggleLang() {
    lang = lang === 'ar' ? 'en' : 'ar';
    applyLang();
}

/* ================================ الثيم ================================ */
/* يبدأ من تفضيل النظام ما لم يكن المستخدم قد اختار يدوياً */
let theme = store(LS.theme, null) ||
    (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

function applyTheme() {
    document.documentElement.setAttribute('data-theme', theme);
    const label = theme === 'dark' ? t.themeLight : t.themeDark;
    const btn = $('themeBtn');
    if (btn) { btn.setAttribute('aria-label', label); btn.title = label; }
}

function toggleTheme() {
    theme = theme === 'dark' ? 'light' : 'dark';
    save(LS.theme, theme);
    applyTheme();
}

/* ================================ أدوات ================================ */
function esc(s) {
    return String(s)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

/* تطبيع عربي: يوحّد الألف والتاء المربوطة ويحذف التشكيل — يحسّن البحث الجزئي */
function norm(s) {
    return String(s).toLowerCase()
        .replace(/[\u064B-\u0652\u0640]/g, '')
        .replace(/[أإآٱ]/g, 'ا')
        .replace(/ى/g, 'ي')
        .replace(/ة/g, 'ه')
        .replace(/[ؤئ]/g, 'ء')
        .replace(/[\u0660-\u0669]/g, d => String(d.charCodeAt(0) - 0x0660))   /* ٠-٩ → 0-9 */
        .replace(/[\u06F0-\u06F9]/g, d => String(d.charCodeAt(0) - 0x06F0))
        .replace(/\s+/g, ' ')
        .trim();
}

const ICON = {
    home:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11l9-8 9 8M5 10v10h14V10" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    faq:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 .3c0 1.7-2.5 2-2.5 3.7M12 17h.01" stroke-linecap="round"/></svg>',
    contact: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a1 1 0 01-1 1A16 16 0 014 5a1 1 0 011-1z" stroke-linejoin="round"/></svg>',
    mail:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6" stroke-linecap="round"/></svg>',
    search:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3" stroke-linecap="round"/></svg>',
    chev:    '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    sep:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    down:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 19h16" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    link:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 007.5.5l2-2a5 5 0 00-7-7l-1 1M14 11a5 5 0 00-7.5-.5l-2 2a5 5 0 007 7l1-1" stroke-linecap="round"/></svg>',
    clock:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2" stroke-linecap="round"/></svg>',
    star:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l2.6 5.8 6.4.7-4.8 4.2 1.4 6.3L12 16.8 6.4 20l1.4-6.3L3 9.5l6.4-.7L12 3z" stroke-linejoin="round"/></svg>',
    globe:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 010 18a15 15 0 010-18z"/></svg>',
    menu:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16" stroke-linecap="round"/></svg>',
    x:       '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12" stroke-linecap="round"/></svg>',
    panel:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/></svg>',
    doc:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8l-5-5z" stroke-linejoin="round"/><path d="M14 3v5h5M9 13h6M9 17h4" stroke-linecap="round"/></svg>',
    eye:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" stroke-linejoin="round"/><circle cx="12" cy="12" r="3"/></svg>',
    ext:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    lock:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3" stroke-linecap="round"/></svg>',
    alert:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l10 18H2L12 3z" stroke-linejoin="round"/><path d="M12 10v5M12 18h.01" stroke-linecap="round"/></svg>',
    steps:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" stroke-linecap="round"/></svg>'
};


/* ======================== المحتوى حسب اللغة ========================
   يعيد النسخة الإنجليزية إن وُجدت، وإلا يرجع للعربية تلقائياً. */
function aTitle(a) {
    if (lang === 'en') {
        if (typeof ARTICLES_EN !== 'undefined' && ARTICLES_EN[a.id]) return ARTICLES_EN[a.id].title;
        if (a.category === 'forms' && typeof FORMS_EN !== 'undefined' && FORMS_EN[a.title]) return FORMS_EN[a.title];
    }
    return a.title;
}

function aContent(a) {
    if (lang === 'en' && typeof ARTICLES_EN !== 'undefined' && ARTICLES_EN[a.id]) return ARTICLES_EN[a.id].content;
    return a.content;
}

function aSteps(a) {
    if (a.overridden) return a.steps || [];      /* نص عُدّل من لوحة الإدارة */
    if (lang === 'en' && a.category === 'customerInfo' &&
        typeof CUSTOMER_INFO_STEPS_EN !== 'undefined' &&
        CUSTOMER_INFO_STEPS_EN[a.id]) {
        return CUSTOMER_INFO_STEPS_EN[a.id];
    }
    if (lang === 'en' && a.category === 'forms' && typeof FORM_STEPS_EN !== 'undefined') {
        if (a.file && FORM_STEPS_EN[a.file]) return FORM_STEPS_EN[a.file];
    }
    return a.steps || [];
}

/* مقدمة تُعرض فوق خطوات المقال */
function aIntro(a) {
    if (a.overridden) return '';
    if (lang === 'en' && typeof CUSTOMER_INFO_INTRO_EN !== 'undefined' && CUSTOMER_INFO_INTRO_EN[a.id]) {
        return CUSTOMER_INFO_INTRO_EN[a.id];
    }
    return a.intro || '';
}

/* ملاحظات تُعرض تحت خطوات المقال */
function aNotes(a) {
    if (a.overridden) return '';
    if (lang === 'en' && typeof CUSTOMER_INFO_NOTES_EN !== 'undefined' && CUSTOMER_INFO_NOTES_EN[a.id]) {
        return CUSTOMER_INFO_NOTES_EN[a.id];
    }
    return a.notes || '';
}

function aSummary(a) {
    if (lang === 'en' && a.summaryEn) return a.summaryEn;
    const c = aContent(a);
    if (c === a.content) return a.summary;
    const clean = String(c).split('\n')
        .filter(l => !/^\s*\|.*\|\s*$/.test(l))
        .join(' ').replace(/\s+/g, ' ').trim();
    const cut = clean.slice(0, 130);
    return clean.length > 130 ? cut.slice(0, cut.lastIndexOf(' ')) + '\u2026' : clean;
}

function cTitle(c) {
    if (lang === 'en' && typeof CATEGORIES_EN !== 'undefined' && CATEGORIES_EN[c.id]) return CATEGORIES_EN[c.id].title;
    return c.title;
}

function cDesc(c) {
    if (lang === 'en' && typeof CATEGORIES_EN !== 'undefined' && CATEGORIES_EN[c.id]) return CATEGORIES_EN[c.id].description;
    return c.description;
}

/* ============================== واجهة الهيكل ============================== */
function renderShell() {
    /* القائمة الجانبية: الرئيسية، المستندات، الأسئلة الشائعة، ثم الأقسام الرئيسية قابلة للطي */
    const count = id => ARTICLES.filter(a => a.category === id).length;
    const openSet = new Set(store(LS.navOpen, []));
    const catLink = c => `<a class="nav-link nav-sub" href="#/category/${c.id}" data-nav="category/${c.id}">
            <span>${esc(cTitle(c))}</span><span class="nav-count">${count(c.id)}</span></a>`;

    const groups = SECTION_LIST.filter(s => !s.nav).map(s => {
        const open = openSet.has(s.id);
        return `<div class="nav-sec${open ? ' open' : ''}" data-sec="${s.id}">
            <button type="button" class="nav-link nav-sec-btn" aria-expanded="${open}" aria-controls="navsec-${s.id}"
                    data-secbtn="${s.id}" title="${esc(tx(s.title))}" onclick="toggleNavSec('${s.id}')">
                ${s.icon}<span>${esc(tx(s.title))}</span>${ICON.chev}
            </button>
            <div class="nav-sec-body" id="navsec-${s.id}">
                ${s.cats.length > 1 ? `<a class="nav-link nav-sub nav-sub-all" href="#/section/${s.id}" data-nav="section/${s.id}"><span>${esc(t.sectionAll)}</span></a>` : ''}
                ${s.cats.map(id => catLink(CATEGORY_BY_ID[id])).join('')}
            </div>
        </div>`;
    }).join('');

    $('sidebarNav').innerHTML = `
        <a class="nav-link" href="#/" data-nav="home">${ICON.home}<span>${esc(t.navHome)}</span></a>
        <a class="nav-link" href="#/documents" data-nav="documents">${ICON.doc}<span>${esc(t.navDocs)}</span><span class="nav-count">${DOCUMENTS.length}</span></a>
        <a class="nav-link" href="#/faq" data-nav="faq">${ICON.faq}<span>${esc(t.navFaq)}</span><span class="nav-count">${FAQS.length}</span></a>
        ${typeof SOP_MODULES !== 'undefined' && SOP_MODULES.length ? `<a class="nav-link" href="#/sop" data-nav="sop" title="${esc(tx(SOP_GUIDE.title))}">${SOP_GUIDE.icon}<span>${esc(tx(SOP_GUIDE.title))}</span><span class="nav-count">${SOP_MODULES.filter(m => m.num).length}</span></a>` : ''}
        <p class="nav-group-label">${esc(t.navSections)}</p>
        ${groups}
    `;

    $('brandName').textContent = t.brand;
    $('brandSub').textContent = t.brandSub;
    $('langLabel').textContent = t.langLabel;
    $('langBtn').setAttribute('aria-label', t.langLabel);
    $('menuBtn').setAttribute('aria-label', t.openMenu);
    $('collapseLabel').textContent = document.body.classList.contains('collapsed') ? t.expand : t.collapse;
    $('skipLink').textContent = t.skipToContent;
    const ms = $('mobileSearchBtn');
    if (ms) { ms.setAttribute('aria-label', t.searchShort); ms.title = t.searchShort; }

    const q = $('q');
    q.placeholder = t.searchPlaceholder;
    q.setAttribute('aria-label', t.searchAria);
    $('qClear').setAttribute('aria-label', t.clearSearch);

    applyTheme();

    $('footCo').textContent = t.footerCo;
    $('footLicense').textContent = t.footerLicense;
    renderPreviewBanner();
}

/* فتح/طي قسم في القائمة الجانبية — في الوضع المطوي يفتح صفحة القسم */
function toggleNavSec(id) {
    if (document.body.classList.contains('collapsed') && window.innerWidth > 1023) {
        location.hash = '#/section/' + id;
        return;
    }
    const box = document.querySelector(`.nav-sec[data-sec="${id}"]`);
    if (!box) return;
    const open = box.classList.toggle('open');
    box.querySelector('.nav-sec-btn').setAttribute('aria-expanded', String(open));
    const set = new Set(store(LS.navOpen, []));
    open ? set.add(id) : set.delete(id);
    save(LS.navOpen, [...set]);
}

/* شريط وضع المعاينة (تعديلات الإدارة غير المنشورة) */
function renderPreviewBanner() {
    let bar = $('previewBar');
    if (typeof KB_PREVIEW === 'undefined' || !KB_PREVIEW) { if (bar) bar.remove(); return; }
    if (!bar) {
        bar = document.createElement('div');
        bar.id = 'previewBar';
        bar.className = 'preview-bar';
        document.body.prepend(bar);
    }
    bar.innerHTML = `<span>${esc(t.previewBanner)}</span><button type="button" class="btn btn-sm" onclick="exitPreview()">${esc(t.exitPreview)}</button>`;
}
function exitPreview() {
    try { localStorage.removeItem('gxkb:preview'); } catch { /* */ }
    location.reload();
}

function markActiveNav(key) {
    /* القسم الذي يحتوي الصفحة الحالية يُفتح ويُميَّز */
    let secId = '';
    if (key.startsWith('section/')) secId = key.slice(8);
    else if (key.startsWith('category/')) secId = (CAT_SECTION[key.slice(9)] || {}).id || '';
    /* قسم له صفحته الخاصة (مثل دليل SOP) يُميَّز رابطه في القائمة */
    const alias = ((SECTION_LIST.find(s => s.id === secId) || {}).nav) || '';
    document.querySelectorAll('[data-nav]').forEach(a => {
        const on = a.dataset.nav === key || (!!alias && a.dataset.nav === alias);
        a.classList.toggle('active', on);
        if (on) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
    });
    const saved = new Set(store(LS.navOpen, []));
    document.querySelectorAll('.nav-sec').forEach(box => {
        const here = box.dataset.sec === secId;
        const open = here || saved.has(box.dataset.sec);   /* المفتوح يدويًا يبقى مفتوحًا */
        box.classList.toggle('has-active', here);
        box.classList.toggle('open', open);
        box.querySelector('.nav-sec-btn').setAttribute('aria-expanded', String(open));
    });
}

/* ============================== سجل الزيارات ============================== */
function recordView(id) {
    const recent = store(LS.recent, []).filter(x => x !== id);
    recent.unshift(id);
    save(LS.recent, recent.slice(0, 8));

    const views = store(LS.views, {});
    views[id] = (views[id] || 0) + 1;
    save(LS.views, views);
}

function recentArticles(n) {
    return store(LS.recent, []).map(id => ARTICLE_BY_ID[id]).filter(Boolean).slice(0, n);
}

function popularArticles(n) {
    const views = store(LS.views, {});
    return Object.entries(views)
        .sort((a, b) => b[1] - a[1])
        .map(([id]) => ARTICLE_BY_ID[id])
        .filter(Boolean)
        .slice(0, n);
}

/* ============================== محرّك البحث ============================== */
/* يُعاد بناؤه عند تغيير اللغة. يبحث في النصين العربي والإنجليزي معًا،
   وفي المستندات (الاسم والوصف والكلمات المفتاحية). */
let INDEX = [];
let DOC_INDEX = [];

function buildIndex() {
    const EN = typeof ARTICLES_EN !== 'undefined' ? ARTICLES_EN : {};
    const CEN = typeof CATEGORIES_EN !== 'undefined' ? CATEGORIES_EN : {};
    INDEX = ARTICLES.map(a => {
        const cat = CATEGORY_BY_ID[a.category] || {};
        const en = EN[a.id] || {};
        const otherTitle = lang === 'en' ? a.title : (en.title || '');
        const otherContent = lang === 'en' ? a.content : (en.content || '');
        return {
            id: a.id,
            nTitle:   norm(aTitle(a)),
            nTitle2:  norm(otherTitle),
            nSummary: norm(aSummary(a)),
            nContent: norm([aContent(a), otherContent, a.intro || '', a.notes || ''].join(' ')),
            nTags:    norm((a.tags || []).join(' ')),
            nCat:     norm(cat.id ? [cat.title, (CEN[cat.id] || {}).title || ''].join(' ') : '')
        };
    });
    DOC_INDEX = (typeof DOCUMENTS !== 'undefined' ? DOCUMENTS : []).map(d => {
        return {
            id: d.id,
            nTitle:   norm(tx(d.title)),
            nTitle2:  norm(lang === 'en' ? d.title.ar : d.title.en),
            nSummary: norm([d.desc.ar, d.desc.en].join(' ')),
            nContent: '',
            nTags:    norm([(d.tags || []).join(' '), d.file, d.fileEn || '', (DOC_TYPES[d.type] || {}).en || ''].join(' ')),
            nCat:     ''      /* التصنيف يُختار من فلتر المكتبة، ولا يُحتسب في مطابقة البحث */
        };
    });
}

/* مرادفات البحث (data/sections.js) + صيغة الكلمة بدون "ال" */
let SYN_MAP = null;
function queryTokens(q) {
    if (!SYN_MAP) {
        SYN_MAP = new Map();
        (typeof SYNONYMS !== 'undefined' ? SYNONYMS : []).forEach(g => {
            const ng = g.map(norm);
            ng.forEach(w => SYN_MAP.set(w, ng));
        });
    }
    let words = [...new Set(q.split(' ').filter(Boolean))];
    if (words.length > 1 && SYN_MAP.has(q)) words = [q];       /* عبارة لها مرادف كامل، مثل "cash in" */
    const strong = words.filter(w => w.length > 1 || /\d/.test(w));
    if (strong.length) words = strong;
    return words.map(w => {
        const alts = new Set();
        (SYN_MAP.get(w) || []).forEach(x => x !== w && alts.add(x));
        if (w.startsWith('ال') && w.length > 4) {
            const bare = w.slice(2);
            alts.add(bare);
            (SYN_MAP.get(bare) || []).forEach(x => alts.add(x));
        }
        return { w, alts: [...alts] };
    });
}

function scoreToken(row, tk) {
    let s = 0;
    if (row.nTitle.startsWith(tk))  s += 55;
    else if (row.nTitle.includes(tk)) s += 40;
    else if (row.nTitle2.includes(tk)) s += 30;
    if (row.nTags.includes(tk))     s += 18;
    if (row.nCat.includes(tk))      s += 14;
    if (row.nSummary.includes(tk))  s += 10;
    if (row.nContent.includes(tk))  s += 5;
    return s;
}

/* ترتيب النتائج حسب مدى التطابق: العنوان ← الوسوم ← القسم ← النبذة ← المحتوى.
   يكفي أن تُطابق كلمة واحدة، والنتائج التي تُطابق كلمات أكثر تتقدّم.
   الكلمة المرادفة تُحسب بوزن أقل من الكلمة نفسها. */
function rank(rows, query) {
    const q = norm(query);
    if (!q) return [];
    const tokens = queryTokens(q);
    const out = [];
    for (const row of rows) {
        let score = 0, matched = 0;
        for (const tk of tokens) {
            let s = scoreToken(row, tk.w);
            if (!s && tk.alts.length) s = Math.round(0.7 * Math.max(...tk.alts.map(x => scoreToken(row, x))));
            if (s > 0) { matched++; score += s; }
        }
        if (!matched) continue;
        if (matched === tokens.length) score += 60;
        if (row.nTitle === q) score += 150;
        else if (row.nTitle.includes(q) || row.nTitle2.includes(q)) score += 70;
        else if (row.nContent.includes(q) || row.nSummary.includes(q)) score += 25;
        out.push({ id: row.id, score, all: matched === tokens.length });
    }
    /* إذا وُجدت نتائج تطابق كل الكلمات، تُستبعد النتائج الضعيفة جدًا */
    const best = out.some(r => r.all);
    return out.filter(r => !best || r.all || r.score >= 40).sort((a, b) => b.score - a.score);
}

function search(query) {
    return rank(INDEX, query).map(r => ARTICLE_BY_ID[r.id]).filter(Boolean);
}

/* المستندات: تُعرض فقط إذا طابقت كل كلمات البحث (أسماؤها قصيرة فالتطابق الجزئي يربك) */
function searchDocs(query) {
    return rank(DOC_INDEX, query).filter(r => r.all).map(r => DOC_BY_ID[r.id]).filter(Boolean);
}

/* تظليل كلمات البحث داخل نص مُهرَّب مسبقاً */
function highlight(text, query) {
    const safe = esc(text);
    const tokens = norm(query).split(' ').filter(t => t.length > 1);
    if (!tokens.length) return safe;

    /* المطابقة تتم على النص المُطبّع مع تتبّع المواضع في النص الأصلي */
    const chars = [...safe];
    const flags = new Array(chars.length).fill(false);
    const nMap = [];
    let nStr = '';

    chars.forEach((ch, i) => {
        const nc = norm(ch);
        for (let k = 0; k < nc.length; k++) { nStr += nc[k]; nMap.push(i); }
    });

    tokens.forEach(tk => {
        let from = 0, idx;
        while ((idx = nStr.indexOf(tk, from)) !== -1) {
            for (let k = idx; k < idx + tk.length && k < nMap.length; k++) flags[nMap[k]] = true;
            from = idx + tk.length;
        }
    });

    let out = '', open = false;
    chars.forEach((ch, i) => {
        if (flags[i] && !open) { out += '<mark>'; open = true; }
        if (!flags[i] && open) { out += '</mark>'; open = false; }
        out += ch;
    });
    if (open) out += '</mark>';
    return out;
}

/* ============================== تنسيق المحتوى ============================== */
/* سجل قوائم الخطوات في الصفحة الحالية — يُستخدم لنسخها بنص نظيف */
let STEP_BLOCKS = [];
/* سجل الجداول في الصفحة الحالية — { head, body } لنسخها كجدول أو كنص */
let TABLE_BLOCKS = [];

/* شريط زر النسخ المشترك بين الخطوات والجداول */
function copyBar(onclick, label) {
    return `<div class="steps-bar">
            <button class="steps-copy" onclick="${onclick}" title="${esc(label)}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="9" y="9" width="11" height="11" rx="2"/>
                    <path d="M5 15V5a2 2 0 012-2h10" stroke-linecap="round"/>
                </svg>
                <span>${esc(label)}</span>
            </button>
        </div>`;
}

/* إظهار زر "نسخ الخطوات" — يُخفى في مواضيع قسم حل المشاكل */
let SHOW_STEP_COPY = true;

/* خطوة واحدة: السطر الأول نصها، والأسطر التالية التي تبدأ بـ "•" نقاط فرعية تحتها */
function stepHtml(s) {
    const [main, ...rest] = String(s).split('\n');
    const subs = rest.map(x => x.trim().replace(/^[•·*]\s*/, '')).filter(Boolean);
    if (!subs.length) return `<span dir="auto">${esc(s)}</span>`;
    return `<div dir="auto">${esc(main)}<ul class="sub-steps">${subs.map(x =>
        `<li><span class="b"></span><span dir="auto">${esc(x)}</span></li>`).join('')}</ul></div>`;
}

/* كتلة نص منسّق بلا أزرار نسخ (مقدمة أو ملاحظات حول الخطوات) */
function plainBlock(cls, text) {
    if (!text) return '';
    const prevCopy = SHOW_STEP_COPY;
    SHOW_STEP_COPY = false;
    const html = `<div class="${cls}">${formatContent(text)}</div>`;
    SHOW_STEP_COPY = prevCopy;
    return html;
}

/* غلاف قائمة خطوات مع زر نسخ */
function stepsGroup(innerHtml, plainSteps) {
    if (!SHOW_STEP_COPY) return `<div class="steps-group" dir="${t.dir}">${innerHtml}</div>`;
    const idx = STEP_BLOCKS.push(plainSteps) - 1;
    return `<div class="steps-group" dir="${t.dir}">
        ${copyBar(`copySteps(${idx})`, t.copySteps)}
        ${innerHtml}
    </div>`;
}

/* غلاف جدول مع زر نسخ */
function tableGroup(innerHtml, head, body) {
    const idx = TABLE_BLOCKS.push({ head, body }) - 1;
    return `<div class="steps-group table-group" dir="${t.dir}">
        ${copyBar(`copyTable(${idx})`, t.copyTable)}
        ${innerHtml}
    </div>`;
}

/* يحافظ على النص حرفياً ويحسّن عرضه فقط: خطوات مرقّمة، نقاط، عناوين، تنبيهات */
/* الروابط داخل المحتوى: تُستخرج قبل التظليل حتى يبقى العنوان (href) مطابقاً للأصل حرفياً */
const URL_RE = /https?:\/\/[^\s<>"'`)\]]*[^\s<>"'`)\].,:;!?؟،]/g;

function inline(txt, query) {
    const src = String(txt);
    let out = '', last = 0, m;
    URL_RE.lastIndex = 0;
    while ((m = URL_RE.exec(src)) !== null) {
        const pre = src.slice(last, m.index);
        out += query ? highlight(pre, query) : esc(pre);
        out += `<a class="ext-link" href="${esc(m[0])}" target="_blank" rel="noopener noreferrer" dir="ltr">${esc(m[0])}</a>`;
        last = m.index + m[0].length;
    }
    const rest = src.slice(last);
    out += query ? highlight(rest, query) : esc(rest);
    return out;
}

/* يجمع قوائم الخطوات المتصلة في كتلة واحدة بزر نسخ واحد يشمل كل ما بينها:
   - قائمة مرقّمة يليها (بعد عناوين أو نقاط أو فقرات) قائمة تُكمل ترقيمها ← كتلة واحدة
     مثل: الخطوتان 1-2، ثم "بيانات المستفيد" ونقاطها، ثم الخطوات 3-5
   - إذا انتهت آخر خطوة بنقطتين ":" وتلتها نقاط، فالنقاط تابعة لها وتدخل في الكتلة */
const STEP_BRIDGE = new Set(['h3', 'ul', 'p', 'callout']);

function groupSteps(blocks) {
    let html = '';
    for (let i = 0; i < blocks.length; i++) {
        const b = blocks[i];
        if (b.kind !== 'ol') { html += b.html; continue; }

        let end = i, lastOl = b;
        for (;;) {
            let j = end + 1;
            while (j < blocks.length && STEP_BRIDGE.has(blocks[j].kind)) j++;
            if (j < blocks.length && blocks[j].kind === 'ol' && blocks[j].first === lastOl.last + 1) {
                end = j; lastOl = blocks[j];
            } else break;
        }
        if (lastOl.endsColon && blocks[end + 1] && blocks[end + 1].kind === 'ul') end++;

        const group = blocks.slice(i, end + 1);
        /* النص المنسوخ: سطر فارغ قبل كل عنوان وقبل استئناف الترقيم،
           والنقاط التي تلي خطوة مباشرة (تابعة لها) تُزاح للداخل */
        const plain = group.map((x, k) => {
            const sub = k > 0 && x.kind === 'ul' && group[k - 1].kind === 'ol';
            const txt = sub ? x.plain.replace(/^/gm, '   ') : x.plain;
            if (k === 0) return txt;
            const gap = x.kind === 'h3' || (x.kind === 'ol' && group[k - 1].kind !== 'ol');
            return (gap ? '\n' : '') + txt;
        });
        html += stepsGroup(group.map(x => x.html).join(''), plain);
        i = end;
    }
    return html;
}

function formatContent(text, query) {
    const lines = String(text).split('\n');
    const blocks = [];   /* { kind, html, plain } — تُجمع ثم تُرتّب في كتل الخطوات */
    let buffer = [], mode = null;

    const flush = () => {
        if (!buffer.length) return;
        if (mode === 'ol') {
            const lastTxt = buffer[buffer.length - 1].txt;
            blocks.push({
                kind: 'ol',
                html: '<ol>' + buffer.map(x =>
                    `<li><span class="n">${x.n}</span><span dir="auto">${inline(x.txt, query)}</span></li>`
                ).join('') + '</ol>',
                plain: buffer.map(x => `${x.n}. ${x.txt}`).join('\n'),
                first: Number(buffer[0].n),
                last: Number(buffer[buffer.length - 1].n),
                endsColon: /[:：]$/.test(lastTxt)
            });
        } else if (mode === 'table') {
            const cells = r => r.slice(1, -1).split('|').map(c => c.trim());
            const head = cells(buffer[0]);
            const body = buffer.slice(1).map(cells);
            blocks.push({ kind: 'table', html: tableGroup(`<div class="table-wrap"><table>` +
                `<thead><tr>${head.map(c => `<th dir="auto">${inline(c, query)}</th>`).join('')}</tr></thead>` +
                `<tbody>${body.map(r => `<tr>${r.map(c => `<td dir="auto">${inline(c, query)}</td>`).join('')}</tr>`).join('')}</tbody>` +
                `</table></div>`, head, body) });
        } else if (mode === 'ul') {
            blocks.push({
                kind: 'ul',
                html: '<ul>' + buffer.map(x =>
                    `<li><span class="b"></span><span dir="auto">${inline(x, query)}</span></li>`
                ).join('') + '</ul>',
                plain: buffer.map(x => `• ${x}`).join('\n')
            });
        } else {
            blocks.push({
                kind: 'p',
                html: `<p>${buffer.map(x => inline(x, query)).join('<br>')}</p>`,
                plain: buffer.join('\n')
            });
        }
        buffer = []; mode = null;
    };

    /* أرقام الإيموجي المستخدمة في بعض المقالات (1️⃣ … 9️⃣) */
    const EMOJI_NUMS = ['0️⃣', '1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'];

    lines.forEach(raw => {
        const line = raw.trim();
        if (!line) { flush(); return; }

        /* ترقيم عادي: "1. نص" أو "1- نص" أو "1) نص" */
        let mNum = line.match(/^(\d+)\s*[-.)]\s*(.+)$/);

        /* ترقيم بالإيموجي: "1️⃣ نص" */
        if (!mNum) {
            const ei = EMOJI_NUMS.findIndex(e => line.startsWith(e));
            if (ei > -1) {
                const rest = line.slice(EMOJI_NUMS[ei].length).trim();
                if (rest) mNum = [line, ei === 10 ? '10' : String(ei), rest];
            }
        }

        /* صف جدول: | خلية | خلية | — وسطر الفصل |---|---| يُتجاهل */
        const isRow = line.startsWith('|') && line.endsWith('|') && line.length > 2;
        const isSep = isRow && /^\|[\s|:-]+\|$/.test(line);

        const mBul  = line.match(/^[•·*]\s*(.+)$/);
        const isWarn = /^[⚠️🚨❗️‼️]/.test(line);
        const isHead = /[:：]$/.test(line) && line.length < 70 && !mNum && !mBul;

        if (isSep) {
            return;                       /* سطر فصل ماركداون — لا يُعرض */
        } else if (isRow) {
            if (mode !== 'table') flush();
            mode = 'table';
            buffer.push(line);
        } else if (isWarn) {
            flush();
            blocks.push({ kind: 'callout', html: `<div class="callout"><span>${inline(line, query)}</span></div>`, plain: line });
        } else if (isHead) {
            flush();
            blocks.push({ kind: 'h3', html: `<h3>${inline(line, query)}</h3>`, plain: line });
        } else if (mNum) {
            if (mode !== 'ol') flush();
            mode = 'ol';
            buffer.push({ n: mNum[1], txt: mNum[2] });
        } else if (mBul) {
            if (mode !== 'ul') flush();
            mode = 'ul';
            buffer.push(mBul[1]);
        } else {
            if (mode && mode !== 'p') flush();
            mode = 'p';
            buffer.push(line);
        }
    });
    flush();
    return groupSteps(blocks);
}

/* عنوان الفيديو بالإنجليزية مع الرجوع للعربية — المفتاح اسم الملف */
function vTitle(v) {
    if (lang === 'en' && typeof VIDEO_TITLES_EN !== 'undefined' && VIDEO_TITLES_EN[v.file]) {
        return VIDEO_TITLES_EN[v.file];
    }
    return v.title;
}

function fmtDur(secs) {
    const m = Math.floor(secs / 60), r = secs % 60;
    return m + ':' + String(r).padStart(2, '0');
}

/* فيديوهات الشرح: تشغيل داخل الصفحة + زر تنزيل مباشر.
   preload="none" حتى لا يُحمَّل الفيديو إلا عند الضغط — تظهر صورة الغلاف فقط. */
function clips(videos) {
    if (!videos || !videos.length) return '';
    const items = videos.map(v => {
        const src    = 'videos/' + v.file;
        const poster = src.replace(/\.mp4$/, '.jpg');
        return `<figure class="clip">
            <video class="clip-player" controls preload="none" playsinline
                   poster="${esc(poster)}" aria-label="${esc(vTitle(v))}">
                <source src="${esc(src)}" type="video/mp4">
            </video>
            <figcaption class="clip-meta">
                <span class="clip-title" dir="auto">${esc(vTitle(v))}</span>
                <span class="clip-sub" dir="ltr">${fmtDur(v.secs)} · ${esc(v.mb)} MB</span>
                <a class="btn clip-dl" href="${esc(src)}" download="${esc(v.file)}">
                    ${ICON.down} ${esc(t.downloadVideo)}
                </a>
            </figcaption>
        </figure>`;
    }).join('');
    return `<section class="clips-block">
        <h3 class="clips-head">${esc(t.videoGuide)}</h3>
        <div class="clips">${items}</div>
    </section>`;
}

function shots(images, copyable) {
    if (!images || !images.length) return '';
    const many = images.length > 1;
    return `<div class="shots">${images.map((src, i) => {
        const safe = src.replace(/'/g, "\\'");
        return `<figure class="shot" tabindex="0" role="button"
                aria-label="${esc(t.viewAll)} ${i + 1}"
                onclick="openLightbox('${safe}')"
                onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openLightbox('${safe}')}">
            ${many ? `<span class="shot-n">${i + 1}</span>` : ''}
            <img src="${esc(src)}" alt="" loading="lazy" decoding="async">
            ${copyable ? `<button class="shot-copy" title="${esc(t.copyImage)}" aria-label="${esc(t.copyImage)}"
                onclick="event.stopPropagation();copyImage('${safe}', this)">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="9" y="9" width="11" height="11" rx="2"/>
                    <path d="M5 15V5a2 2 0 012-2h10" stroke-linecap="round"/>
                </svg>
                <span>${esc(t.copyImage)}</span>
            </button>` : ''}
        </figure>`;
    }).join('')}</div>`;
}

/* نسخ صورة إلى الحافظة — تُحوَّل إلى PNG لأن الحافظة لا تقبل JPEG */
async function copyImage(src, btn) {
    if (btn) btn.disabled = true;
    try {
        if (!navigator.clipboard || !window.ClipboardItem || !window.isSecureContext) {
            throw new Error('clipboard-unsupported');
        }

        const img = new Image();
        img.crossOrigin = 'anonymous';
        await new Promise((res, rej) => {
            img.onload = res;
            img.onerror = () => rej(new Error('load-failed'));
            img.src = src;
        });

        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        canvas.getContext('2d').drawImage(img, 0, 0);

        const blob = await new Promise(res => canvas.toBlob(res, 'image/png'));
        if (!blob) throw new Error('encode-failed');

        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        toast(t.copiedImage);
    } catch (e) {
        /* متصفح لا يدعم نسخ الصور (أو اتصال غير آمن) — ننزّلها بدل ذلك */
        const a = document.createElement('a');
        a.href = src;
        a.download = src.split('/').pop();
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        toast(t.imageDownloaded);
    } finally {
        if (btn) btn.disabled = false;
    }
}

/* ================================ التوجيه ================================ */
function route() {
    const hash = location.hash.replace(/^#\/?/, '');
    const [path, rawQ] = hash.split('?');
    const parts = path.split('/').filter(Boolean);
    const params = new URLSearchParams(rawQ || '');
    STEP_BLOCKS = [];   /* سجل جديد لكل صفحة */
    TABLE_BLOCKS = [];
    SHOW_STEP_COPY = true;
    closeDrawer();
    hideTypeahead();

    if (parts[0] === 'category' && parts[1]) return viewCategory(parts[1]);
    if (parts[0] === 'article'  && parts[1]) return viewArticle(decodeURIComponent(parts[1]));
    if (parts[0] === 'section'  && parts[1]) return viewSection(parts[1]);
    if (parts[0] === 'documents')            return viewDocuments(params);
    if (parts[0] === 'doc'      && parts[1]) return viewDoc(decodeURIComponent(parts[1]), params);
    if (parts[0] === 'faq')                  return viewFaq(params);
    if (parts[0] === 'sop' && typeof viewSop === 'function') return viewSop(parts[1] ? decodeURIComponent(parts[1]) : '', params);
    if (parts[0] === 'search') {
        const q = params.get('q') || '';
        $('q').value = q;
        toggleClear(q);
        return viewSearch(q, params.get('type') || '');
    }
    return viewHome();
}

window.addEventListener('hashchange', route);

function goTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }

/* ============================== الصفحة الرئيسية ============================== */
const BAND_X = `<svg class="band-x" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
    <g fill="none" stroke="currentColor" stroke-width="1.6">
        <rect x="86" y="-18" width="28" height="236" rx="2" transform="rotate(45 100 100)"/>
        <rect x="86" y="-18" width="28" height="236" rx="2" transform="rotate(-45 100 100)"/>
    </g></svg>`;

function viewHome() {
    markActiveNav('home');
    $('topbarTitle').textContent = '';

    const recent = recentArticles(4);
    const popular = popularArticles(6);
    const essentials = (typeof HOME !== 'undefined' ? HOME.essentials : []).map(id => ARTICLE_BY_ID[id]).filter(Boolean);
    const usePopular = popular.length >= 4;
    const frequent = usePopular ? popular : [...new Set([...popular, ...essentials])].slice(0, 6);
    const pinned = (typeof HOME !== 'undefined' ? HOME.pinnedDocs : []).map(id => DOC_BY_ID[id]).filter(Boolean);
    const updates = UPDATE_LIST.slice(0, 4);

    const sectionIndex = SECTION_LIST.map(s => `
        <div class="sec-row">
            <span class="sec-ico">${s.icon}</span>
            <div class="sec-body">
                <a class="sec-title" href="${sectionHref(s)}">${esc(tx(s.title))}</a>
                <p class="sec-links">${sectionLinks(s)}</p>
            </div>
        </div>`).join('');

    const updateRows = updates.map(u => {
        const firstId = (u.items || []).find(id => (ARTICLE_BY_ID[id] && !ARTICLE_BY_ID[id].archived) || DOC_BY_ID[id]);
        const href = u.link || (!firstId ? '' : ARTICLE_BY_ID[firstId]
            ? '#/article/' + encodeURIComponent(firstId) : '#/doc/' + encodeURIComponent(firstId));
        return `<li class="upd">
            <time datetime="${esc(u.date)}">${esc(fmtDate(u.date))}</time>
            ${href ? `<a href="${href}">${esc(tx(u.title))}</a>` : `<span>${esc(tx(u.title))}</span>`}
        </li>`;
    }).join('');

    $('view').innerHTML = `
        <section class="home-band">
            ${BAND_X}
            <div class="band-inner">
                <h1>${esc(t.heroTitle)}</h1>
                <p>${esc(t.heroSub)}</p>
                <div class="search search-hero">
                    ${ICON.search}
                    <input type="search" id="q2" autocomplete="off" enterkeyhint="search"
                           placeholder="${esc(t.searchPlaceholder)}"
                           aria-label="${esc(t.searchAria)}">
                </div>
                ${typeof PARTNERS !== 'undefined' ? `
                <div class="band-partners">
                    <span class="band-label">${esc(t.partnersQuick)}</span>
                    ${PARTNERS.map(p => `<a class="band-chip" href="#/article/partners.${p.id}">${esc(tx(p.short))}</a>`).join('')}
                </div>` : ''}
            </div>
        </section>

        <div class="wrap-wide home-grid">
            <div class="home-main">
                ${recent.length ? `
                <section class="section">
                    <div class="section-head"><h2>${esc(t.recentlyViewed)}</h2></div>
                    <div class="list">${recent.map(rowArticle).join('')}</div>
                </section>` : ''}

                <section class="section">
                    <div class="section-head"><h2>${esc(usePopular ? t.popular : t.frequentlyUsed)}</h2></div>
                    <div class="list">${frequent.map(rowArticle).join('')}</div>
                </section>

                <section class="section">
                    <div class="section-head"><h2>${esc(t.browseSections)}</h2></div>
                    <div class="sec-index">${sectionIndex}</div>
                </section>

                <section class="section">
                    <div class="section-head">
                        <h2>${esc(t.faqTitle)}</h2>
                        <a href="#/faq">${esc(t.viewAll)}</a>
                    </div>
                    <div class="list">${FAQS.filter(f => !f.qa).slice(0, 4).map(accFaq).join('')}</div>
                </section>
            </div>

            <aside class="home-side">
                ${typeof sopHomeCard === 'function' ? sopHomeCard() : ''}
                <section class="section">
                    <div class="section-head">
                        <h2>${esc(t.pinnedDocs)}</h2>
                        <a href="#/documents">${esc(t.allDocs)}</a>
                    </div>
                    <div class="list mini-docs">${pinned.map(d => `
                        <a class="mini-doc" href="#/doc/${encodeURIComponent(d.id)}">
                            ${docTag(d)}
                            <span class="mini-doc-title">${esc(docTitle(d))}</span>
                            ${d.updated ? `<span class="mini-doc-meta">${esc(t.updated)}: ${esc(fmtDate(d.updated))}</span>` : ''}
                        </a>`).join('')}
                    </div>
                </section>

                ${updates.length ? `
                <section class="section">
                    <div class="section-head"><h2>${esc(t.recentUpdates)}</h2></div>
                    <ul class="upd-list">${updateRows}</ul>
                </section>` : ''}
            </aside>
        </div>
    `;

    attachTypeahead($('q2'));
    goTop();
}

function rowArticle(a) {
    const cat = CATEGORY_BY_ID[a.category];
    const d = a.docId && DOC_BY_ID[a.docId];
    return `<a class="row" href="#/article/${encodeURIComponent(a.id)}">
        <span class="row-cat">${d ? docTag(d) : ''}${esc(cat ? cTitle(cat) : '')}${newBadge(a.updated)}</span>
        <span class="row-title">${esc(aTitle(a))}</span>
        <span class="row-snip">${esc(aSummary(a))}</span>
    </a>`;
}

/* رابط القسم: صفحته الخاصة إن وُجدت (مثل دليل SOP)، وإلا صفحة القسم */
function sectionHref(s) { return s.href || '#/section/' + s.id; }

/* روابط ما تحت القسم في الفهارس: وحدات الدليل لقسم SOP، وإلا التصنيفات */
function sectionLinks(s) {
    if (s.nav === 'sop' && typeof sopHomeLinks === 'function') return sopHomeLinks();
    return s.cats.map(id => `<a href="#/category/${id}">${esc(cTitle(CATEGORY_BY_ID[id]))}</a>`).join('');
}

/* فتات التنقل حتى القسم الرئيسي */
function sectionCrumb(catId) {
    const s = CAT_SECTION[catId];
    return s ? { label: tx(s.title), href: sectionHref(s) } : null;
}

/* ================================ الأقسام ================================ */
function viewCategory(catId) {
    const cat = CATEGORY_BY_ID[catId];
    if (!cat) { location.hash = '#/'; return; }
    /* دليل الشركاء: صفحة اختيار الشركة هي واجهة هذا التصنيف */
    if (catId === 'partners' && ARTICLE_BY_ID['partners.overview']) { location.replace('#/article/partners.overview'); return; }

    markActiveNav('category/' + catId);
    $('topbarTitle').textContent = cTitle(cat);

    const items = ARTICLES.filter(a => a.category === catId);

    /* قسم التواصل يُعرض كبطاقات مباشرة */
    const contactBlock = catId === 'contact' ? `
        <div class="grid grid-2" style="margin-bottom:14px">
            <a class="contact-card" href="https://wa.me/962797674322" target="_blank" rel="noopener">
                <span class="card-ico">${ICON.contact}</span>
                <span><span class="contact-label">${esc(t.whatsapp)}</span><span class="contact-value">+962 79 767 4322</span></span>
            </a>
            <a class="contact-card" href="mailto:info@globxpay.com">
                <span class="card-ico">${ICON.mail}</span>
                <span><span class="contact-label">${esc(t.email)}</span><span class="contact-value">info@globxpay.com</span></span>
            </a>
        </div>` : '';

    $('view').innerHTML = `
        <div class="wrap-wide">
            ${crumbs([{ label: t.navHome, href: '#/' }, sectionCrumb(catId), { label: cTitle(cat) }].filter(Boolean))}
            <div class="page-head">
                <h1>${esc(cTitle(cat))}</h1>
                ${cDesc(cat) ? `<p>${esc(cDesc(cat))}</p>` : ''}
            </div>
            ${contactBlock}
            <div class="list">${items.map(rowArticle).join('')}</div>
        </div>
    `;
    goTop();
}

/* ================================ المقال ================================ */
/* بطاقة المستند المرفق بالموضوع: عرض + تنزيل (ويحل محل زر التنزيل القديم) */
function docCard(d) {
    const meta = [
        d.updated ? `<span>${esc(t.updated)}: ${esc(fmtDate(d.updated))}</span>` : '',
        docSizeOf(d) ? `<span dir="ltr">${esc(fmtSize(docSizeOf(d)))}</span>` : ''
    ].filter(Boolean).join('');
    return `<div class="doc-card">
        ${docTag(d)}
        <div class="doc-main">
            <span class="doc-title">${esc(docTitle(d))}</span>${visBadge(d.visibility)}
            ${docDesc(d) ? `<p class="doc-desc">${esc(docDesc(d))}</p>` : ''}
            ${meta ? `<p class="doc-meta">${meta}</p>` : ''}
        </div>
        <div class="doc-actions">
            <a class="btn btn-sm" href="#/doc/${encodeURIComponent(d.id)}">${ICON.eye}<span>${esc(t.view)}</span></a>
            <a class="btn btn-ghost btn-sm" href="${fileHref(docFile(d))}" download>${ICON.down}<span>${esc(t.download)}</span></a>
        </div>
    </div>`;
}

/* فتات التنقل: الرئيسية ← القسم ← التصنيف ← الموضوع.
   في دليل الشركاء: الرئيسية ← شركاء التداول (صفحة اختيار الشركة) ← الموضوع */
function articleCrumbs(a, cat) {
    const home = { label: t.navHome, href: '#/' };
    const sec = sectionCrumb(a.category);
    if (a.category === 'partners' && ARTICLE_BY_ID['partners.overview']) {
        if (a.id === 'partners.overview') return [home, sec, { label: aTitle(a) }].filter(Boolean);
        return [home, { label: sec ? sec.label : (cat ? cTitle(cat) : ''), href: '#/article/partners.overview' }, { label: aTitle(a) }];
    }
    return [home, sec, { label: cat ? cTitle(cat) : '', href: '#/category/' + a.category }, { label: aTitle(a) }].filter(Boolean);
}

/* تنبيه "بحاجة لتأكيد" على الموضوع (REVIEW في data/sections.js) */
function reviewNote(a) {
    if (!a.review) return '';
    return `<div class="review-note" role="note">
            ${ICON.alert}
            <div><strong>${esc(t.reviewTitle)}</strong><p>${esc(tx(a.review))}</p>
            ${a.review.link && ARTICLE_BY_ID[a.review.link] ? `<a class="text-link" href="#/article/${encodeURIComponent(a.review.link)}">${esc(t.openThatTopic)}: ${esc(aTitle(ARTICLE_BY_ID[a.review.link]))}</a>` : ''}</div>
        </div>`;
}

/* نص الموضوع: المقدمة والخطوات والملاحظات والمحتوى والصور والفيديو.
   تستخدمه صفحة الموضوع وصفحات دليل SOP. */
function articleProse(a, doc) {
    SHOW_STEP_COPY = a.category !== 'troubleshooting';

    const artSteps = aSteps(a);
    /* خطوات إنجليزية (ltrSteps): كتلة كاملة من اليسار لليمين بعنوان وترقيم إنجليزي */
    const ltr = !!a.ltrSteps && !a.overridden;
    const stepsBlock = (artSteps && artSteps.length)
        ? (ltr ? '<div class="ltr-steps" dir="ltr" lang="en">' : '') +
          `<h3>${ltr ? 'Steps' : esc(t.steps)}</h3>` + stepsGroup(
            '<ol>' + artSteps.map((s, i) =>
                `<li><span class="n">${i + 1}</span>${stepHtml(s)}</li>`).join('') + '</ol>',
            artSteps.map((s, i) => `${i + 1}. ${s.replace(/\n/g, '\n   ')}`)
          ) + (ltr ? '</div>' : '')
        : '';

    /* المقدمة فوق الخطوات والملاحظات تحتها — بدون أزرار نسخ داخلها */
    const introBlock = plainBlock('article-intro', aIntro(a));
    const notesBlock = plainBlock('article-notes', aNotes(a));

    /* للمستندات بدون خطوات: الوصف يظهر في بطاقة المستند فلا يتكرر في النص */
    const bodyText = (!artSteps.length && aContent(a) && !(doc && aContent(a).trim() === docDesc(doc).trim())) ? formatContent(aContent(a)) : '';

    return `${introBlock}
                ${stepsBlock}
                ${notesBlock}
                ${bodyText}
                ${shots(a.images, a.copyableImages)}
                ${clips(a.videos)}`;
}

function viewArticle(id) {
    const a = ARTICLE_BY_ID[id];
    if (!a) { location.hash = '#/'; return; }

    const cat = CATEGORY_BY_ID[a.category];
    markActiveNav('category/' + a.category);
    $('topbarTitle').textContent = aTitle(a);
    recordView(id);

    const related = (a.relatedArticles || []).map(r => ARTICLE_BY_ID[r]).filter(Boolean);
    const custom = a.type && typeof ARTICLE_RENDERERS !== 'undefined' && ARTICLE_RENDERERS[a.type]
        ? ARTICLE_RENDERERS[a.type](a) : null;

    /* المستند المرفق — بطاقة عرض/تنزيل، وإلا زر التنزيل كما كان */
    const doc = a.docId && DOC_BY_ID[a.docId];
    const fileBtn = (!doc && a.file)
        ? `<a class="btn" href="${encodeURI(a.file)}" download>${ICON.down} ${esc(t.download)}</a>` : '';

    const licenseBtn = a.category === 'company'
        ? `<a class="btn btn-ghost" href="globxpaypres.pdf" download>${ICON.down} ${esc(t.download)} PDF</a>` : '';

    const prose = custom ? '' : articleProse(a, doc);

    const meta = [
        a.updated ? `<span>${ICON.clock}${esc(t.updated)}: ${esc(fmtDate(a.updated))}</span>` : '',
        custom && custom.meta ? `<span>${esc(t.status)}: ${esc(custom.meta)}</span>` : '',
        a.edited ? `<span>${esc(t.editedNote)}</span>` : '',
        visBadge(a.visibility)
    ].filter(Boolean).join('');

    const review = reviewNote(a);

    const lead = custom && custom.lead ? custom.lead : `${t.inCategory}: ${cat ? cTitle(cat) : ''}`;

    $('view').innerHTML = `
        <div class="${custom && custom.wide ? 'wrap-wide' : 'wrap'}${a.type ? ' typed' : ''}">
            ${crumbs(articleCrumbs(a, cat))}

            <div class="page-head">
                <h1>${esc(aTitle(a))}</h1>
                <p>${esc(lead)}</p>
                ${meta ? `<p class="page-meta">${meta}</p>` : ''}
            </div>

            ${typeof sopTopicBanner === 'function' ? sopTopicBanner(a.id) : ''}
            ${a.archived ? `<div class="review-note">${ICON.alert}<div><p>${esc(t.archivedNote)}</p></div></div>` : ''}
            ${review}

            <div class="article-tools">
                ${fileBtn}${licenseBtn}
                <button class="btn btn-ghost" onclick="copyLink()">${ICON.link} ${esc(t.copyLink)}</button>
            </div>

            ${doc ? docCard(doc) : ''}

            ${custom ? `<div class="typed-body">${custom.html}</div>` : `
            <article class="prose">${prose}</article>`}

            ${related.length && a.type !== 'partner' ? `
            <section class="section related-section">
                <div class="section-head"><h2>${esc(t.related)}</h2></div>
                <div class="list">${related.map(rowArticle).join('')}</div>
            </section>` : ''}
        </div>
    `;
    goTop();
}

/* ============================== الأسئلة الشائعة ============================== */
function faqQuestion(f) {
    if (f.qa) return tx(f.q);
    const art = ARTICLE_BY_ID[f.articleId];
    return art ? aTitle(art) : f.question;
}

function accFaq(f, i) {
    const pid = 'faq-' + (f.qa ? 'p' : 't') + i;
    let body;
    if (f.qa) {
        const p = PARTNER_BY_ID[f.group.replace('partners.', '')];
        body = `<p class="qa-ans">${f.say
                ? `<span class="qa-tag qa-say">${esc(tx(PT.say))}</span><span>${pm(f.say)}</span>`
                : `<span class="qa-tag qa-do">${esc(tx(PT.do))}</span><span>${pm(f.do)}</span>`}</p>
            <p class="acc-more"><a class="text-link" href="#/article/${encodeURIComponent(f.articleId)}">${esc(p ? tx(p.name) : t.openArticle)}</a></p>`;
    } else {
        const art = ARTICLE_BY_ID[f.articleId];
        const answer = art ? aContent(art) : f.answer;
        body = `<div class="prose">${formatContent(answer)}</div>
            <p class="acc-more"><a class="text-link" href="#/article/${encodeURIComponent(f.articleId)}">${esc(t.openArticle)}</a></p>`;
    }
    const tag = f.qa && PARTNER_BY_ID[f.group.replace('partners.', '')]
        ? `<span class="acc-tag">${esc(tx(PARTNER_BY_ID[f.group.replace('partners.', '')].short))}</span>` : '';
    return `<div class="acc-item">
        <button class="acc-btn" aria-expanded="false" aria-controls="${pid}"
                onclick="toggleAcc(this,'${pid}')">
            <span>${tag}${esc(faqQuestion(f))}</span>${ICON.chev}
        </button>
        <div class="acc-panel" id="${pid}" role="region">${body}</div>
    </div>`;
}

let FAQ_STATE = { g: '', q: '' };

function faqGroups() {
    const groups = [{ id: 'troubleshooting', label: t.troubleshootingGroup }];
    if (typeof PARTNERS !== 'undefined') PARTNERS.forEach(p => groups.push({ id: 'partners.' + p.id, label: tx(p.short) }));
    return groups.filter(g => FAQS.some(f => f.group === g.id));
}

function viewFaq(params) {
    markActiveNav('faq');
    $('topbarTitle').textContent = t.navFaq;
    SHOW_STEP_COPY = false;   /* الأسئلة الشائعة مبنية من مواضيع حل المشاكل */
    FAQ_STATE = { g: (params && params.get('g')) || '', q: '' };
    const groups = faqGroups();

    $('view').innerHTML = `
        <div class="wrap">
            ${crumbs([{ label: t.navHome, href: '#/' }, { label: t.navFaq }])}
            <div class="page-head">
                <h1>${esc(t.faqTitle)}</h1>
                <p>${esc(t.faqSub2)}</p>
            </div>
            <div class="faq-tools">
                <div class="search search-inline">
                    ${ICON.search}
                    <input type="search" id="faqQ" autocomplete="off" placeholder="${esc(t.faqSearch)}" aria-label="${esc(t.faqSearch)}">
                </div>
                <div class="chip-row" role="group" aria-label="${esc(t.faqFilter)}">
                    <button type="button" class="chip" data-g="" aria-pressed="${!FAQ_STATE.g}">${esc(t.faqAll)}</button>
                    ${groups.map(g => `<button type="button" class="chip" data-g="${g.id}" aria-pressed="${FAQ_STATE.g === g.id}">${esc(g.label)}</button>`).join('')}
                </div>
            </div>
            <p class="result-count" id="faqCount" aria-live="polite"></p>
            <div class="list" id="faqList"></div>
        </div>
    `;
    $('faqQ').addEventListener('input', e => { FAQ_STATE.q = e.target.value; renderFaqList(); });
    document.querySelectorAll('.faq-tools .chip').forEach(b => b.addEventListener('click', () => {
        FAQ_STATE.g = b.dataset.g;
        document.querySelectorAll('.faq-tools .chip').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        history.replaceState(null, '', '#/faq' + (FAQ_STATE.g ? '?g=' + encodeURIComponent(FAQ_STATE.g) : ''));
        renderFaqList();
    }));
    renderFaqList();
    goTop();
}

function renderFaqList() {
    SHOW_STEP_COPY = false;
    const tokens = norm(FAQ_STATE.q).split(' ').filter(Boolean);
    const list = FAQS.filter(f => {
        if (FAQ_STATE.g && f.group !== FAQ_STATE.g) return false;
        if (!tokens.length) return true;
        const art = ARTICLE_BY_ID[f.articleId];
        const hay = norm(f.qa
            ? [tx(f.q, 'ar'), tx(f.q, 'en'), tx(f.say || f.do, 'ar'), tx(f.say || f.do, 'en'), f.group].join(' ')
            : [faqQuestion(f), art ? art.content : '', art ? aContent(art) : ''].join(' '));
        return tokens.every(tk => hay.includes(tk));
    });
    $('faqCount').textContent = list.length + ' / ' + FAQS.length;
    $('faqList').innerHTML = list.length ? list.map(accFaq).join('') : `<div class="empty"><h3>${esc(t.faqNone)}</h3></div>`;
}

function toggleAcc(btn, panelId) {
    const p = $(panelId);
    const open = p.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
}

/* ================================ البحث ================================ */
/* صفحة النتائج لها حقل بحث خاص بها: الكتابة فيه تحدّث النتائج دون إعادة بناء الصفحة،
   فلا يفقد الحقل التركيز (ويعمل على الجوال حيث يختفي حقل الشريط العلوي). */
let SEARCH_STATE = { q: '', type: '' };

function viewSearch(q, type) {
    markActiveNav('');
    $('topbarTitle').textContent = '';
    SEARCH_STATE = { q, type: type || '' };

    $('view').innerHTML = `
        <div class="wrap-wide">
            <h1 class="sr-only">${esc(t.searchShort)}</h1>
            <div class="search search-page" role="search">
                ${ICON.search}
                <input type="search" id="q3" autocomplete="off" enterkeyhint="search" value="${esc(q)}"
                       placeholder="${esc(t.searchPlaceholder)}" aria-label="${esc(t.searchAria)}">
            </div>
            <div class="seg search-seg" role="group" id="searchSeg"></div>
            <div id="searchResults" aria-live="polite"></div>
            <section class="section in-files" id="inFiles" hidden></section>
        </div>`;

    const box = $('q3');
    box.addEventListener('input', e => {
        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => {
            SEARCH_STATE.q = e.target.value;
            $('q').value = SEARCH_STATE.q;
            toggleClear(SEARCH_STATE.q);
            syncSearchHash();
            renderSearchResults();
        }, 130);
    });
    if (!q || window.innerWidth <= 767) { box.focus(); }
    renderSearchResults();
    goTop();
}

function syncSearchHash() {
    const ps = new URLSearchParams();
    if (SEARCH_STATE.q.trim()) ps.set('q', SEARCH_STATE.q.trim());
    if (SEARCH_STATE.type) ps.set('type', SEARCH_STATE.type);
    history.replaceState(null, '', '#/search' + (ps.toString() ? '?' + ps : ''));
}

function setSearchType(type) {
    SEARCH_STATE.type = type;
    syncSearchHash();
    renderSearchResults();
}

function renderSearchResults() {
    const q = SEARCH_STATE.q.trim();
    const out = $('searchResults');
    const seg = $('searchSeg');
    if (!out) return;

    if (!q) {
        seg.innerHTML = '';
        $('inFiles').hidden = true;
        out.innerHTML = `<p class="muted search-hint">${esc(t.typeToSearch)}</p>
            <div class="sec-index">${SECTION_LIST.map(s => `<div class="sec-row"><span class="sec-ico">${s.icon}</span>
                <div class="sec-body"><a class="sec-title" href="${sectionHref(s)}">${esc(tx(s.title))}</a></div></div>`).join('')}</div>`;
        return;
    }

    const arts = search(q);
    const docs = searchDocs(q);
    const type = SEARCH_STATE.type;
    seg.innerHTML = [
        ['', t.searchAll, arts.length + docs.length],
        ['topics', t.searchTopics, arts.length],
        ['docs', t.searchDocs, docs.length]
    ].map(([k, label, n]) => `<button type="button" class="seg-btn" aria-pressed="${type === k}" onclick="setSearchType('${k}')">${esc(label)} <span class="seg-n">${n}</span></button>`).join('');

    const showArts = type !== 'docs', showDocs = type !== 'topics';
    const artHtml = arts.map(a => {
        const cat = CATEGORY_BY_ID[a.category];
        return `<a class="row" href="#/article/${encodeURIComponent(a.id)}">
            <span class="row-cat">${esc(cat ? cTitle(cat) : '')}</span>
            <span class="row-title">${highlight(aTitle(a), q)}</span>
            <span class="row-snip">${highlight(aSummary(a), q)}</span>
        </a>`;
    }).join('');
    const docHtml = docs.map(d => docRow(d, q)).join('');

    const total = (showArts ? arts.length : 0) + (showDocs ? docs.length : 0);
    if (!total) {
        out.innerHTML = `
            <div class="empty">
                ${ICON.search}
                <h3>${esc(t.noResultsTitle)}</h3>
                <p>${esc(t.noResultsSub)}</p>
            </div>
            <section class="section">
                <div class="section-head"><h2>${esc(t.suggested)}</h2></div>
                <div class="sec-index">${SECTION_LIST.map(s => `<div class="sec-row"><span class="sec-ico">${s.icon}</span>
                    <div class="sec-body"><a class="sec-title" href="${sectionHref(s)}">${esc(tx(s.title))}</a>
                    <p class="sec-links">${sectionLinks(s)}</p></div></div>`).join('')}</div>
            </section>`;
    } else {
        out.innerHTML = `
            ${showArts && arts.length ? `<section class="section first">
                <div class="section-head"><h2>${arts.length} ${esc(t.resultsFor)} "${esc(q)}"</h2></div>
                <div class="list">${artHtml}</div></section>` : ''}
            ${showDocs && docs.length ? `<section class="section${showArts && arts.length ? '' : ' first'}">
                <div class="section-head"><h2>${esc(t.searchDocs)}</h2></div>
                <div class="list">${docHtml}</div></section>` : ''}`;
    }
    searchInsideFiles(q);
}

/* البحث داخل ملفات Excel وWord — يعمل بعد عرض النتائج الأساسية */
let FILE_SEARCH_ID = 0;
async function searchInsideFiles(q) {
    const sec = $('inFiles');
    if (!sec || typeof DocView === 'undefined' || !DocView.supported() || SEARCH_STATE.type === 'topics') { if (sec) sec.hidden = true; return; }
    const tokens = norm(q).split(' ').filter(w => w.length > 1 || /\d/.test(w));
    if (!tokens.length) { sec.hidden = true; return; }
    const run = ++FILE_SEARCH_ID;
    const files = DOCUMENTS.filter(d => d.type === 'sheet' || d.type === 'word');
    sec.hidden = false;
    sec.innerHTML = `<div class="section-head"><h2>${esc(t.inFiles)}</h2></div><p class="muted">${esc(t.searchingFiles)}</p>`;

    const found = [];
    await Promise.all(files.map(async d => {
        try {
            const rows = await DocView.extractText(fileHref(docFile(d)), d.type);
            const hits = rows.filter(r => { const h = norm(r.text); return tokens.every(tk => h.includes(tk)); });
            if (hits.length) found.push({ d, hits });
        } catch { /* ملف غير متاح أو محمي */ }
    }));
    if (run !== FILE_SEARCH_ID || !$('inFiles')) return;
    if (!found.length) { sec.hidden = true; return; }
    found.sort((a, b) => b.hits.length - a.hits.length);
    sec.innerHTML = `<div class="section-head"><h2>${esc(t.inFiles)}</h2></div>
        <div class="list">${found.map(({ d, hits }) => `
            <a class="row file-hit" href="#/doc/${encodeURIComponent(d.id)}?q=${encodeURIComponent(q)}">
                <span class="row-cat">${docTag(d)}${esc(docTitle(d))} <span class="seg-n">${hits.length}</span></span>
                ${hits.slice(0, 3).map(h => `<span class="row-snip">${h.where ? `<b>${esc(t.sheet)} ${esc(h.where)}:</b> ` : ''}${highlight(h.text.slice(0, 220), q)}</span>`).join('')}
            </a>`).join('')}
        </div>`;
}

/* ------------------------- اقتراحات أثناء الكتابة ------------------------- */
let searchTimer;
let TA = null;   /* { input, box, items, active } */

function attachTypeahead(input) {
    if (!input || input.dataset.ta) return;
    input.dataset.ta = '1';
    const box = document.createElement('div');
    box.className = 'ta';
    box.id = input.id + '-ta';
    box.setAttribute('role', 'listbox');
    box.hidden = true;
    input.parentNode.appendChild(box);
    input.setAttribute('role', 'combobox');
    input.setAttribute('aria-autocomplete', 'list');
    input.setAttribute('aria-expanded', 'false');
    input.setAttribute('aria-controls', box.id);

    input.addEventListener('input', () => {
        const other = input.id === 'q' ? $('q2') : $('q');
        if (other) other.value = input.value;
        toggleClear(input.value);
        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => showTypeahead(input, box), 90);
    });
    input.addEventListener('focus', () => { if (input.value.trim()) showTypeahead(input, box); });
    input.addEventListener('blur', () => setTimeout(() => { if (TA && TA.box === box) hideTypeahead(); }, 160));
    input.addEventListener('keydown', e => {
        /* الكتابة السريعة: إن لم تُحدَّث القائمة بعد للنص الحالي، تُحدَّث فورًا قبل التنقل أو الاختيار */
        if ((e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter') && TA && TA.box === box && TA.q !== input.value) {
            clearTimeout(searchTimer);
            if (input.value.trim()) showTypeahead(input, box); else hideTypeahead();
        }
        const open = TA && TA.box === box && !box.hidden;
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            if (!open) { showTypeahead(input, box); return; }
            e.preventDefault();
            const n = TA.items.length;
            TA.active = e.key === 'ArrowDown' ? (TA.active + 1) % n : (TA.active - 1 + n) % n;
            paintActive();
        } else if (e.key === 'Enter') {
            e.preventDefault();
            const q = input.value.trim();
            const pick = open && TA.active > -1 ? TA.items[TA.active] : null;
            hideTypeahead();
            input.blur();
            location.hash = pick ? pick.href : (q ? '#/search?q=' + encodeURIComponent(q) : '#/search');
        } else if (e.key === 'Escape' && open) {
            e.stopPropagation();
            hideTypeahead();
        }
    });
}

function showTypeahead(input, box) {
    const q = input.value.trim();
    if (!q) { hideTypeahead(); return; }
    const arts = search(q).slice(0, 5);
    const docs = searchDocs(q).slice(0, 3);
    const items = [
        ...arts.map(a => {
            const cat = CATEGORY_BY_ID[a.category];
            return { href: '#/article/' + encodeURIComponent(a.id),
                     html: `<span class="ta-title">${highlight(aTitle(a), q)}</span><span class="ta-sub">${esc(cat ? cTitle(cat) : '')}</span>` };
        }),
        ...docs.map(d => ({ href: '#/doc/' + encodeURIComponent(d.id),
                            html: `<span class="ta-title">${docTag(d)}${highlight(docTitle(d), q)}</span><span class="ta-sub">${esc(t.document)}</span>` })),
        { href: '#/search?q=' + encodeURIComponent(q), html: `<span class="ta-all">${ICON.search}${esc(t.seeAllResults)}</span>`, all: true }
    ];
    TA = { input, box, items, active: -1, q: input.value };
    box.innerHTML = items.map((it, i) => `<a class="ta-item${it.all ? ' ta-more' : ''}" role="option" id="${box.id}-${i}" href="${it.href}" tabindex="-1">${it.html}</a>`).join('');
    box.querySelectorAll('.ta-item').forEach(a => a.addEventListener('mousedown', e => e.preventDefault()));
    box.querySelectorAll('.ta-item').forEach(a => a.addEventListener('click', () => { hideTypeahead(); input.blur(); }));
    box.hidden = false;
    input.setAttribute('aria-expanded', 'true');
}

function paintActive() {
    if (!TA) return;
    TA.box.querySelectorAll('.ta-item').forEach((a, i) => a.classList.toggle('active', i === TA.active));
    if (TA.active > -1) TA.input.setAttribute('aria-activedescendant', TA.box.id + '-' + TA.active);
    else TA.input.removeAttribute('aria-activedescendant');
}

function hideTypeahead() {
    if (!TA) return;
    TA.box.hidden = true;
    TA.input.setAttribute('aria-expanded', 'false');
    TA.input.removeAttribute('aria-activedescendant');
    TA = null;
}

function toggleClear(v) {
    $('qClear').classList.toggle('show', String(v).length > 0);
}

function clearSearch() {
    $('q').value = '';
    const q2 = $('q2'); if (q2) q2.value = '';
    toggleClear('');
    hideTypeahead();
    if (location.hash.startsWith('#/search')) location.hash = '#/';
    $('q').focus();
}

/* ============================== فتات التنقل ============================== */
function crumbs(items) {
    return `<nav class="crumbs" aria-label="breadcrumb">${
        items.map((it, i) => {
            const last = i === items.length - 1;
            const node = last || !it.href
                ? `<span${last ? ' aria-current="page"' : ''}>${esc(it.label)}</span>`
                : `<a href="${it.href}">${esc(it.label)}</a>`;
            return node + (last ? '' : ICON.sep);
        }).join('')
    }</nav>`;
}

/* ============================== أدوات المقال ============================== */
/* نسخ نص إلى الحافظة مع بديل للمتصفحات/الاتصالات غير الآمنة */
function copyText(text, okMsg) {
    const done = () => toast(okMsg);

    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done).catch(fallback);
    } else fallback();

    function fallback() {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.cssText = 'position:fixed;opacity:0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); done(); } catch { /* تعذّر النسخ */ }
        document.body.removeChild(ta);
    }
}

function copyLink() {
    copyText(location.href, t.copied);
}

/* نسخ خطوات عملية واحدة كنص مرقّم جاهز للّصق */
function copySteps(idx) {
    const block = STEP_BLOCKS[idx];
    if (!block) return;
    copyText(block.join('\n'), t.copiedSteps);
}

/* نسخ جدول بصيغتين معاً:
   - نص مقروء (كل صف فقرة: الاسم ثم "العمود: القيمة") للّصق في واتساب والمحادثات
   - جدول HTML للّصق في Excel / Word / البريد مع بقاء الأعمدة */
function copyTable(idx) {
    const block = TABLE_BLOCKS[idx];
    if (!block) return;
    const { head, body } = block;

    const plain = body.map(r =>
        [r[0], ...r.slice(1).map((c, i) => `${head[i + 1]}: ${c}`)].join('\n')
    ).join('\n\n');

    const html = `<table dir="${t.dir}" border="1" cellpadding="6" style="border-collapse:collapse">` +
        `<thead><tr>${head.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead>` +
        `<tbody>${body.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>` +
        `</table>`;

    if (navigator.clipboard && window.ClipboardItem && window.isSecureContext) {
        navigator.clipboard.write([new ClipboardItem({
            'text/plain': new Blob([plain], { type: 'text/plain' }),
            'text/html':  new Blob([html],  { type: 'text/html' })
        })]).then(() => toast(t.copiedTable))
            .catch(() => copyText(plain, t.copiedTable));
    } else {
        copyText(plain, t.copiedTable);
    }
}

let toastTimer;
function toast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 1900);
}

/* ============================== معاينة الصور ============================== */
let lastFocus = null;
function openLightbox(src) {
    lastFocus = document.activeElement;
    $('lightboxImg').src = src;
    $('lightbox').classList.add('open');
    $('lightbox').setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    $('lightboxClose').focus();
}
function closeLightbox() {
    $('lightbox').classList.remove('open');
    $('lightbox').setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
}

/* ============================== السايدبار ============================== */
function toggleCollapse() {
    const c = !document.body.classList.contains('collapsed');
    document.body.classList.toggle('collapsed', c);
    save(LS.collapsed, c);
    $('collapseLabel').textContent = c ? t.expand : t.collapse;
}

function openDrawer() {
    document.body.classList.add('drawer-open');
    $('overlay').classList.add('show');
    $('menuBtn').setAttribute('aria-expanded', 'true');
}
function closeDrawer() {
    document.body.classList.remove('drawer-open');
    $('overlay').classList.remove('show');
    $('menuBtn').setAttribute('aria-expanded', 'false');
}
function toggleDrawer() {
    document.body.classList.contains('drawer-open') ? closeDrawer() : openDrawer();
}

/* ============================== لوحة المفاتيح ============================== */
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        if ($('lightbox').classList.contains('open')) closeLightbox();
        else if (document.body.classList.contains('drawer-open')) closeDrawer();
    }
    /* اختصار "/" أو Ctrl+K للانتقال إلى البحث */
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
    if ((e.key === '/' && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        const box = $('q3') || $('q2') || (window.innerWidth > 767 ? $('q') : null);
        if (box) { box.focus(); box.select(); }
        else location.hash = '#/search';
    }
});

/* ================================ التشغيل ================================ */
buildIndex();

if (store(LS.collapsed, false)) document.body.classList.add('collapsed');

attachTypeahead($('q'));
if ($('mobileSearchBtn')) $('mobileSearchBtn').addEventListener('click', () => { location.hash = '#/search' + ($('q').value.trim() ? '?q=' + encodeURIComponent($('q').value.trim()) : ''); });
$('menuBtn').addEventListener('click', toggleDrawer);
$('overlay').addEventListener('click', closeDrawer);
$('langBtn').addEventListener('click', toggleLang);
$('themeBtn').addEventListener('click', toggleTheme);
$('collapseBtn').addEventListener('click', toggleCollapse);
$('qClear').addEventListener('click', clearSearch);
$('lightbox').addEventListener('click', e => { if (e.target.id === 'lightbox') closeLightbox(); });
$('lightboxClose').addEventListener('click', closeLightbox);

applyLang();
