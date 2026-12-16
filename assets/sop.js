/* ============================================================================
   دليل التعامل مع العملاء (SOP): فهرس الوحدات + صفحة الوحدة
   ----------------------------------------------------------------------------
   #/sop              فهرس الدليل: اختصارات حسب الحالة، ثم الوحدات بالترتيب
   #/sop/<وحدة>       كل مواضيع الوحدة في صفحة واحدة، مع فهرس وتنقل بين الوحدات
   #/sop/<وحدة>?t=<موضوع>   نفس الصفحة، تنتقل مباشرة إلى الموضوع
   الترتيب في data/sop.js، والنص من مواضيع قاعدة المعرفة (articleProse في app.js).
   ============================================================================ */
'use strict';

const SOP_UI = {
    ar: {
        module: n => `الوحدة ${n}`,
        startHere: 'ابدأ من هنا',
        topics: n => n === 1 ? 'موضوع واحد' : n === 2 ? 'موضوعان' : n <= 10 ? `${n} مواضيع` : `${n} موضوعًا`,
        modules: n => n <= 10 ? `${n} وحدات` : `${n} وحدة`,
        quickTitle: 'اذهب مباشرة إلى الإجراء',
        quickHint: 'اختر الحالة التي أمامك الآن، وتفتح لك الوحدة عند الإجراء الصحيح.',
        modulesTitle: 'وحدات الدليل',
        inModule: 'في هذه الوحدة',
        openTopic: 'فتح كموضوع مستقل',
        prev: 'الوحدة السابقة',
        next: 'الوحدة التالية',
        index: 'فهرس الدليل',
        partOf: 'هذا الموضوع جزء من دليل SOP',
        readModule: 'اقرأ الوحدة كاملة',
        source: 'المصدر: دليل التدريب على خدمات GlobXpay',
        systems: 'دليل الأنظمة (CMS Front وCMS Back) في دليل التدريب هو الوحدتان 21 و22، وتجده في قسم',
        notFound: 'هذه الوحدة غير موجودة. اختر وحدة من الفهرس.',
        homeSub: 'الإجراءات خطوة بخطوة'
    },
    en: {
        module: n => `Module ${n}`,
        startHere: 'Start here',
        topics: n => n === 1 ? '1 topic' : `${n} topics`,
        modules: n => `${n} modules`,
        quickTitle: 'Go straight to a procedure',
        quickHint: 'Pick the situation in front of you; the module opens at the right procedure.',
        modulesTitle: 'Handbook modules',
        inModule: 'In this module',
        openTopic: 'Open as a separate topic',
        prev: 'Previous module',
        next: 'Next module',
        index: 'Handbook contents',
        partOf: 'This topic is part of the SOP handbook',
        readModule: 'Read the whole module',
        source: 'Source: GlobXpay services training deck',
        systems: 'The systems guide (CMS Front and CMS Back) is modules 21 and 22 of the training deck. You will find it under',
        notFound: 'This module does not exist. Pick one from the contents.',
        homeSub: 'procedures step by step'
    }
};
const sopTx = () => SOP_UI[lang] || SOP_UI.ar;

/* الوحدات بمواضيعها الظاهرة فقط (الموضوع المؤرشف أو المحذوف لا يظهر) */
const SOP_MODULES = [];
const SOP_BY_TOPIC = {};
(function buildSop() {
    if (typeof SOP_GUIDE === 'undefined') return;
    SOP_GUIDE.modules.forEach(m => {
        const topics = m.topics.filter(id => ARTICLE_BY_ID[id] && !ARTICLE_BY_ID[id].archived);
        if (!topics.length) return;
        const mod = Object.assign({}, m, { topics });
        SOP_MODULES.push(mod);
        topics.forEach(id => { if (!SOP_BY_TOPIC[id]) SOP_BY_TOPIC[id] = mod; });
    });
})();

/* تسمية الوحدة: "الوحدة 13 · SOP 3". رقم الإجراء معزول حتى لا يختلط ترتيبه داخل النص العربي */
const sopLabelHtml = m => m.num
    ? `<bdi>${esc(sopTx().module(m.num))}</bdi>${m.sop ? ` · <bdi dir="ltr">${esc(m.sop)}</bdi>` : ''}`
    : esc(sopTx().startHere);
const sopAnchor = id => 'sop-' + id.replace(/[^\w-]/g, '-');
const sopHref = (m, topicId) => '#/sop/' + m.id + (topicId ? '?t=' + encodeURIComponent(topicId) : '');

/* ينتقل إلى موضوع داخل صفحة الوحدة ويحدّث الرابط دون إعادة الرسم */
function sopGo(topicId) {
    const m = SOP_BY_TOPIC[topicId];
    if (!m) return true;
    try { history.replaceState(null, '', sopHref(m, topicId)); } catch { /* */ }
    scrollToSec(sopAnchor(topicId));
    return false;
}

/* شريط أعلى صفحة الموضوع: يربطه بوحدته في الدليل */
function sopTopicBanner(id) {
    const m = SOP_BY_TOPIC[id];
    if (!m) return '';
    return `<a class="sop-banner" href="${sopHref(m, id)}">
        <span class="sop-banner-ico">${SOP_GUIDE.icon}</span>
        <span class="sop-banner-text">${esc(sopTx().partOf)}<strong>${sopLabelHtml(m)}: ${esc(tx(m.title))}</strong></span>
        <span class="sop-banner-go">${esc(sopTx().readModule)}</span>
    </a>`;
}

/* مقدمة الدليل: رمز الإجراء (SOP v2.0 (GXP-CAR-SOP-001)) لا يُقسم بين سطرين */
function sopIntroHtml() {
    return esc(tx(SOP_GUIDE.intro)).replace(/SOP v[\d.]+ \([A-Z0-9-]+\)/, m => `<bdi dir="ltr" class="nowrap">${m}</bdi>`);
}

/* بطاقة الدليل في الصفحة الرئيسية */
function sopHomeCard() {
    if (!SOP_MODULES.length) return '';
    const u = sopTx();
    const picks = (SOP_GUIDE.quick || []).filter(q => SOP_BY_TOPIC[q.topic]).slice(0, 4);
    return `<section class="section sop-home">
        <a class="sop-home-head" href="#/sop">
            <span class="sop-banner-ico">${SOP_GUIDE.icon}</span>
            <span><strong>${esc(tx(SOP_GUIDE.title))}</strong>
            <span class="sop-home-sub">${esc(u.modules(SOP_MODULES.filter(m => m.num).length))} · ${esc(u.homeSub)}</span></span>
        </a>
        <p class="sop-home-links">${picks.map(q => `<a href="${sopHref(SOP_BY_TOPIC[q.topic], q.topic)}">${esc(tx(q.label))}</a>`).join('')}</p>
    </section>`;
}

/* روابط الوحدات تحت قسم الدليل في الصفحة الرئيسية */
function sopHomeLinks() {
    return SOP_MODULES.filter(m => m.num).map(m =>
        `<a href="${sopHref(m)}">${esc(tx(m.title))}</a>`).join('');
}

function viewSop(modId, params) {
    if (!SOP_MODULES.length) { location.hash = '#/'; return; }
    markActiveNav('sop');
    if (!modId) return viewSopIndex();
    const i = SOP_MODULES.findIndex(m => m.id === modId);
    if (i < 0) return viewSopIndex(true);
    return viewSopModule(i, params.get('t') || '');
}

/* ------------------------------ فهرس الدليل ------------------------------ */
function viewSopIndex(missing) {
    const u = sopTx();
    $('topbarTitle').textContent = tx(SOP_GUIDE.title);
    const numbered = SOP_MODULES.filter(m => m.num);
    const topicCount = SOP_MODULES.reduce((n, m) => n + m.topics.length, 0);
    const doc = SOP_GUIDE.docId && DOC_BY_ID[SOP_GUIDE.docId];
    const sys = SECTION_LIST.find(s => s.id === SOP_GUIDE.systemsSection);

    const quick = (SOP_GUIDE.quick || []).filter(q => SOP_BY_TOPIC[q.topic]).map(q =>
        `<a class="sop-quick-item" href="${sopHref(SOP_BY_TOPIC[q.topic], q.topic)}">
            <span>${esc(tx(q.label))}</span>
            <span class="sop-quick-mod">${esc(SOP_BY_TOPIC[q.topic].num ? u.module(SOP_BY_TOPIC[q.topic].num) : u.startHere)}</span>
        </a>`).join('');

    const row = m => `<li class="sop-mod${m.num ? '' : ' sop-mod-start'}">
        <span class="sop-num" aria-hidden="true">${m.num || SOP_GUIDE.icon}</span>
        <div class="sop-mod-body">
            <a class="sop-mod-title" href="${sopHref(m)}">${esc(tx(m.title))}</a>
            <span class="sop-mod-meta">${sopLabelHtml(m)} · <bdi>${esc(u.topics(m.topics.length))}</bdi></span>
            <p class="sop-mod-desc">${esc(tx(m.desc))}</p>
            ${m.topics.length > 1 ? `<p class="sop-mod-topics">${m.topics.map(id =>
                `<a href="${sopHref(m, id)}">${esc(aTitle(ARTICLE_BY_ID[id]))}</a>`).join('')}</p>` : ''}
        </div>
    </li>`;

    $('view').innerHTML = `<div class="wrap-wide sop">
        ${crumbs([{ label: t.navHome, href: '#/' }, { label: tx(SOP_GUIDE.title) }])}
        <div class="page-head">
            <h1>${esc(tx(SOP_GUIDE.title))}</h1>
            <p>${sopIntroHtml()}</p>
            <p class="page-meta"><span>${esc(u.modules(numbered.length))}</span><span>${esc(u.topics(topicCount))}</span>
                ${doc ? `<a class="text-link" href="#/doc/${encodeURIComponent(doc.id)}">${esc(u.source)}</a>` : ''}</p>
        </div>
        ${missing ? `<div class="review-note" role="note">${ICON.alert}<div><p>${esc(u.notFound)}</p></div></div>` : ''}

        ${quick ? `<section class="section sop-quick" aria-labelledby="sopQuickH">
            <div class="section-head"><h2 id="sopQuickH">${esc(u.quickTitle)}</h2></div>
            <p class="sec-desc">${esc(u.quickHint)}</p>
            <div class="sop-quick-grid">${quick}</div>
        </section>` : ''}

        <section class="section" aria-labelledby="sopModsH">
            <div class="section-head"><h2 id="sopModsH">${esc(u.modulesTitle)}</h2></div>
            <ol class="sop-mods">${SOP_MODULES.map(row).join('')}</ol>
        </section>

        ${sys ? `<p class="sop-foot">${esc(u.systems)} <a class="text-link" href="${sys.href || '#/section/' + sys.id}">${esc(tx(sys.title))}</a>.</p>` : ''}
    </div>`;
    goTop();
}

/* ------------------------------ صفحة الوحدة ------------------------------ */
function viewSopModule(i, focusTopic) {
    const u = sopTx();
    const m = SOP_MODULES[i];
    const prev = SOP_MODULES[i - 1], next = SOP_MODULES[i + 1];
    $('topbarTitle').textContent = tx(m.title);

    const topics = m.topics.map(id => ARTICLE_BY_ID[id]);
    const toc = topics.length > 1 ? `<nav class="sop-toc" aria-labelledby="sopTocH">
            <h2 id="sopTocH">${esc(u.inModule)}</h2>
            <ol>${topics.map((a, k) => `<li><span class="n">${k + 1}</span><a href="${sopHref(m, a.id)}" onclick="return sopGo('${a.id}')">${esc(aTitle(a))}</a></li>`).join('')}</ol>
        </nav>` : '';

    const body = topics.map(a => {
        const doc = a.docId && DOC_BY_ID[a.docId];
        const fileBtn = (!doc && a.file)
            ? `<div class="article-tools"><a class="btn" href="${encodeURI(a.file)}" download>${ICON.down} ${esc(t.download)}</a></div>` : '';
        return `<section class="sop-topic" id="${sopAnchor(a.id)}" aria-labelledby="${sopAnchor(a.id)}-h">
            <div class="sop-topic-head">
                <h2 id="${sopAnchor(a.id)}-h">${esc(aTitle(a))}</h2>
                <a class="sop-open" href="#/article/${encodeURIComponent(a.id)}">${ICON.ext}<span>${esc(u.openTopic)}</span></a>
            </div>
            ${reviewNote(a)}
            ${fileBtn}${doc ? docCard(doc) : ''}
            <article class="prose">${articleProse(a, doc)}</article>
        </section>`;
    }).join('');

    const pagerLink = (x, dir) => x ? `<a class="sop-pager-link sop-pager-${dir}" href="${sopHref(x)}">
            <span class="sop-pager-label">${esc(dir === 'prev' ? u.prev : u.next)}</span>
            <span class="sop-pager-title">${esc(tx(x.title))}</span>
        </a>` : '<span></span>';

    $('view').innerHTML = `<div class="wrap sop">
        ${crumbs([{ label: t.navHome, href: '#/' }, { label: tx(SOP_GUIDE.title), href: '#/sop' }, { label: m.num ? u.module(m.num) : u.startHere }])}
        <div class="page-head sop-head">
            <span class="sop-badge">${sopLabelHtml(m)}</span>
            <h1>${esc(tx(m.title))}</h1>
            <p>${esc(tx(m.desc))}</p>
        </div>
        ${toc}
        ${body}
        <nav class="sop-pager" aria-label="${esc(u.index)}">
            ${pagerLink(prev, 'prev')}
            <a class="sop-pager-index" href="#/sop">${esc(u.index)}</a>
            ${pagerLink(next, 'next')}
        </nav>
    </div>`;

    const target = focusTopic && SOP_BY_TOPIC[focusTopic] === m && document.getElementById(sopAnchor(focusTopic));
    if (target) {
        /* قادم من رابط: انتقال فوري إلى الموضوع (التمرير السلس يطول في صفحة طويلة) */
        target.setAttribute('tabindex', '-1');
        target.scrollIntoView({ block: 'start', behavior: 'instant' });   /* يتجاوز scroll-behavior: smooth في CSS */
        target.focus({ preventScroll: true });
    } else {
        goTop();
    }
}
