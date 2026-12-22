/* ============================================================================
   صفحات إضافية — تُحمَّل قبل app.js وتستخدم أدواته عند العرض
   - أدوات العرض المشتركة (التاريخ، الحجم، نوع الملف، شارات)
   - صفحات شركاء التداول (الدليل، صفحة الشركة، المقارنة، رسوم المحفظة، القواعد)
   - صفحة القسم الرئيسي
   - مكتبة المستندات وصفحة عرض المستند
   ============================================================================ */
'use strict';

/* ============================== أدوات مشتركة ============================== */
function fmtDate(iso) {
    if (!iso) return '';
    const d = new Date(iso + 'T00:00:00');
    if (isNaN(d)) return iso;
    try {
        return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-JO-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
    } catch { return iso; }
}


function fmtSize(n) {
    if (!n) return '';
    if (n >= 1048576) return (n / 1048576).toFixed(1).replace(/\.0$/, '') + ' MB';
    return Math.max(1, Math.round(n / 1024)) + ' KB';
}

const DOC_TYPES = {
    pdf:    { ar: 'PDF',  en: 'PDF' },
    sheet:  { ar: 'Excel', en: 'Excel' },
    word:   { ar: 'Word', en: 'Word' },
    slides: { ar: 'PowerPoint', en: 'PowerPoint' },
    video:  { ar: 'فيديو', en: 'Video' },
    image:  { ar: 'صورة', en: 'Image' },
    file:   { ar: 'ملف', en: 'File' }
};

const docTitle = d => tx(d.title);
const docDesc  = d => tx(d.desc);
const docFile  = (d, ver) => ((ver || lang) === 'en' && d.fileEn) ? d.fileEn : d.file;
const docSizeOf = (d, ver) => ((ver || lang) === 'en' && d.fileEn) ? d.sizeEn : d.size;
const fileHref = f => encodeURI(f).replace(/#/g, '%23');

function docTag(d) {
    return `<span class="ftag ftag-${d.type}" aria-hidden="true">${esc(tx(DOC_TYPES[d.type] || DOC_TYPES.file))}</span>`;
}

function visBadge(v, always) {
    if (v === 'shareable') return `<span class="vis vis-share">${esc(t.visShareable)}</span>`;
    if (v === 'confidential') return `<span class="vis vis-conf">${ICON.lock}${esc(t.visConfidential)}</span>`;
    return always ? `<span class="vis">${esc(t.visInternal)}</span>` : '';
}


/* صف مستند في القوائم */
function docRow(d, q) {
    const cat = CATEGORY_BY_ID[d.category];
    const hl = s => q ? highlight(s, q) : esc(s);
    const meta = [
        cat ? `<span>${esc(cTitle(cat))}</span>` : '',
        d.updated ? `<span>${esc(t.updated)}: ${esc(fmtDate(d.updated))}</span>` : '',
        docSizeOf(d) ? `<span dir="ltr">${esc(fmtSize(docSizeOf(d)))}</span>` : ''
    ].filter(Boolean).join('');
    return `<div class="doc-row">
        ${docTag(d)}
        <div class="doc-main">
            <a class="doc-title" href="#/doc/${encodeURIComponent(d.id)}">${hl(docTitle(d))}</a>${visBadge(d.visibility)}
            ${docDesc(d) ? `<p class="doc-desc">${hl(docDesc(d))}</p>` : ''}
            ${meta ? `<p class="doc-meta">${meta}</p>` : ''}
        </div>
        <div class="doc-actions">
            <a class="btn btn-ghost btn-sm" href="#/doc/${encodeURIComponent(d.id)}">${ICON.eye}<span>${esc(t.view)}</span></a>
            <a class="btn btn-ghost btn-sm" href="${fileHref(docFile(d))}" download aria-label="${esc(t.download)}: ${esc(docTitle(d))}">${ICON.down}<span class="hide-sm">${esc(t.download)}</span></a>
        </div>
    </div>`;
}

/* ============================ تنسيق نصوص الشركاء ============================ */
function tbcBadge() {
    return `<span class="tbc" tabindex="0" title="${esc(tx(PT.tbcLong))}">${esc(tx(PT.tbc))}</span>`;
}

function pm(s) {
    if (s == null) return '';
    return esc(tx(s))
        .replace(/\[\[(.+?)\]\]/g, '<span class="ui-label">$1</span>')
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\s*\{tbc\}/g, ' ' + tbcBadge())
        .replace(/([\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g, '<a class="ext-link" href="mailto:$1" dir="ltr">$1</a>')
        .replace(/(\+\d{3}[\d ]{6,}\d)/g, '<bdi dir="ltr">$1</bdi>');
}

const pstd = x => (typeof x === 'string' && PARTNER_STD[x]) ? PARTNER_STD[x] : x;

function payerBadge(p, code) {
    const label = code === 'customer' ? PT.customer : code === 'none' ? PT.none : (p ? (p.payerName || p.short) : PT.client);
    return `<span class="payer payer-${code === 'customer' || code === 'none' ? code : 'client'}">${esc(tx(label))}</span>`;
}

function feeTable(p, rows, withExc) {
    if (!rows || !rows.length) return '';
    return `<div class="table-wrap"><table class="fee-table">
        <thead><tr><th>${esc(tx(PT.colWhat))}</th><th>${esc(tx(PT.colFee))}</th><th>${esc(tx(PT.colPaid))}</th>${withExc ? `<th>${esc(tx(PT.colExc))}</th>` : ''}</tr></thead>
        <tbody>${rows.map(r => `<tr>
            <td>${pm(r.what)}</td>
            <td class="fee">${pm(pstd(r.fee))}${r.tbc ? ' ' + tbcBadge() : ''}</td>
            <td>${payerBadge(p, r.payer)}</td>
            ${withExc ? `<td class="exc">${r.exc ? pm(r.exc) : '<span class="muted">—</span>'}</td>` : ''}
        </tr>`).join('')}</tbody></table></div>`;
}

function walletRowsFor(p, group) {
    const stdRows = group === 'add' ? PARTNER_STD.walletAdd : PARTNER_STD.walletOut;
    if (p.walletCustom && p.walletCustom[group]) {
        return p.walletCustom[group].map(x => typeof x === 'string' ? stdRows[x] : x).filter(Boolean);
    }
    const ov = (p.walletOverride && p.walletOverride[group]) || {};
    return Object.entries(stdRows).map(([k, r]) => Object.assign({}, r, ov[k] || {}));
}

const plist = items => items && items.length ? `<ul class="p-list">${items.map(i => `<li>${pm(i)}</li>`).join('')}</ul>` : '';
const pcallout = s => s ? `<div class="callout"><span>${pm(pstd(s))}</span></div>` : '';

/* ============================ صفحة الشركة ============================ */
function renderPartner(a) {
    const p = PARTNER_BY_ID[a.partnerId];
    if (!p) return { html: '' };
    const S = PARTNER_STD, o = p.opening || {}, c = p.card || {};
    const secs = [];

    /* 1) فتح الحساب */
    secs.push({ id: 'opening', title: PT.opening, html: `
        <h3>${pm(o.title)}</h3>
        ${(o.text || []).map(x => `<p>${pm(x)}</p>`).join('')}
        ${o.ifCall ? `<p class="p-if"><strong>${esc(tx(PARTNER_GLANCE_ROWS.find(r => r.key === 'ifCall').label))}:</strong> ${pm(o.ifCall)}</p>` : ''}
        ${o.signupTitle ? `<h3>${esc(tx(S[o.signupTitle]))}</h3><ol class="p-steps">${(o.signup || S.signup).map(x => `<li>${pm(x)}</li>`).join('')}</ol>` : ''}
        ${o.gets ? `<h3>${pm(o.gets.title)}</h3>${plist(o.gets.items)}` : ''}
        ${o.eligibility ? `<p class="p-note">${pm(o.eligibility)}</p>` : (o.signupTitle ? `<p class="p-note">${pm(S.eligibility)}</p>` : '')}
        ${pcallout(o.callout)}` });

    /* 2) الإيداع والسحب */
    /* خطوات مرقّمة في مجموعات (مثل: في البوابة ← على الهاتف)، والترقيم متصل بين المجموعات */
    const stepGroups = d => {
        let n = 0;
        return (d.groups || []).map(g => {
            const start = n; n += g.steps.length;
            return `<h4 class="p-group">${pm(g.title)}</h4>
                <ol class="p-steps p-steps-titled" style="counter-reset: s ${start}">${g.steps.map(x =>
                    `<li><strong>${pm(x.t)}</strong><span>${pm(x.d)}</span></li>`).join('')}</ol>`;
        }).join('');
    };
    /* نص الخطوات للنسخ: العنوان، ثم كل مجموعة بعنوانها وخطواتها بترقيم متصل */
    const stepsPlain = d => {
        let n = 0;
        const out = [plainMarks(tx(d.title))];
        d.groups.forEach(g => {
            out.push('', plainMarks(tx(g.title)).replace(/:?$/, ':'));
            g.steps.forEach(x => out.push(`${++n}. ${plainMarks(tx(x.t))}: ${plainMarks(tx(x.d))}`));
        });
        return out;
    };
    /* الخطوات المرقّمة تأتي مع زر «نسخ الخطوات» */
    const copyableSteps = d => (d.groups && d.groups.length) ? stepsGroup(stepGroups(d), stepsPlain(d)) : '';
    const flow = d => d ? `<div class="flow-card">
            <h3>${pm(d.title)}</h3>
            ${d.flow ? `<ol class="flow">${d.flow.map(f => `<li>${pm(f)}</li>`).join('')}</ol>` : ''}
            ${copyableSteps(d)}
            ${plist(d.notes)}
        </div>` : '';
    const stacked = [p.deposit, p.withdrawal].some(d => d && d.groups);
    secs.push({ id: 'money', title: PT.money, html: `
        <div class="flow-grid${stacked ? ' flow-grid-stack' : ''}">${flow(p.deposit)}${flow(p.withdrawal)}</div>
        ${pcallout(p.moneyCallout)}` });

    /* 3) الرسوم */
    const wc = p.walletCustom || {};
    secs.push({ id: 'fees', title: PT.fees, html: `
        <p class="p-note">${pm(PT.feesIntro)}</p>
        <h3>${esc(tx(PT.tradeFees))}</h3>${feeTable(p, p.tradeFees)}
        <h3>${esc(tx(wc.addTitle || PT.addMoney))}</h3>${feeTable(p, walletRowsFor(p, 'add'))}
        ${wc.addNote ? `<p class="p-note">${pm(wc.addNote)}</p>` : ''}
        <h3>${esc(tx(PT.cashOut))}</h3>${feeTable(p, walletRowsFor(p, 'out'))}
        ${p.otherFees ? `<h3>${esc(tx(PT.otherFees))}</h3>${feeTable(p, p.otherFees)}` : ''}` });

    /* 4) البطاقة */
    secs.push({ id: 'card', title: PT.card, html: `
        ${c.type ? `<p>${pm(c.type)}</p>` : ''}
        <h3>${esc(tx(PT.howIssued))}</h3>
        <ol class="p-steps">${(c.steps || []).map(x => `<li>${pm(x)}</li>`).join('')}</ol>
        <h3>${esc(tx(PT.cardFees))}</h3>${feeTable(p, c.fees)}
        ${c.say ? `<p class="p-note">${pm(c.say)}</p>` : ''}
        ${pcallout(c.late || S.cardLate)}
        ${c.extra ? `<div class="p-box">${pm(c.extra)}</div>` : ''}` });

    /* 5) العميل يسأل وأنت تجيب */
    const qa = (p.qa || []).map(q => pstd(q === 'late' ? 'qaLate' : q));
    secs.push({ id: 'qa', title: PT.qa, html: `
        <p class="p-note">${pm(PT.qaKey)}</p>
        <dl class="qa">${qa.map(q => `<div class="qa-item">
            <dt>${pm(q.q)}</dt>
            <dd>${q.say ? `<span class="qa-tag qa-say">${esc(tx(PT.say))}</span><span>${pm(q.say)}</span>`
                         : `<span class="qa-tag qa-do">${esc(tx(PT.do))}</span><span>${pm(q.do)}</span>`}</dd>
        </div>`).join('')}</dl>
        ${plist(p.qaNotes)}` });

    const refer = p.referTo ? `<aside class="refer-box">
            <h2>${esc(tx(PT.referTo).replace('{x}', tx(p.referTo.who)))}</h2>
            ${plist(p.referTo.items)}
            ${p.referTo.note ? `<p class="p-note">${pm(p.referTo.note)}</p>` : ''}
        </aside>` : '';
    const who = p.whoAnswers ? `<aside class="refer-box">
            <h2>${pm(p.whoAnswers.title)}</h2>${plist(p.whoAnswers.items)}
        </aside>` : '';

    const others = PARTNERS.filter(x => x.id !== p.id);
    const guide = DOC_BY_ID[PARTNER_GUIDE.docId];

    const html = `
        <dl class="facts">${p.facts.map(f => `<div><dt>${pm(f.k)}</dt><dd>${pm(f.v)}</dd></div>`).join('')}</dl>
        ${who}${refer}
        <nav class="toc" aria-label="${esc(t.contents)}">
            <span class="toc-label">${esc(t.contents)}</span>
            ${secs.map((s, i) => `<a href="javascript:void 0" onclick="scrollToSec('sec-${s.id}')"><span class="p-num">${i + 1}</span>${esc(tx(s.title))}</a>`).join('')}
        </nav>
        ${secs.map((s, i) => `<section class="p-sec" id="sec-${s.id}">
            <h2><span class="p-num">${i + 1}</span>${esc(tx(s.title))}</h2>${s.html}
        </section>`).join('')}
        <section class="section p-foot">
            <div class="section-head"><h2>${esc(t.otherClients)}</h2></div>
            <div class="chip-row">${others.map(x => `<a class="chip" href="#/article/partners.${x.id}">${esc(tx(x.short))}</a>`).join('')}</div>
        </section>
        ${guide ? `<section class="section"><div class="section-head"><h2>${esc(t.sourceDoc)}</h2></div><div class="list">${docRow(guide)}</div></section>` : ''}`;

    return { lead: tx(p.tagline), html, meta: tx(PARTNER_GUIDE.status) };
}

/* ======================= دليل الشركاء (اختيار الشركة) ======================= */
function renderPartnerHub(a) {
    const S = PARTNER_STD;
    const tools = ['partners.glance', 'partners.walletFees', 'partners.rules'].map(id => ARTICLE_BY_ID[id]).filter(Boolean);
    const guide = DOC_BY_ID[PARTNER_GUIDE.docId];
    const html = `
        <section class="section">
            <div class="section-head"><h2>${esc(tx(PT.pickTitle))}</h2></div>
            <div class="pick-grid">${PARTNERS.map(p => `
                <a class="pick" href="#/article/partners.${p.id}">
                    <span class="pick-name">${esc(tx(p.name))}</span>
                    <span class="pick-line"><span class="pick-k">${esc(tx(PT.openedBy))}</span>${pm(p.card1.opens)}</span>
                    <span class="pick-line"><span class="pick-k">${esc(tx(PT.depWdFee))}</span>${pm(p.card1.fee)}</span>
                </a>`).join('')}
            </div>
        </section>

        <section class="section">
            <div class="section-head"><h2>${esc(t.partnerTools)}</h2></div>
            <div class="list">${tools.map(x => rowArticle(x)).join('')}${guide ? docRow(guide) : ''}</div>
        </section>

        <section class="section">
            <div class="section-head"><h2>${esc(tx(PT.otherNames))}</h2></div>
            <div class="list">${PARTNER_OTHER_NAMES.map(o => `<div class="name-row">
                <span class="name-k">${esc(o.name)}</span>
                <span>${pm(o.note)}${o.link ? ` <a class="text-link" href="#/article/partners.${o.link}">${esc(tx(PARTNER_BY_ID[o.link].short))}</a>` : ''}</span>
            </div>`).join('')}</div>
        </section>

        <section class="section">
            <div class="section-head"><h2>${esc(tx(PT.labels))}</h2></div>
            <dl class="legend">
                <div><dt>${payerBadge(null, 'customer')} ${payerBadge(null, 'client')} ${payerBadge(null, 'none')}</dt><dd>${esc(tx(PT.whoPays))}</dd></div>
                <div><dt>${tbcBadge()}</dt><dd>${esc(tx(PT.tbcLong))}</dd></div>
                <div><dt><span class="ui-label">Cards › Activate</span></dt><dd>${esc(tx(PT.uiLabel))}</dd></div>
            </dl>
        </section>`;
    return { lead: lang === 'en' ? 'How to answer registration, deposit, withdrawal, fee and card questions for our eight trading clients.' : 'كيف تجيب عن أسئلة التسجيل والإيداع والسحب والرسوم والبطاقات لشركات التداول الثماني.', html, meta: tx(PARTNER_GUIDE.status) };
}

/* ============================ المقارنة السريعة ============================ */
function renderPartnerGlance() {
    const html = `
        <div class="table-wrap glance-wrap"><table class="glance">
            <thead><tr><th scope="col">${esc(tx(PT.client))}</th>${PARTNER_GLANCE_ROWS.map(r => `<th scope="col">${esc(tx(r.label))}</th>`).join('')}</tr></thead>
            <tbody>${PARTNERS.map(p => `<tr>
                <th scope="row"><a href="#/article/partners.${p.id}">${esc(tx(p.short))}</a></th>
                ${PARTNER_GLANCE_ROWS.map(r => `<td>${pm(p.glance[r.key])}</td>`).join('')}
            </tr>`).join('')}</tbody>
        </table></div>
        <p class="p-note">${pm(PT.glanceNote)}</p>`;
    return { lead: lang === 'en' ? 'Every client in one table. Open a client\'s page for the full answer.' : 'كل الشركات في جدول واحد. افتح صفحة الشركة للإجابة الكاملة.', html, wide: true, meta: tx(PARTNER_GUIDE.status) };
}

/* ============================ رسوم المحفظة ============================ */
function renderPartnerWallet() {
    const S = PARTNER_STD;
    const html = `
        <p class="p-note">${pm(PT.feesIntro)}</p>
        <h2 class="p-h2">${esc(tx(PT.addGroup))}</h2>${feeTable(null, Object.values(S.walletAdd), true)}
        <h2 class="p-h2">${esc(tx(PT.outGroup))}</h2>${feeTable(null, Object.values(S.walletOut), true)}
        <div class="callout"><span>${pm(PT.cfiExtra)} <a class="text-link" href="#/article/partners.cfi">CFI Pay</a></span></div>`;
    return { lead: tx(PT.walletIntro), html, meta: tx(PARTNER_GUIDE.status) };
}

/* ============================ القواعد العامة ============================ */
function renderPartnerRules() {
    const R = PARTNER_RULES;
    const html = `
        <div class="rule-pair">
            <div class="rule-box rule-never"><h2>${esc(tx(R.never.t))}</h2><p>${pm(R.never.d)}</p></div>
            <div class="rule-box rule-record"><h2>${esc(tx(R.record.t))}</h2><p>${pm(R.record.d)}</p></div>
        </div>
        <dl class="facts facts-list">${R.items.map(r => `<div><dt>${pm(r.t)}</dt><dd>${pm(r.d)}</dd></div>`).join('')}</dl>
        <h2 class="p-h2">${esc(tx(R.callTitle))}</h2>
        <ol class="call-steps">${R.call.map(r => `<li><strong>${pm(r.t)}</strong><span>${pm(r.d)}</span></li>`).join('')}</ol>`;
    return { lead: tx(R.intro), html, meta: tx(PARTNER_GUIDE.status) };
}

const ARTICLE_RENDERERS = {
    partner: renderPartner,
    partnerHub: renderPartnerHub,
    partnerGlance: renderPartnerGlance,
    partnerWallet: renderPartnerWallet,
    partnerRules: renderPartnerRules
};

function scrollToSec(id) {
    const elx = document.getElementById(id);
    if (elx) { elx.scrollIntoView({ behavior: 'smooth', block: 'start' }); elx.setAttribute('tabindex', '-1'); elx.focus({ preventScroll: true }); }
}

/* ============================ صفحة القسم الرئيسي ============================ */
function viewSection(id) {
    const s = SECTION_LIST.find(x => x.id === id);
    if (!s) { location.hash = '#/'; return; }
    if (s.href) { location.replace(s.href); return; }   /* قسم له صفحته الخاصة */
    markActiveNav('section/' + id);
    $('topbarTitle').textContent = tx(s.title);

    const blocks = s.cats.map(cid => {
        const c = CATEGORY_BY_ID[cid];
        const items = ARTICLES.filter(a => a.category === cid);
        const shown = items.slice(0, 6);
        return `<section class="section">
            <div class="section-head">
                <h2><a href="#/category/${cid}">${esc(cTitle(c))}</a></h2>
                ${items.length > shown.length ? `<a href="#/category/${cid}">${esc(t.viewAll)} (${items.length})</a>` : ''}
            </div>
            ${cDesc(c) ? `<p class="sec-desc">${esc(cDesc(c))}</p>` : ''}
            <div class="list">${shown.map(rowArticle).join('') || `<p class="empty-line">${esc(t.noTopics)}</p>`}</div>
        </section>`;
    }).join('');

    $('view').innerHTML = `<div class="wrap-wide">
        ${crumbs([{ label: t.navHome, href: '#/' }, { label: tx(s.title) }])}
        <div class="page-head"><h1>${esc(tx(s.title))}</h1>${s.desc ? `<p>${esc(tx(s.desc))}</p>` : ''}</div>
        ${blocks}
    </div>`;
    goTop();
}

/* ============================ مكتبة المستندات ============================ */
let DOCS_STATE = { type: '', cat: '', q: '' };

function viewDocuments(params) {
    markActiveNav('documents');
    $('topbarTitle').textContent = t.docsTitle;
    DOCS_STATE = { type: params.get('type') || '', cat: params.get('cat') || '', q: params.get('q') || '' };

    const types = ['pdf', 'sheet', 'word', 'video', 'image', 'slides', 'file'].filter(k => DOCUMENTS.some(d => d.type === k));
    const cats = [...new Set(DOCUMENTS.map(d => d.category))].filter(id => CATEGORY_BY_ID[id]);

    $('view').innerHTML = `<div class="wrap-wide">
        ${crumbs([{ label: t.navHome, href: '#/' }, { label: t.docsTitle }])}
        <div class="page-head"><h1>${esc(t.docsTitle)}</h1><p>${esc(t.docsSub)}</p></div>
        <div class="doc-filters" role="search">
            <div class="search search-inline">
                ${ICON.search}
                <input type="search" id="docQ" autocomplete="off" value="${esc(DOCS_STATE.q)}"
                       placeholder="${esc(t.filterDocs)}" aria-label="${esc(t.filterDocs)}">
            </div>
            <div class="seg" role="group" aria-label="${esc(t.type)}">
                <button type="button" class="seg-btn" data-type="" aria-pressed="${!DOCS_STATE.type}">${esc(t.allTypes)}</button>
                ${types.map(k => `<button type="button" class="seg-btn" data-type="${k}" aria-pressed="${DOCS_STATE.type === k}">${esc(tx(DOC_TYPES[k]))}</button>`).join('')}
            </div>
            <label class="sel">
                <span class="sr-only">${esc(t.category)}</span>
                <select id="docCat">
                    <option value="">${esc(t.allCats)}</option>
                    ${cats.map(id => `<option value="${id}"${DOCS_STATE.cat === id ? ' selected' : ''}>${esc(cTitle(CATEGORY_BY_ID[id]))}</option>`).join('')}
                </select>
            </label>
        </div>
        <p class="result-count" id="docCount" aria-live="polite"></p>
        <div class="list" id="docList"></div>
    </div>`;

    const sync = () => {
        const ps = new URLSearchParams();
        if (DOCS_STATE.type) ps.set('type', DOCS_STATE.type);
        if (DOCS_STATE.cat) ps.set('cat', DOCS_STATE.cat);
        if (DOCS_STATE.q) ps.set('q', DOCS_STATE.q);
        const h = '#/documents' + (ps.toString() ? '?' + ps : '');
        if (location.hash !== h) history.replaceState(null, '', h);
        renderDocList();
    };
    $('docQ').addEventListener('input', e => { DOCS_STATE.q = e.target.value; sync(); });
    $('docCat').addEventListener('change', e => { DOCS_STATE.cat = e.target.value; sync(); });
    document.querySelectorAll('.seg-btn').forEach(b => b.addEventListener('click', () => {
        DOCS_STATE.type = b.dataset.type;
        document.querySelectorAll('.seg-btn').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        sync();
    }));
    renderDocList();
    goTop();
}

function docMatches(d, q) {
    const tokens = norm(q).split(' ').filter(Boolean);
    if (!tokens.length) return true;
    const hay = norm([d.title.ar, d.title.en, d.desc.ar, d.desc.en, d.file, d.fileEn || '', (d.tags || []).join(' '),
        CATEGORY_BY_ID[d.category] ? CATEGORY_BY_ID[d.category].title : ''].join(' '));
    return tokens.every(tk => hay.includes(tk));
}

function renderDocList() {
    const { type, cat, q } = DOCS_STATE;
    const list = DOCUMENTS
        .filter(d => (!type || d.type === type) && (!cat || d.category === cat) && docMatches(d, q))
        .sort((a, b) => (b.updated || '').localeCompare(a.updated || '') || docTitle(a).localeCompare(docTitle(b)));
    $('docCount').textContent = `${list.length} ${t.docsCount}`;
    $('docList').innerHTML = list.length ? list.map(d => docRow(d, q)).join('')
        : `<div class="empty">${ICON.search}<h3>${esc(t.noDocs)}</h3></div>`;
}

/* ============================ عرض مستند ============================ */
let DOC_VER = null;

function viewDoc(id, params) {
    const d = DOC_BY_ID[id];
    if (!d) { location.hash = '#/documents'; return; }
    markActiveNav('documents');
    $('topbarTitle').textContent = docTitle(d);
    if (!DOC_VER || !d.fileEn) DOC_VER = lang;
    const ver = d.fileEn ? DOC_VER : lang;
    const file = docFile(d, ver);
    const cat = CATEGORY_BY_ID[d.category];
    const art = d.articleId && ARTICLE_BY_ID[d.articleId];
    const procId = d.id === PARTNER_GUIDE.docId ? 'partners.overview'
        : (art && ((art.steps && art.steps.length) || d.type === 'video' || d.type === 'image' || art.category === 'customerInfo')) ? art.id : null;
    const proc = procId && ARTICLE_BY_ID[procId];
    if (typeof recordDocView === 'function') recordDocView(d.id);

    $('view').innerHTML = `<div class="wrap-wide">
        ${crumbs([{ label: t.navHome, href: '#/' }, { label: t.docsTitle, href: '#/documents' }, { label: docTitle(d) }])}
        <div class="doc-head">
            ${docTag(d)}
            <div>
                <h1>${esc(docTitle(d))}</h1>
                ${docDesc(d) ? `<p>${esc(docDesc(d))}</p>` : ''}
            </div>
        </div>
        <dl class="doc-facts">
            <div><dt>${esc(t.type)}</dt><dd>${esc(tx(DOC_TYPES[d.type] || DOC_TYPES.file))}</dd></div>
            ${cat ? `<div><dt>${esc(t.category)}</dt><dd><a class="text-link" href="#/category/${cat.id}">${esc(cTitle(cat))}</a></dd></div>` : ''}
            ${d.updated ? `<div><dt>${esc(t.updated)}</dt><dd>${esc(fmtDate(d.updated))}</dd></div>` : ''}
            ${docSizeOf(d, ver) ? `<div><dt>${esc(t.size)}</dt><dd dir="ltr">${esc(fmtSize(docSizeOf(d, ver)))}</dd></div>` : ''}
            <div><dt>${esc(t.visibility)}</dt><dd>${visBadge(d.visibility, true)}</dd></div>
        </dl>
        <div class="article-tools">
            ${d.fileEn ? `<div class="seg" role="group" aria-label="${esc(t.fileVersion)}">
                <button type="button" class="seg-btn" aria-pressed="${ver === 'ar'}" onclick="setDocVer('ar','${esc(id)}')">${esc(t.arVersion)}</button>
                <button type="button" class="seg-btn" aria-pressed="${ver === 'en'}" onclick="setDocVer('en','${esc(id)}')">English</button>
            </div>` : ''}
            <a class="btn" href="${fileHref(file)}" download>${ICON.down} ${esc(t.download)}</a>
            <a class="btn btn-ghost" href="${fileHref(file)}" target="_blank" rel="noopener">${ICON.ext} ${esc(t.openNewTab)}</a>
            <button class="btn btn-ghost" onclick="copyLink()">${ICON.link} ${esc(t.copyLink)}</button>
            ${proc ? `<a class="btn btn-ghost" href="#/article/${encodeURIComponent(proc.id)}">${ICON.steps} ${esc(t.openProcedure)}</a>` : ''}
        </div>
        <div class="doc-preview" id="docPreview" aria-live="polite"><p class="muted">${esc(t.previewLoading)}</p></div>
    </div>`;

    renderPreview(d, file, params ? (params.get('q') || '') : '');
    goTop();
}

function setDocVer(v, id) {
    DOC_VER = v;
    viewDoc(id, new URLSearchParams());
}

const isPhone = () => window.matchMedia && window.matchMedia('(max-width: 767px), (pointer: coarse) and (max-width: 1023px)').matches;

function previewError(box, file, e) {
    const forbidden = e && e.code === 'forbidden';
    box.innerHTML = `<div class="preview-msg">
        ${forbidden ? ICON.lock : ICON.alert}
        <p>${esc(forbidden ? t.noAccess : t.previewFailed)}</p>
        ${forbidden ? '' : `<a class="btn" href="${fileHref(file)}" target="_blank" rel="noopener">${ICON.ext} ${esc(t.openNewTab)}</a>`}
    </div>`;
}

async function renderPreview(d, file, q) {
    const box = $('docPreview');
    if (!box) return;
    const href = fileHref(file);

    /* الملفات المحمية: نتأكد من الصلاحية أولًا حتى لا تظهر صفحة تسجيل الدخول داخل الإطار */
    if (/^restricted\//.test(file) && d.type !== 'sheet' && d.type !== 'word') {
        try {
            /* Cloudflare Access يعيد التوجيه لصفحة الدخول عند عدم الصلاحية */
            const r = await fetch(href, { method: 'HEAD', credentials: 'same-origin', redirect: 'manual' });
            if (r.type === 'opaqueredirect' || r.status === 401 || r.status === 403 || /text\/html/.test(r.headers.get('content-type') || '')) {
                if ($('docPreview') === box) previewError(box, file, { code: 'forbidden' });
                return;
            }
        } catch { /* الشبكة: نكمل بالعرض العادي */ }
        if ($('docPreview') !== box) return;
    }

    if (d.type === 'pdf') {
        if (isPhone()) {
            box.innerHTML = `<div class="preview-msg">${ICON.doc}<p>${esc(t.previewMobile)}</p>
                <a class="btn" href="${href}" target="_blank" rel="noopener">${ICON.ext} ${esc(t.openPdf)}</a></div>`;
        } else {
            box.innerHTML = `<iframe class="pdf-frame" src="${href}#view=FitH" title="${esc(docTitle(d))}"></iframe>
                <p class="preview-hint">${esc(t.pdfHint)}</p>`;
        }
        return;
    }
    if (d.type === 'video') {
        box.innerHTML = `<video class="doc-video" controls preload="metadata" playsinline ${d.poster ? `poster="${fileHref(d.poster)}"` : ''} src="${href}"></video>`;
        return;
    }
    if (d.type === 'image') {
        box.innerHTML = `<figure class="shot doc-image" tabindex="0" role="button" onclick="openLightbox('${esc(file).replace(/'/g, "\\'")}')"><img src="${href}" alt="${esc(docTitle(d))}"></figure>`;
        return;
    }
    if ((d.type === 'sheet' || d.type === 'word') && !DocView.supported()) {
        previewError(box, file);
        return;
    }
    if (d.type === 'word') {
        try {
            const html = await DocView.docxHtml(href, esc);
            if ($('docPreview') !== box) return;
            box.innerHTML = `<article class="docx prose">${html}</article>`;
        } catch (e) { previewError(box, file, e); }
        return;
    }
    if (d.type === 'sheet') {
        try {
            const book = await DocView.openXlsx(href);
            /* صفحات فارغة في الملف الأصلي لا تُعرض كتبويبات */
            const shown = [];
            for (let i = 0; i < book.sheets.length; i++) if ((await DocView.sheetRows(book, i)).length) shown.push(i);
            if ($('docPreview') !== box) return;
            if (!shown.length) { previewError(box, file); return; }
            box.innerHTML = `
                <div class="sheet-bar">
                    <div class="sheet-tabs" role="tablist"${shown.length < 2 ? ' hidden' : ''}>${shown.map(i =>
                        `<button type="button" role="tab" class="sheet-tab" data-i="${i}" aria-selected="${i === shown[0]}">${esc(book.sheets[i].name)}</button>`).join('')}</div>
                    <div class="search search-inline sheet-search">
                        ${ICON.search}
                        <input type="search" id="sheetQ" autocomplete="off" value="${esc(q)}" placeholder="${esc(t.sheetFilter)}" aria-label="${esc(t.sheetFilter)}">
                    </div>
                </div>
                <p class="result-count" id="sheetCount" aria-live="polite"></p>
                <div class="table-wrap sheet-wrap" id="sheetBody"></div>`;
            let cur = shown[0];
            if (q) {
                /* افتح أول صفحة تحتوي كلمة البحث */
                for (const i of shown) {
                    const rows = await DocView.sheetRows(book, i);
                    if (rows.some(r => rowHas(r, q))) { cur = i; break; }
                }
            }
            const draw = async () => {
                document.querySelectorAll('.sheet-tab').forEach(b => b.setAttribute('aria-selected', String(+b.dataset.i === cur)));
                const rows = await DocView.sheetRows(book, cur);
                drawSheet(rows, $('sheetQ').value);
            };
            document.querySelectorAll('.sheet-tab').forEach(b => b.addEventListener('click', () => { cur = +b.dataset.i; draw(); }));
            $('sheetQ').addEventListener('input', draw);
            draw();
        } catch (e) { previewError(box, file, e); }
        return;
    }
    previewError(box, file);
}

function rowHas(r, q) {
    const tokens = norm(q).split(' ').filter(Boolean);
    const hay = norm(r.join(' '));
    return tokens.every(tk => hay.includes(tk));
}

function drawSheet(rows, q) {
    const body = $('sheetBody');
    if (!body) return;
    const head = rows[0] || [];
    const width = Math.max(1, ...rows.map(r => r.length));
    const isHead = head.filter(Boolean).length >= Math.min(2, width);
    const data = (isHead ? rows.slice(1) : rows).filter(r => !q || rowHas(r, q));
    const LIMIT = 1500;
    const shown = data.slice(0, LIMIT);
    const cell = (v, tag) => `<${tag} dir="auto">${q ? highlight(v, q) : esc(v)}</${tag}>`;
    const pad = r => { const o = r.slice(); while (o.length < width) o.push(''); return o; };
    body.innerHTML = `<table class="sheet">
        ${isHead ? `<thead><tr>${pad(head).map(v => cell(v, 'th')).join('')}</tr></thead>` : ''}
        <tbody>${shown.map(r => `<tr>${pad(r).map(v => cell(v, 'td')).join('')}</tr>`).join('')}</tbody>
    </table>`;
    $('sheetCount').textContent = `${data.length} ${t.rowsShown}` + (data.length > LIMIT ? ` (${LIMIT})` : '');
}
