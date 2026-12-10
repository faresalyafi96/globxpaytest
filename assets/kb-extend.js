/* ============================================================================
   طبقة التوسعة — تُشغَّل بعد ملفات البيانات وقبل app.js
   ----------------------------------------------------------------------------
   1) تصنيف شركاء التداول ومواضيعه (من data/partners.js)
   2) مكتبة المستندات (من config.js + الفيديوهات + الصور)
   3) تعديلات الإدارة (data/content-overrides.js) — فوق المحتوى الأصلي دون حذفه
   4) الأقسام الرئيسية (data/sections.js)
   5) تواريخ التحديث، الروابط بين المواضيع، ملاحظات المراجعة
   6) الأسئلة الشائعة للشركاء
   لا يغيّر أي نص في ملفات المحتوى الأصلية.
   ============================================================================ */
'use strict';

/* نص ثنائي اللغة { ar, en } → النص حسب اللغة (مع الرجوع للعربية) */
function tx(o, lng) {
    if (o == null) return '';
    if (typeof o !== 'object') return String(o);
    const l = lng || (typeof lang !== 'undefined' ? lang : 'ar');
    if (o[l] != null && o[l] !== '') return o[l];
    return o.ar != null ? o.ar : (o.en || '');
}

/* إزالة رموز التنسيق: [[زر]]، **غامق**، {tbc} */
function plainMarks(s, lng) {
    const tbc = typeof PT !== 'undefined' ? tx(PT.tbc, lng) : 'TBC';
    return String(s)
        .replace(/\[\[(.+?)\]\]/g, '$1')
        .replace(/\*\*(.+?)\*\*/g, '$1')
        .replace(/\s*\{tbc\}/g, ` (${tbc})`);
}

const KB_ICON_DOC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8l-5-5z" stroke-linejoin="round"/><path d="M14 3v5h5" stroke-linecap="round"/></svg>';

/* ======================= 1) شركاء التداول ======================= */
const PARTNER_BY_ID = {};

if (typeof PARTNERS !== 'undefined') (function buildPartners() {
    const S = PARTNER_STD;
    const std = x => (typeof x === 'string' && S[x]) ? S[x] : x;
    const payerOf = (p, code) => code === 'customer' ? PT.customer : code === 'none' ? PT.none : (p ? (p.payerName || p.short) : PT.client);

    CATEGORIES.push(CATEGORY_BY_ID.partners = {
        id: 'partners',
        title: 'شركاء التداول (تطبيقات الشركاء)',
        description: 'دليل مركز الاتصال لتطبيقات الشركاء الثمانية: فتح الحساب، الإيداع والسحب، الرسوم ومن يدفعها، والبطاقة.',
        icon: typeof SECTION_ICONS !== 'undefined' ? SECTION_ICONS.partners : KB_ICON_DOC
    });
    CATEGORIES_EN.partners = {
        title: 'Trading partners (client apps)',
        description: 'Call Center guide for the eight client apps: account opening, deposits and withdrawals, fees and who pays, and cards.'
    };

    /* موضوع المستند (أُنشئ من config.js) يُنقل ليظهر بعد مواضيع الشركاء */
    const guideIdx = ARTICLES.findIndex(a => a.id === PARTNER_GUIDE.docId);
    const guideArt = guideIdx > -1 ? ARTICLES.splice(guideIdx, 1)[0] : null;

    const lines = (l, build) => { const out = []; build((...xs) => xs.forEach(x => { if (x) out.push(plainMarks(tx(x, l), l)); })); return out.join('\n'); };
    const feeLine = (p, r, l) => `${tx(r.what, l)}: ${tx(std(r.fee), l)}${r.tbc ? ' (' + tx(PT.tbc, l) + ')' : ''} · ${tx(PT.colPaid, l)}: ${tx(payerOf(p, r.payer), l)}`;

    function partnerText(p, l) {
        return lines(l, push => {
            push(p.tagline);
            (p.facts || []).forEach(f => push(tx(f.k, l) + ': ' + tx(f.v, l)));
            if (p.referTo) { push(p.referTo.note); p.referTo.items.forEach(i => push(i)); }
            if (p.whoAnswers) p.whoAnswers.items.forEach(i => push(i));
            const o = p.opening || {};
            push(o.title); (o.text || []).forEach(i => push(i)); push(o.ifCall);
            if (o.signupTitle) (o.signup || S.signup).forEach(i => push(i));
            if (o.gets) o.gets.items.forEach(i => push(i));
            push(o.eligibility, std(o.callout));
            ['deposit', 'withdrawal'].forEach(k => {
                const d = p[k];
                if (!d) return;
                push(d.title);
                (d.groups || []).forEach(g => { push(g.title); g.steps.forEach(x => push(tx(x.t, l) + ': ' + tx(x.d, l))); });
                (d.notes || []).forEach(i => push(i));
            });
            push(p.moneyCallout);
            (p.tradeFees || []).concat(p.otherFees || []).forEach(r => push(feeLine(p, r, l)));
            const c = p.card || {};
            push(c.type); (c.steps || []).forEach(i => push(i));
            (c.fees || []).forEach(r => push(feeLine(p, r, l)));
            push(c.say, c.late, c.extra);
            (p.qa || []).forEach(q => { q = std(q === 'late' ? 'qaLate' : q); push(q.q, q.say, q.do); });
            (p.qaNotes || []).forEach(i => push(i));
        });
    }

    const add = (a, en) => {
        ARTICLES.push(a); ARTICLE_BY_ID[a.id] = a;
        if (en) { ARTICLES_EN[a.id] = en; if (a.type) a.summaryEn = en.content.split('\n')[0]; }
        return a;
    };
    const base = { category: 'partners', images: [], steps: [], updated: PARTNER_GUIDE.updated, sourceDoc: PARTNER_GUIDE.docId };

    /* نظرة عامة — صفحة اختيار الشركة */
    const overviewText = l => lines(l, push => {
        push(PT.pickTitle);
        PARTNERS.forEach(p => push(tx(p.name, l) + ': ' + tx(p.tagline, l)));
        push(PT.otherNames);
        PARTNER_OTHER_NAMES.forEach(o => push(o.name + ': ' + tx(o.note, l)));
        push(PT.whoPays, PT.tbcLong, PT.uiLabel);
    });
    add(Object.assign({}, base, {
        id: 'partners.overview', type: 'partnerHub',
        title: 'دليل مركز الاتصال السريع: تطبيقات الشركاء',
        content: overviewText('ar'),
        summary: 'كيف تجيب عن أسئلة التسجيل والإيداع والسحب والرسوم والبطاقات لشركات التداول الثماني.',
        tags: ['شركاء', 'تداول', 'Traze', 'NCM', 'Al Salam Invest', 'RiverPrime', 'AT Securities']
    }), { title: 'Client apps: Call Center quick guide', content: 'How to answer registration, deposit, withdrawal, fee and card questions for our eight trading clients.\n' + overviewText('en') });

    PARTNERS.forEach((p, i) => {
        PARTNER_BY_ID[p.id] = p;
        p.n = i + 1;
        add(Object.assign({}, base, p.updated ? { updated: p.updated } : {}, {
            id: 'partners.' + p.id, type: 'partner', partnerId: p.id,
            title: p.name.ar,
            summary: p.tagline.ar,
            content: partnerText(p, 'ar'),
            tags: [...new Set([p.short.ar, p.short.en, p.name.en, ...(p.aliases || [])])]
        }), { title: p.name.en, content: partnerText(p, 'en') });
    });

    const glanceText = l => lines(l, push => {
        PARTNER_GLANCE_ROWS.forEach(r => PARTNERS.forEach(p => push(`${tx(p.short, l)}: ${tx(r.label, l)}: ${tx(p.glance[r.key], l)}`)));
        push(PT.glanceNote);
    });
    add(Object.assign({}, base, {
        id: 'partners.glance', type: 'partnerGlance',
        title: 'مقارنة سريعة بين الشركات الثماني',
        summary: 'العملة، من يفتح الحساب، الإيداع والسحب، الرسوم ومن يدفعها، والبطاقة والتوصيل لكل شركة في جدول واحد.',
        content: glanceText('ar'),
        tags: ['مقارنة', 'جدول', 'glance', 'comparison']
    }), { title: 'At a glance: all eight clients', content: 'Currency, who opens the account, deposits and withdrawals, fees and who pays, card and delivery for every client in one table.\n' + glanceText('en') });

    const walletRows = (grp) => Object.values(grp);
    const walletText = l => lines(l, push => {
        push(PT.walletIntro);
        walletRows(S.walletAdd).concat(walletRows(S.walletOut)).forEach(r => { push(feeLine(null, r, l)); push(r.exc); });
        push(PT.cfiExtra);
    });
    add(Object.assign({}, base, {
        id: 'partners.walletFees', type: 'partnerWallet',
        title: 'رسوم المحفظة لعملاء الشركاء: إضافة الأموال والسحب',
        summary: 'رسوم GlobXpay المعتادة لإضافة الأموال والسحب لجميع الشركات، مع الاستثناءات لكل شركة.',
        content: walletText('ar'),
        tags: ['رسوم المحفظة', 'كليك', 'صراف', 'wallet fees', 'ATM', 'CliQ']
    }), { title: 'Wallet fees for client apps: adding money and cashing out', content: 'GlobXpay standard fees for adding money and cashing out, for all clients, with each client\'s exceptions.\n' + walletText('en') });

    const rulesText = l => lines(l, push => {
        push(PARTNER_RULES.intro);
        [PARTNER_RULES.never, PARTNER_RULES.record].concat(PARTNER_RULES.items).forEach(r => push(tx(r.t, l) + ': ' + tx(r.d, l)));
        push(PARTNER_RULES.callTitle);
        PARTNER_RULES.call.forEach((r, i) => push(`${i + 1}. ${tx(r.t, l)}: ${tx(r.d, l)}`));
    });
    add(Object.assign({}, base, {
        id: 'partners.rules', type: 'partnerRules',
        title: 'قواعد عامة لجميع الشركات',
        summary: 'ما لا تطلبه أبدًا، ما تسجّله دائمًا، الأهلية وحد الرصيد، وخطوات كل مكالمة.',
        content: rulesText('ar'),
        tags: ['قواعد', 'تصعيد', 'rules', 'escalate']
    }), { title: 'Rules for all clients', content: 'What never to ask for, what to always record, eligibility, balance cap and the five steps of every call.\n' + rulesText('en') });

    if (guideArt) add(guideArt);

    /* الأسئلة الشائعة لكل شركة */
    PARTNERS.forEach(p => (p.qa || []).forEach(q => {
        q = std(q === 'late' ? 'qaLate' : q);
        FAQS.push({ qa: true, group: 'partners.' + p.id, q: q.q, say: q.say, do: q.do, articleId: 'partners.' + p.id });
    }));
})();

/* ======================= 2) المستندات ======================= */
const DOCUMENTS = [];
const DOC_BY_ID = {};

function docType(file) {
    const ext = (String(file).split('?')[0].split('.').pop() || '').toLowerCase();
    if (ext === 'pdf') return 'pdf';
    if (['xlsx', 'xlsm', 'xls', 'csv'].includes(ext)) return 'sheet';
    if (['docx', 'doc'].includes(ext)) return 'word';
    if (['pptx', 'ppt'].includes(ext)) return 'slides';
    if (['mp4', 'webm', 'mov'].includes(ext)) return 'video';
    if (['png', 'jpg', 'jpeg', 'gif', 'webp'].includes(ext)) return 'image';
    return 'file';
}

function addDocument(d) {
    if (!d || !d.id || !d.file || DOC_BY_ID[d.id]) return;
    d.type = d.type || docType(d.file);
    d.visibility = d.visibility || 'internal';
    d.tags = d.tags || [];
    DOCUMENTS.push(d);
    DOC_BY_ID[d.id] = d;
    const a = d.articleId && ARTICLE_BY_ID[d.articleId];
    if (a && !a.docId && d.type !== 'video' && d.type !== 'image') a.docId = d.id;
}

(function buildDocuments() {
    const cfgFiles = (typeof config !== 'undefined' && Array.isArray(config.files)) ? config.files : [];
    const info = (typeof config !== 'undefined' && config.fileInfo) || {};
    const FE = typeof FORMS_EN !== 'undefined' ? FORMS_EN : {};
    const FSE = typeof FORM_STEPS_EN !== 'undefined' ? FORM_STEPS_EN : {};

    cfgFiles.forEach((f, i) => {
        const id = f.id || ('forms.f' + i);
        const a = ARTICLE_BY_ID[id];
        const titleEn = FE[f.name] || f.nameEn || f.name;
        if (a) {
            if (f.tags) a.tags = [...new Set([...(a.tags || []), ...f.tags])];
            if (f.updated) a.updated = f.updated;
            if (f.visibility) a.visibility = f.visibility;
            if (!ARTICLES_EN[id] && (titleEn !== f.name || f.descriptionEn)) {
                ARTICLES_EN[id] = { title: titleEn, content: [f.descriptionEn, ...(FSE[f.file] || [])].filter(Boolean).join('\n') };
            }
        }
        addDocument({
            id, articleId: a ? id : null,
            title: { ar: String(f.name).trim(), en: titleEn.trim() },
            desc: { ar: f.description || '', en: f.descriptionEn || '' },
            file: f.file, fileEn: f.fileEn, size: f.size, sizeEn: f.sizeEn,
            category: f.category || 'forms', updated: f.updated, visibility: f.visibility, tags: f.tags
        });
    });

    /* ملفات مرفقة بمواضيع أخرى (مثل نموذج التعهد) */
    ARTICLES.forEach(a => {
        if (!a.file || DOC_BY_ID[a.id]) return;
        const m = info[a.file] || {};
        if (m.updated) a.updated = a.updated || m.updated;
        if (m.visibility) a.visibility = a.visibility || m.visibility;
        if (m.tags) a.tags = [...new Set([...(a.tags || []), ...m.tags])];
        addDocument({
            id: a.id, articleId: a.id,
            title: { ar: a.title, en: (ARTICLES_EN[a.id] && ARTICLES_EN[a.id].title) || m.nameEn || a.title },
            desc: { ar: m.description || '', en: m.descriptionEn || '' },
            file: a.file, size: m.size, category: a.category, updated: m.updated, visibility: m.visibility, tags: m.tags
        });
    });

    /* الفيديوهات التوضيحية */
    if (typeof ARTICLE_VIDEOS !== 'undefined') Object.entries(ARTICLE_VIDEOS).forEach(([artId, vids]) => {
        const a = ARTICLE_BY_ID[artId];
        vids.forEach(v => {
            const dur = Math.floor(v.secs / 60) + ':' + String(v.secs % 60).padStart(2, '0');
            addDocument({
                id: 'video.' + v.file.replace(/\.\w+$/, ''), articleId: artId, type: 'video',
                title: { ar: v.title, en: (typeof VIDEO_TITLES_EN !== 'undefined' && VIDEO_TITLES_EN[v.file]) || v.title },
                desc: { ar: `فيديو توضيحي (${dur} دقيقة) مرفق بموضوع: ${a ? a.title : ''}`, en: `Video walkthrough (${dur} min) for: ${a && ARTICLES_EN[artId] ? ARTICLES_EN[artId].title : (a ? a.title : '')}` },
                file: 'videos/' + v.file, poster: 'videos/' + v.file.replace(/\.\w+$/, '.jpg'),
                size: Math.round(parseFloat(v.mb) * 1048576), duration: v.secs,
                category: a ? a.category : 'forms', visibility: 'internal', tags: ['فيديو', 'video']
            });
        });
    });

    /* صور جاهزة للإرسال (قسم الصور) */
    ARTICLES.filter(a => a.category === 'media' && a.images && a.images.length).forEach(a => {
        a.images.forEach((src, k) => addDocument({
            id: 'img.' + a.id + (k ? '.' + k : ''), articleId: a.id, type: 'image',
            title: { ar: a.title, en: (ARTICLES_EN[a.id] && ARTICLES_EN[a.id].title) || a.title },
            desc: { ar: a.summary || '', en: '' },
            file: src, category: 'media', visibility: 'shareable', tags: a.tags
        }));
    });
})();

/* ======================= 3) تعديلات الإدارة ======================= */
/* المعاينة: صفحة الإدارة تحفظ مسودة في هذا المتصفح فقط وتفتح الموقع بوضع المعاينة */
let KB_PREVIEW = false;
const KB_OVERRIDES = (function () {
    /* صفحة الإدارة تحتاج المحتوى الأصلي دون تعديلات لتقارن به */
    if (typeof KB_ADMIN_MODE !== 'undefined' && KB_ADMIN_MODE) return {};
    let ov = typeof CONTENT_OVERRIDES !== 'undefined' ? CONTENT_OVERRIDES : {};
    try {
        if (localStorage.getItem('gxkb:preview') === '1') {
            const draft = JSON.parse(localStorage.getItem('gxkb:draft') || 'null');
            if (draft) { ov = draft; KB_PREVIEW = true; }
        }
    } catch { /* التخزين غير متاح */ }
    return ov || {};
})();

(function applyOverrides(ov) {
    const cats = ov.categories || {};
    Object.entries(cats).forEach(([id, c]) => {
        let cat = CATEGORY_BY_ID[id];
        if (!cat) {
            cat = { id, title: c.title || id, description: c.description || '', icon: KB_ICON_DOC, isNew: true };
            CATEGORIES.push(cat);
            CATEGORY_BY_ID[id] = cat;
        } else {
            if (c.title) cat.title = c.title;
            if (c.description != null) cat.description = c.description;
        }
        if (c.titleEn || c.descriptionEn) {
            const prev = CATEGORIES_EN[id] || {};
            CATEGORIES_EN[id] = { title: c.titleEn || prev.title || cat.title, description: c.descriptionEn != null ? c.descriptionEn : (prev.description || '') };
        }
        if (c.section) cat.section = c.section;
    });

    Object.entries(ov.articles || {}).forEach(([id, o]) => {
        let a = ARTICLE_BY_ID[id];
        if (!a) {
            if (!o.title || !o.category) return;
            a = { id, category: o.category, title: o.title, content: '', tags: [], images: [], steps: [], isNew: true };
            ARTICLES.push(a);
            ARTICLE_BY_ID[id] = a;
        }
        if (o.archived) { a.archived = true; return; }
        if (o.title) a.title = o.title;
        if (o.category && CATEGORY_BY_ID[o.category]) a.category = o.category;
        if (o.content != null && !a.type) {
            a.content = o.content;
            a.steps = []; a.intro = ''; a.notes = ''; a.ltrSteps = false;
            a.overridden = true;
        }
        a.summary = makeSummary(a.content || '');
        if (o.tags) a.tags = [...new Set([...(a.tags || []), ...o.tags])];
        if (o.visibility) a.visibility = o.visibility;
        if (o.updated) a.updated = o.updated;
        if (o.review) a.review = { ar: o.review, en: o.reviewEn || o.review };
        if (o.docId) a.docId = o.docId;
        if (o.titleEn || o.contentEn) {
            const prev = ARTICLES_EN[id] || {};
            ARTICLES_EN[id] = {
                title: o.titleEn || prev.title || a.title,
                content: o.contentEn != null ? o.contentEn : (prev.content || a.content)
            };
            if (o.contentEn != null) a.overriddenEn = true;
        } else if (a.overridden && ARTICLES_EN[id] && o.content != null) {
            /* النص العربي تغيّر والإنجليزي لم يُحدَّث — يُعرض العربي حتى لا تظهر معلومة قديمة */
            ARTICLES_EN[id] = { title: ARTICLES_EN[id].title, content: a.content };
        }
        a.edited = true;
    });

    (ov.documents || []).forEach(d => {
        if (!d || !d.id) return;
        const cur = DOC_BY_ID[d.id];
        if (cur) {
            /* تعديل مستند موجود: الحقول المذكورة فقط */
            if (d.title)         cur.title = { ar: d.title, en: d.titleEn || cur.title.en || d.title };
            else if (d.titleEn)  cur.title = { ar: cur.title.ar, en: d.titleEn };
            if (d.description != null || d.descriptionEn != null) {
                cur.desc = { ar: d.description != null ? d.description : cur.desc.ar,
                             en: d.descriptionEn != null ? d.descriptionEn : (cur.desc.en || '') };
            }
            ['file', 'fileEn', 'size', 'sizeEn', 'category', 'updated', 'visibility'].forEach(k => { if (d[k] != null && d[k] !== '') cur[k] = d[k]; });
            if (d.file) cur.type = docType(d.file);
            if (d.tags) cur.tags = [...new Set([...(cur.tags || []), ...d.tags])];
            if (d.archived) cur.archived = true;
            cur.edited = true;
            return;
        }
        if (!d.file || d.archived) return;
        addDocument({
            id: d.id, articleId: d.articleId || null,
            title: { ar: d.title || d.titleEn || d.file, en: d.titleEn || d.title || d.file },
            desc: { ar: d.description || '', en: d.descriptionEn || d.description || '' },
            file: d.file, fileEn: d.fileEn, size: d.size, category: d.category || 'forms',
            updated: d.updated, visibility: d.visibility, tags: d.tags || [], isNew: true
        });
    });

    /* المؤرشف: يُخفى من القوائم والبحث ويبقى متاحًا برابطه المباشر */
    for (let i = ARTICLES.length - 1; i >= 0; i--) if (ARTICLES[i].archived) ARTICLES.splice(i, 1);
    for (let i = DOCUMENTS.length - 1; i >= 0; i--) if (DOCUMENTS[i].archived) DOCUMENTS.splice(i, 1);
})(KB_OVERRIDES);

/* ======================= 4) الأقسام ======================= */
const SECTION_LIST = [];
const CAT_SECTION = {};

(function buildSections() {
    const defs = (typeof SECTIONS !== 'undefined' ? SECTIONS : []).map(s => Object.assign({}, s, { cats: [...s.cats] }));
    const fallback = Object.assign({}, typeof SECTION_FALLBACK !== 'undefined' ? SECTION_FALLBACK : { id: 'other', title: { ar: 'مراجع أخرى', en: 'Other references' }, icon: KB_ICON_DOC }, { cats: [] });

    /* تصنيف أضيف من الإدارة مع تحديد القسم */
    CATEGORIES.forEach(c => {
        if (!c.section) return;
        defs.forEach(s => { s.cats = s.cats.filter(x => x !== c.id); });
        const target = defs.find(s => s.id === c.section);
        if (target) target.cats.push(c.id);
    });

    const placed = new Set();
    defs.forEach(s => s.cats.forEach(id => placed.add(id)));
    CATEGORIES.forEach(c => { if (!placed.has(c.id)) fallback.cats.push(c.id); });
    if (fallback.cats.length) defs.push(fallback);

    /* تصنيف بلا مواضيع ظاهرة (مثلًا بعد أرشفة كل مواضيعه) لا يظهر في القوائم */
    const used = new Set(ARTICLES.map(a => a.category));
    defs.forEach(s => {
        s.cats = s.cats.filter(id => CATEGORY_BY_ID[id] && used.has(id));
        if (!s.cats.length) return;      /* قسم فارغ لا يظهر */
        SECTION_LIST.push(s);
        s.cats.forEach(id => { CAT_SECTION[id] = s; });
    });
})();

/* ======================= 5) التواريخ والروابط والمراجعة ======================= */
const UPDATE_LIST = [].concat(KB_OVERRIDES.updates || [], typeof UPDATES !== 'undefined' ? UPDATES : [])
    .filter(u => u && u.date)
    .sort((a, b) => b.date.localeCompare(a.date));

UPDATE_LIST.forEach(u => (u.items || []).forEach(id => {
    const a = ARTICLE_BY_ID[id];
    if (a && !a.updated) a.updated = u.date;
}));

(function buildRelated() {
    const extra = {};
    const link = (x, y) => { if (x === y) return; (extra[x] = extra[x] || []).push(y); };
    if (typeof RELATED !== 'undefined') Object.entries(RELATED).forEach(([k, list]) => list.forEach(v => { link(k, v); link(v, k); }));

    const partnerTools = ['partners.glance', 'partners.walletFees', 'partners.rules'];
    ARTICLES.forEach(a => {
        let base = a.relatedArticles || [];
        if (a.category === 'partners' || a.isNew || !a.relatedArticles) {
            base = ARTICLES.filter(x => x.category === a.category && x.id !== a.id).slice(0, 4).map(x => x.id);
        }
        if (a.type === 'partner') base = partnerTools.concat(PARTNER_GUIDE.docId);
        a.relatedArticles = [...new Set([...(extra[a.id] || []), ...base])]
            .filter(id => id !== a.id && ARTICLE_BY_ID[id] && !ARTICLE_BY_ID[id].archived)
            .slice(0, 6);
    });

    if (typeof REVIEW !== 'undefined') Object.entries(REVIEW).forEach(([id, r]) => {
        if (ARTICLE_BY_ID[id] && !ARTICLE_BY_ID[id].review) ARTICLE_BY_ID[id].review = r;
    });
})();

/* ======================= 6) مجموعات الأسئلة الشائعة ======================= */
FAQS.forEach(f => { if (!f.group) f.group = f.category || 'troubleshooting'; });
