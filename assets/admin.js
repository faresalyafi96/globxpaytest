/* ============================================================================
   صفحة الإدارة — Content admin
   ----------------------------------------------------------------------------
   • تقرأ المحتوى الأصلي (بدون تعديلات) + التعديلات المنشورة (CONTENT_OVERRIDES).
   • كل تعديل يُحفظ في "مسودة" داخل هذا المتصفح (localStorage: gxkb:draft).
     الملفات المرفوعة تُحفظ في IndexedDB حتى تُنزَّل الحزمة.
   • "معاينة في الموقع" تفتح index.html بوضع المعاينة (gxkb:preview = 1).
   • "تنزيل حزمة التحديث" ينتج ملف zip فيه data/content-overrides.js والملفات.
   • لا شيء يُحذف من المحتوى الأصلي: التعديل طبقة فوقه، والإخفاء "أرشفة".
   ============================================================================ */
'use strict';

/* ------------------------------- النصوص ------------------------------- */
const AS = {
    ar: {
        title: 'إدارة المحتوى', sub: 'قاعدة المعرفة · GlobXpay', adminsOnly: 'للمشرفين فقط', backToSite: 'العودة للموقع', langBtn: 'English',
        tabTopics: 'المواضيع', tabCats: 'التصنيفات', tabDocs: 'المستندات', tabUpdates: 'آخر التحديثات', tabPublish: 'المراجعة والنشر',
        draftNone: 'لا توجد تعديلات غير منشورة', draftN: 'تعديلات غير منشورة في المسودة: {n}',
        preview: 'معاينة في الموقع', download: 'تنزيل حزمة التحديث',
        search: 'ابحث بالعنوان أو المعرّف', allCats: 'كل التصنيفات', allTypes: 'كل الأنواع',
        newTopic: 'موضوع جديد', newCat: 'تصنيف جديد', newDoc: 'مستند جديد', newUpdate: 'تحديث جديد',
        stNew: 'جديد', stEdited: 'معدّل', stUnpub: 'غير منشور', stArchived: 'مؤرشف', stGuide: 'دليل الشركاء',
        pickTopic: 'اختر موضوعًا من القائمة لتعديله، أو أضف موضوعًا جديدًا.',
        pickCat: 'اختر تصنيفًا لتعديل اسمه ووصفه وقسمه، أو أضف تصنيفًا جديدًا.',
        pickDoc: 'اختر مستندًا لتعديل بياناته أو رفع نسخة أحدث، أو أضف مستندًا جديدًا.',
        noResults: 'لا توجد نتائج.',
        fTitleAr: 'العنوان بالعربية', fTitleEn: 'العنوان بالإنجليزية', fCat: 'التصنيف', fTextAr: 'النص بالعربية', fTextEn: 'النص بالإنجليزية',
        fTags: 'كلمات بحث إضافية', fTagsHint: 'افصل بينها بفاصلة. تساعد الموظفين على إيجاد الموضوع بكلمات مختلفة.',
        fVis: 'مستوى السرية', fUpdated: 'تاريخ آخر تحديث', fUpdatedHint: 'يُضبط تلقائيًا على تاريخ اليوم عند تغيير النص.',
        fReviewAr: 'ملاحظة مراجعة بالعربية', fReviewEn: 'ملاحظة مراجعة بالإنجليزية', fReviewHint: 'تظهر أعلى الموضوع بلون مختلف، مثل: "السعر بحاجة لتأكيد".',
        fDoc: 'مستند مرفق', none: 'بدون', optional: 'اختياري',
        visDefault: 'بدون تحديد (داخلي)', visShareable: 'يمكن مشاركته مع العميل', visInternal: 'داخلي، للموظفين فقط', visConfidential: 'سري، لفئة محددة',
        save: 'حفظ في المسودة', saved: 'حُفظ في المسودة', nothingChanged: 'لم يتغيّر شيء',
        restore: 'التراجع إلى الأصل', restoreQ: 'سيُلغى كل ما عدّلته على هذا العنصر ويعود كما هو في المحتوى الأصلي. متابعة؟', restored: 'عاد العنصر إلى أصله',
        archive: 'أرشفة', unarchive: 'إلغاء الأرشفة', archiveQ: 'سيُخفى هذا العنصر من القوائم والبحث، ويبقى محفوظًا ويمكن إعادته في أي وقت. متابعة؟', archived: 'أُرشف العنصر', unarchived: 'أُلغيت الأرشفة',
        delDraft: 'حذف من المسودة', delDraftQ: 'هذا العنصر لم يُنشر بعد. حذفه من المسودة؟', deleted: 'حُذف من المسودة',
        archivedNote: 'هذا العنصر مؤرشف: لا يظهر في القوائم ولا البحث، ويبقى متاحًا برابطه المباشر.',
        typedNote: 'هذا الموضوع يُبنى تلقائيًا من ملف دليل الشركاء (data/partners.js)، لذلك لا يُعدَّل نصه من هنا. يمكنك تعديل العنوان ومستوى السرية وإضافة ملاحظة مراجعة. لتغيير الرسوم أو الخطوات، أرسل المعلومة الجديدة لتُحدَّث في ذلك الملف.',
        enStale: 'غيّرت النص العربي ولم تغيّر الإنجليزي. سيرى من يقرأ بالإنجليزية النص العربي حتى تحدّث الإنجليزي.',
        enKeep: 'النص الإنجليزي ما زال صحيحًا، أبقِه كما هو',
        enEmpty: 'لا توجد نسخة إنجليزية، فيظهر النص العربي لمن يقرأ بالإنجليزية.',
        original: 'المحتوى الأصلي قبل التعديل', originalEn: 'الأصل بالإنجليزية',
        fmtTitle: 'طريقة الكتابة',
        fmtRows: [
            ['1. افتح التطبيق', 'خطوة مرقّمة، مع زر نسخ للخطوات'],
            ['• نص', 'نقطة في قائمة'],
            ['عنوان قصير:', 'سطر ينتهي بنقطتين يصبح عنوانًا فرعيًا'],
            ['| العمود | العمود |', 'صف في جدول؛ أول صف هو رأس الجدول'],
            ['⚠️ تنبيه', 'سطر يبدأ بـ ⚠️ يظهر كتنبيه بارز'],
            ['سطر فارغ', 'يفصل بين الفقرات']
        ],
        unsaved: 'لديك تعديلات لم تُحفظ في المسودة. تجاهلها؟',
        required: 'أكمل الحقول المطلوبة: {f}',
        id: 'المعرّف', openInSite: 'فتح في الموقع', topicsN: '{n} موضوع',
        fDescAr: 'الوصف بالعربية', fDescEn: 'الوصف بالإنجليزية', fSection: 'القسم الرئيسي', sectionAuto: 'تلقائي (مراجع أخرى)',
        catGenerated: 'هذا التصنيف يُبنى من دليل الشركاء؛ يمكن تعديل اسمه ووصفه فقط.',
        catEmpty: 'لا يظهر التصنيف في الموقع حتى يحتوي موضوعًا واحدًا على الأقل. أضف موضوعًا من تبويب المواضيع واختر هذا التصنيف.',
        fFileAr: 'الملف (العربي أو الوحيد)', fFileEn: 'النسخة الإنجليزية من الملف', chooseFile: 'اختر ملفًا', replaceFile: 'رفع نسخة أحدث',
        fileHint: 'PDF أو Word أو Excel أو صورة أو فيديو. لا يُحذف الملف القديم من الخادم.',
        pendingUpload: 'سيُضاف مع حزمة التحديث', currentFile: 'الملف الحالي',
        confWarn: 'هذا الملف ليس في المجلد المحمي restricted/، فيستطيع فتحه كل من يدخل الموقع. انقله ليفتحه فقط من تسمح لهم سياسة الوصول الخاصة.',
        moveRestricted: 'نقل إلى المجلد المحمي', movedNote: 'سيُنقل الملف إلى restricted/ مع حزمة التحديث. بعد النشر احذف النسخة القديمة من مكانها السابق.', moveFail: 'تعذّر جلب الملف. افتح الصفحة من الموقع المنشور وحاول مجددًا.',
        confUpload: 'الملفات السرية تُحفظ في المجلد المحمي restricted/.',
        linkedTo: 'مرتبط بالموضوع', fileMissing: 'اختر الملف أولًا',
        fDate: 'التاريخ', fUpdTitleAr: 'عنوان التحديث بالعربية', fUpdTitleEn: 'عنوان التحديث بالإنجليزية',
        fItems: 'المواضيع والمستندات المعنية', itemsHint: 'العناصر التي عدّلتها في هذه المسودة. أول عنصر هو رابط التحديث.', itemsNone: 'لم تعدّل أي موضوع أو مستند بعد.',
        updHint: 'تظهر التحديثات في الصفحة الرئيسية تحت "أُضيف أو حُدّث مؤخرًا"، ويصبح تاريخها تاريخ آخر تحديث للمواضيع المذكورة.',
        updPublished: 'منشور', updDraft: 'في المسودة', remove: 'إزالة', addUpdate: 'إضافة التحديث', updAdded: 'أُضيف التحديث إلى المسودة',
        pubLead: 'صفحة الإدارة لا تغيّر الموقع مباشرة. تُحفظ تعديلاتك كمسودة في هذا المتصفح فقط، ثم تنزّلها كحزمة تحديث يرفعها المسؤول التقني إلى الموقع.',
        steps: ['راجع قائمة التعديلات، وافتح المعاينة لترى الموقع كما سيظهر للموظفين.', 'نزّل حزمة التحديث (ملف zip).', 'فكّ الحزمة داخل مجلد الموقع واستبدل الملفات عند السؤال، ثم انشر الموقع كالمعتاد. التفاصيل في README.md.'],
        changesTitle: 'التعديلات في المسودة', noChanges: 'لا توجد تعديلات. كل ما في المسودة منشور بالفعل.',
        opAdded: 'إضافة', opEdited: 'تعديل', opArchived: 'أرشفة', opUnarchived: 'إلغاء أرشفة', opRestored: 'إرجاع إلى الأصل', opRemoved: 'إزالة',
        kTopic: 'موضوع', kCat: 'تصنيف', kDoc: 'مستند', kUpdate: 'تحديث', kFile: 'ملف',
        downloadJs: 'تنزيل ملف التعديلات فقط', importBtn: 'استيراد ملف تعديلات', imported: 'استُورد الملف إلى المسودة',
        importBad: 'تعذّرت قراءة الملف. اختر ملف content-overrides.js الذي نزّلته من هذه الصفحة.',
        discard: 'تجاهل المسودة', discardQ: 'ستُحذف كل التعديلات غير المنشورة والملفات المرفوعة من هذا المتصفح، وتعود المسودة إلى النسخة المنشورة. متابعة؟', discarded: 'عادت المسودة إلى النسخة المنشورة',
        pubVersion: 'آخر نشر للتعديلات', pubNever: 'لم تُنشر أي تعديلات بعد',
        staleDraft: 'هذه المسودة بدأت قبل آخر نشر للموقع. راجعها، أو ابدأ من النسخة المنشورة.', startFresh: 'ابدأ من النسخة المنشورة',
        accessTitle: 'صلاحيات الوصول',
        access: [
            'يجب أن يكون الموقع كله خلف تسجيل الدخول عبر Cloudflare Access (بريد الشركة)، وصفحة الإدارة خلف سياسة أضيق للمشرفين فقط. طريقة الإعداد في README.md.',
            'الملفات المصنّفة "سري" تُحفظ في المجلد restricted/ الذي له سياسة وصول خاصة.',
            'تصنيف "سري" على موضوع نصي هو تنبيه للموظف فقط؛ النص نفسه يصل لكل من يدخل الموقع. ضع التفاصيل السرية في ملف داخل restricted/ واربطه بالموضوع.'
        ],
        filesToDelete: 'بعد النشر، احذف هذه الملفات من مكانها القديم:',
        previewNoFiles: 'الملفات المرفوعة لا تظهر في المعاينة قبل النشر.',
        zipReady: 'نُزّلت حزمة التحديث', jsReady: 'نُزّل ملف التعديلات',
        back: 'القائمة', storageFail: 'تعذّر الحفظ في هذا المتصفح. نزّل حزمة التحديث الآن حتى لا تضيع التعديلات.',
        today: 'اليوم'
    },
    en: {
        title: 'Content admin', sub: 'Knowledge base · GlobXpay', adminsOnly: 'Admins only', backToSite: 'Back to the site', langBtn: 'عربي',
        tabTopics: 'Topics', tabCats: 'Categories', tabDocs: 'Documents', tabUpdates: 'Recent updates', tabPublish: 'Review & publish',
        draftNone: 'No unpublished changes', draftN: 'Unpublished changes in the draft: {n}',
        preview: 'Preview in the site', download: 'Download update package',
        search: 'Search by title or ID', allCats: 'All categories', allTypes: 'All types',
        newTopic: 'New topic', newCat: 'New category', newDoc: 'New document', newUpdate: 'New update',
        stNew: 'New', stEdited: 'Edited', stUnpub: 'Unpublished', stArchived: 'Archived', stGuide: 'Partner guide',
        pickTopic: 'Choose a topic from the list to edit it, or add a new one.',
        pickCat: 'Choose a category to edit its name, description and section, or add a new one.',
        pickDoc: 'Choose a document to edit its details or upload a newer version, or add a new one.',
        noResults: 'No results.',
        fTitleAr: 'Title in Arabic', fTitleEn: 'Title in English', fCat: 'Category', fTextAr: 'Text in Arabic', fTextEn: 'Text in English',
        fTags: 'Extra search words', fTagsHint: 'Separate with commas. They help staff find the topic using different words.',
        fVis: 'Confidentiality', fUpdated: 'Last updated', fUpdatedHint: 'Set to today automatically when the text changes.',
        fReviewAr: 'Review note in Arabic', fReviewEn: 'Review note in English', fReviewHint: 'Shown above the topic in a different colour, e.g. "Price needs confirming".',
        fDoc: 'Attached document', none: 'None', optional: 'optional',
        visDefault: 'Not set (internal)', visShareable: 'Can be shared with customers', visInternal: 'Internal, staff only', visConfidential: 'Confidential, restricted group',
        save: 'Save to draft', saved: 'Saved to the draft', nothingChanged: 'Nothing changed',
        restore: 'Revert to original', restoreQ: 'Everything you changed on this item will be undone and it returns to the original content. Continue?', restored: 'Item reverted to original',
        archive: 'Archive', unarchive: 'Unarchive', archiveQ: 'This item will be hidden from lists and search. It stays saved and can be restored at any time. Continue?', archived: 'Item archived', unarchived: 'Item unarchived',
        delDraft: 'Delete from draft', delDraftQ: 'This item has not been published yet. Delete it from the draft?', deleted: 'Deleted from the draft',
        archivedNote: 'This item is archived: it is hidden from lists and search and still opens from its direct link.',
        typedNote: 'This topic is built from the partner guide file (data/partners.js), so its text is not edited here. You can change the title and confidentiality and add a review note. To change fees or steps, send the new information so that file can be updated.',
        enStale: 'You changed the Arabic text but not the English. English readers will see the Arabic text until you update the English.',
        enKeep: 'The English text is still correct, keep it',
        enEmpty: 'There is no English version, so English readers see the Arabic text.',
        original: 'Original content before editing', originalEn: 'Original English',
        fmtTitle: 'How to format text',
        fmtRows: [
            ['1. Open the app', 'Numbered step, with a copy button for the steps'],
            ['• text', 'Bullet point'],
            ['Short heading:', 'A line ending with a colon becomes a subheading'],
            ['| Column | Column |', 'Table row; the first row is the header'],
            ['⚠️ Warning', 'A line starting with ⚠️ is shown as a callout'],
            ['Empty line', 'Separates paragraphs']
        ],
        unsaved: 'You have changes not saved to the draft. Discard them?',
        required: 'Fill in the required fields: {f}',
        id: 'ID', openInSite: 'Open in the site', topicsN: '{n} topics',
        fDescAr: 'Description in Arabic', fDescEn: 'Description in English', fSection: 'Main section', sectionAuto: 'Automatic (Other references)',
        catGenerated: 'This category is built from the partner guide; only its name and description can be changed.',
        catEmpty: 'The category does not appear in the site until it has at least one topic. Add a topic in the Topics tab and choose this category.',
        fFileAr: 'File (Arabic or only version)', fFileEn: 'English version of the file', chooseFile: 'Choose a file', replaceFile: 'Upload a newer version',
        fileHint: 'PDF, Word, Excel, image or video. The old file is not deleted from the server.',
        pendingUpload: 'Will be added with the update package', currentFile: 'Current file',
        confWarn: 'This file is not in the protected restricted/ folder, so anyone who can open the site can open it. Move it so only people allowed by the stricter access policy can open it.',
        moveRestricted: 'Move to the protected folder', movedNote: 'The file moves to restricted/ with the update package. After publishing, delete the old copy from its previous location.', moveFail: 'Could not fetch the file. Open this page from the published site and try again.',
        confUpload: 'Confidential files are saved in the protected restricted/ folder.',
        linkedTo: 'Linked to topic', fileMissing: 'Choose the file first',
        fDate: 'Date', fUpdTitleAr: 'Update title in Arabic', fUpdTitleEn: 'Update title in English',
        fItems: 'Topics and documents concerned', itemsHint: 'Items you changed in this draft. The first item is the update’s link.', itemsNone: 'You have not changed any topic or document yet.',
        updHint: 'Updates appear on the home page under "Recently added or updated", and their date becomes the last-updated date of the topics listed.',
        updPublished: 'Published', updDraft: 'In draft', remove: 'Remove', addUpdate: 'Add update', updAdded: 'Update added to the draft',
        pubLead: 'The admin page does not change the site directly. Your changes are saved as a draft in this browser only, then downloaded as an update package that the technical owner uploads to the site.',
        steps: ['Review the list of changes and open the preview to see the site as staff will.', 'Download the update package (a zip file).', 'Unzip it inside the site folder, replacing files when asked, then deploy the site as usual. Details in README.md.'],
        changesTitle: 'Changes in the draft', noChanges: 'No changes. Everything in the draft is already published.',
        opAdded: 'Added', opEdited: 'Edited', opArchived: 'Archived', opUnarchived: 'Unarchived', opRestored: 'Reverted to original', opRemoved: 'Removed',
        kTopic: 'Topic', kCat: 'Category', kDoc: 'Document', kUpdate: 'Update', kFile: 'File',
        downloadJs: 'Download the changes file only', importBtn: 'Import a changes file', imported: 'File imported into the draft',
        importBad: 'Could not read the file. Choose the content-overrides.js file you downloaded from this page.',
        discard: 'Discard draft', discardQ: 'All unpublished changes and uploaded files will be removed from this browser and the draft returns to the published version. Continue?', discarded: 'Draft reset to the published version',
        pubVersion: 'Changes last published', pubNever: 'No changes published yet',
        staleDraft: 'This draft was started before the site was last published. Review it, or start from the published version.', startFresh: 'Start from the published version',
        accessTitle: 'Access permissions',
        access: [
            'The whole site should sit behind Cloudflare Access sign-in (company email), with a narrower policy on the admin page for admins only. Setup steps are in README.md.',
            'Files marked "Confidential" are saved in the restricted/ folder, which has its own access policy.',
            '"Confidential" on a text topic is only a warning label; the text itself reaches everyone who can open the site. Put confidential details in a file inside restricted/ and attach it to the topic.'
        ],
        filesToDelete: 'After publishing, delete these files from their old location:',
        previewNoFiles: 'Uploaded files do not open in the preview until published.',
        zipReady: 'Update package downloaded', jsReady: 'Changes file downloaded',
        back: 'List', storageFail: 'Could not save in this browser. Download the update package now so the changes are not lost.',
        today: 'Today'
    }
};

let ALANG = (function () { try { return JSON.parse(localStorage.getItem('gxkb:lang') || '"ar"') === 'en' ? 'en' : 'ar'; } catch { return 'ar'; } })();
const S = (k, vars) => {
    let v = AS[ALANG][k] != null ? AS[ALANG][k] : AS.ar[k];
    if (typeof v === 'string' && vars) Object.keys(vars).forEach(x => { v = v.replace('{' + x + '}', vars[x]); });
    return v;
};
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const clone = o => JSON.parse(JSON.stringify(o == null ? null : o));
function canon(v) {
    if (Array.isArray(v)) return v.map(canon);
    if (v && typeof v === 'object') { const o = {}; Object.keys(v).sort().forEach(k => { if (v[k] !== undefined) o[k] = canon(v[k]); }); return o; }
    return v;
}
const same = (a, b) => JSON.stringify(canon(a == null ? null : a)) === JSON.stringify(canon(b == null ? null : b));
const tl = o => (o && typeof o === 'object') ? (o[ALANG] || o.ar || o.en || '') : (o || '');
const splitTags = s => [...new Set(String(s || '').split(/[,،]/).map(x => x.trim()).filter(Boolean))];

const ICO = {
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14" stroke-linecap="round"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19h14" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/></svg>',
    ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 6l-6 6 6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20V9m0 0l-4.5 4.5M12 9l4.5 4.5M5 5h14" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};

/* ------------------------------ المحتوى الأصلي ------------------------------ */
/* kb-extend.js شُغّل بوضع الإدارة، فهذه القوائم هي المحتوى الأصلي بدون تعديلات */
const BASE_ART = ARTICLE_BY_ID;
const BASE_CAT = CATEGORY_BY_ID;
const BASE_DOC = DOC_BY_ID;
/* ثوابت البيانات (const) ليست على window، فتُقرأ بأسمائها مع التحقق من وجودها */
const EN_ART = typeof ARTICLES_EN !== 'undefined' ? ARTICLES_EN : {};
const EN_CAT = typeof CATEGORIES_EN !== 'undefined' ? CATEGORIES_EN : {};
const FORMS_EN_ = typeof FORMS_EN !== 'undefined' ? FORMS_EN : {};
const FORM_STEPS_EN_ = typeof FORM_STEPS_EN !== 'undefined' ? FORM_STEPS_EN : {};
const CI_STEPS_EN = typeof CUSTOMER_INFO_STEPS_EN !== 'undefined' ? CUSTOMER_INFO_STEPS_EN : {};
const CI_INTRO_EN = typeof CUSTOMER_INFO_INTRO_EN !== 'undefined' ? CUSTOMER_INFO_INTRO_EN : {};
const CI_NOTES_EN = typeof CUSTOMER_INFO_NOTES_EN !== 'undefined' ? CUSTOMER_INFO_NOTES_EN : {};

function joinParts(intro, steps, notes) {
    return [intro, (steps || []).map((x, i) => `${i + 1}. ${x}`).join('\n'), notes].filter(Boolean).join('\n\n');
}
function baseTextAr(a) {
    if (!a) return '';
    if (!a.type && a.steps && a.steps.length) return joinParts(a.intro, a.steps, a.notes);
    return a.content || '';
}
function baseTextEn(a) {
    if (!a) return '';
    const E = EN_ART[a.id];
    if (!a.type && a.steps && a.steps.length) {
        let st = null;
        if (a.category === 'customerInfo' && CI_STEPS_EN[a.id]) st = CI_STEPS_EN[a.id];
        else if (a.category === 'forms' && a.file && FORM_STEPS_EN_[a.file]) st = FORM_STEPS_EN_[a.file];
        if (st) return joinParts(CI_INTRO_EN[a.id] || '', st, CI_NOTES_EN[a.id] || '');
        return '';
    }
    return E ? (E.content || '') : '';
}
function baseTitleEn(a) {
    if (!a) return '';
    if (EN_ART[a.id] && EN_ART[a.id].title) return EN_ART[a.id].title;
    if (a.category === 'forms' && FORMS_EN_[a.title]) return FORMS_EN_[a.title];
    return '';
}

/* ------------------------------- المسودة ------------------------------- */
function normalizeOv(o) {
    o = o && typeof o === 'object' ? o : {};
    return {
        version: 1,
        savedAt: o.savedAt || '',
        articles: o.articles && typeof o.articles === 'object' ? o.articles : {},
        categories: o.categories && typeof o.categories === 'object' ? o.categories : {},
        documents: Array.isArray(o.documents) ? o.documents : [],
        updates: Array.isArray(o.updates) ? o.updates : []
    };
}
const body = o => ({ articles: o.articles, categories: o.categories, documents: o.documents, updates: o.updates });

const PUBLISHED = normalizeOv(clone(typeof CONTENT_OVERRIDES !== 'undefined' ? CONTENT_OVERRIDES : null));
let DRAFT, STALE = false;
(function loadDraft() {
    let d = null;
    try { d = JSON.parse(localStorage.getItem('gxkb:draft') || 'null'); } catch { d = null; }
    if (!d) { DRAFT = normalizeOv(clone(PUBLISHED)); return; }
    DRAFT = normalizeOv(d);
    DRAFT.basedOn = d.basedOn || '';
    if (same(body(DRAFT), body(PUBLISHED))) DRAFT.basedOn = PUBLISHED.savedAt;
    else if (DRAFT.basedOn !== PUBLISHED.savedAt) STALE = true;
})();
if (DRAFT.basedOn == null) DRAFT.basedOn = PUBLISHED.savedAt;

function persist() {
    try { localStorage.setItem('gxkb:draft', JSON.stringify(DRAFT)); }
    catch { toast(S('storageFail')); }
    renderStrip();
    renderTabs();
}

/* ------------------------- الملفات المرفوعة (IndexedDB) ------------------------- */
const FILES = (function () {
    const mem = new Map();
    let dbp = null;
    const req = r => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    function db() {
        if (dbp) return dbp;
        dbp = new Promise((res) => {
            try {
                const r = indexedDB.open('gxkb-admin', 1);
                r.onupgradeneeded = () => r.result.createObjectStore('files');
                r.onsuccess = () => res(r.result);
                r.onerror = () => res(null);
            } catch { res(null); }
        });
        return dbp;
    }
    const store = async mode => { const d = await db(); return d ? d.transaction('files', mode).objectStore('files') : null; };
    return {
        index: new Map(),       /* key → { name, size, type } لعرض الحالة دون قراءة الملف */
        async load() {
            const st = await store('readonly');
            if (!st) return;
            const keys = await req(st.getAllKeys());
            for (const k of keys) {
                const v = await req((await store('readonly')).get(k));
                if (v) this.index.set(k, { name: v.name, size: v.size, type: v.type });
            }
        },
        async put(key, rec) {
            this.index.set(key, { name: rec.name, size: rec.size, type: rec.type });
            const st = await store('readwrite');
            if (st) await req(st.put(rec, key)); else mem.set(key, rec);
        },
        async get(key) {
            const st = await store('readonly');
            return st ? req(st.get(key)) : mem.get(key);
        },
        async del(key) {
            this.index.delete(key);
            const st = await store('readwrite');
            if (st) await req(st.delete(key)); else mem.delete(key);
        },
        async clear() {
            this.index.clear(); mem.clear();
            const st = await store('readwrite');
            if (st) await req(st.clear());
        }
    };
})();

/* --------------------------- القيم الفعلية (أصل + مسودة) --------------------------- */
function catList() {
    const ids = CATEGORIES.map(c => c.id);
    Object.keys(DRAFT.categories).forEach(id => { if (!ids.includes(id)) ids.push(id); });
    return ids.map(id => ({ id, base: BASE_CAT[id] || null, ov: DRAFT.categories[id] || null }));
}
function catTitle(id, lng) {
    const ov = DRAFT.categories[id] || {}, b = BASE_CAT[id];
    const l = lng || ALANG;
    if (l === 'en') return ov.titleEn || (EN_CAT[id] && EN_CAT[id].title) || ov.title || (b && b.title) || id;
    return ov.title || (b && b.title) || id;
}
function topicList() {
    const ids = ARTICLES.map(a => a.id);
    Object.keys(DRAFT.articles).forEach(id => { if (!ids.includes(id) && DRAFT.articles[id].title) ids.push(id); });
    return ids.map(id => {
        const b = BASE_ART[id] || null, ov = DRAFT.articles[id] || null;
        return {
            id, base: b, ov,
            titleAr: (ov && ov.title) || (b && b.title) || id,
            titleEn: (ov && ov.titleEn) || baseTitleEn(b),
            category: (ov && ov.category) || (b && b.category) || ''
        };
    });
}
function docEntry(id) { return DRAFT.documents.find(d => d.id === id) || null; }
function pubDocEntry(id) { return PUBLISHED.documents.find(d => d.id === id) || null; }
function docList() {
    const list = DOCUMENTS.map(d => ({ id: d.id, base: d, ov: docEntry(d.id) }));
    DRAFT.documents.forEach(d => { if (!BASE_DOC[d.id]) list.push({ id: d.id, base: null, ov: d }); });
    return list.map(x => {
        const b = x.base, o = x.ov || {};
        return Object.assign(x, {
            titleAr: o.title || (b && b.title.ar) || x.id,
            titleEn: o.titleEn || (b && b.title.en) || '',
            file: o.file || (b && b.file) || '',
            type: docType(o.file || (b && b.file) || ''),
            category: o.category || (b && b.category) || 'forms'
        });
    });
}

/* حالة العنصر في القائمة */
function statusOf(kind, id) {
    const d = kind === 'documents' ? docEntry(id) : DRAFT[kind][id];
    const p = kind === 'documents' ? pubDocEntry(id) : PUBLISHED[kind][id];
    const baseHas = kind === 'articles' ? !!BASE_ART[id] : kind === 'categories' ? !!BASE_CAT[id] : !!BASE_DOC[id];
    const out = [];
    if (d && d.archived) out.push(['arch', S('stArchived')]);
    if (!baseHas) out.push(['new', S('stNew')]);
    else if (d) out.push(['edit', S('stEdited')]);
    if (!same(d, p)) out.push(['unpub', S('stUnpub')]);
    return out;
}
const statusHtml = list => list.map(([k, l]) => `<span class="adm-st adm-st-${k}">${esc(l)}</span>`).join('');

/* ------------------------------- التغييرات ------------------------------- */
function changes() {
    const out = [];
    const name = (kind, id) => {
        if (kind === 'articles') { const t = topicList().find(x => x.id === id); return t ? (ALANG === 'en' && t.titleEn ? t.titleEn : t.titleAr) : id; }
        if (kind === 'categories') return catTitle(id);
        const d = docList().find(x => x.id === id); return d ? (ALANG === 'en' && d.titleEn ? d.titleEn : d.titleAr) : id;
    };
    const opOf = (d, p, baseHas) => {
        if (!d) return 'opRestored';
        if (d.archived && !(p && p.archived)) return 'opArchived';
        if (!d.archived && p && p.archived) return 'opUnarchived';
        if (!baseHas && !p) return 'opAdded';
        return 'opEdited';
    };
    [['articles', 'kTopic', BASE_ART], ['categories', 'kCat', BASE_CAT]].forEach(([kind, k, base]) => {
        new Set([...Object.keys(DRAFT[kind]), ...Object.keys(PUBLISHED[kind])]).forEach(id => {
            const d = DRAFT[kind][id], p = PUBLISHED[kind][id];
            if (same(d, p)) return;
            let op = opOf(d, p, !!base[id]);
            if (!d && !base[id]) op = 'opRemoved';
            out.push({ kind, k, id, op, name: d || base[id] ? name(kind, id) : ((p && (p.title || p.titleEn)) || id) });
        });
    });
    new Set([...DRAFT.documents.map(d => d.id), ...PUBLISHED.documents.map(d => d.id)]).forEach(id => {
        const d = docEntry(id), p = pubDocEntry(id);
        if (same(d, p)) return;
        let op = opOf(d, p, !!BASE_DOC[id]);
        if (!d && !BASE_DOC[id]) op = 'opRemoved';
        out.push({ kind: 'documents', k: 'kDoc', id, op, name: d || BASE_DOC[id] ? name('documents', id) : ((p && p.title) || id) });
    });
    const ukey = u => u.date + '|' + tl(u.title);
    const pu = new Set(PUBLISHED.updates.map(ukey)), du = new Set(DRAFT.updates.map(ukey));
    DRAFT.updates.forEach(u => { if (!pu.has(ukey(u))) out.push({ kind: 'updates', k: 'kUpdate', id: ukey(u), op: 'opAdded', name: tl(u.title) }); });
    PUBLISHED.updates.forEach(u => { if (!du.has(ukey(u))) out.push({ kind: 'updates', k: 'kUpdate', id: ukey(u), op: 'opRemoved', name: tl(u.title) }); });
    return out;
}
function pendingFiles() {
    const out = [];
    DRAFT.documents.forEach(d => {
        ['ar', 'en'].forEach(v => {
            const key = d.id + '|' + v, info = FILES.index.get(key);
            const path = v === 'ar' ? d.file : d.fileEn;
            if (info && path) out.push({ key, path, info, doc: d });
        });
    });
    return out;
}
/* ملفات نُقلت إلى restricted/ — تبقى نسختها القديمة على الخادم حتى تُحذف يدويًا */
function filesToDelete() {
    const out = [];
    DRAFT.documents.forEach(d => {
        const b = BASE_DOC[d.id];
        if (!b) return;
        if (d.file && /^restricted\//.test(d.file) && b.file && !/^restricted\//.test(b.file)) out.push(b.file);
        if (d.fileEn && /^restricted\//.test(d.fileEn) && b.fileEn && !/^restricted\//.test(b.fileEn)) out.push(b.fileEn);
    });
    return out;
}

/* ------------------------------- الحالة والعرض ------------------------------- */
const UI = { tab: 'topics', sel: { topics: null, cats: null, docs: null }, q: { topics: '', cats: '', docs: '' }, catFilter: '', typeFilter: '', dirty: false, mobileEdit: false };

function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast.t);
    toast.t = setTimeout(() => el.classList.remove('show'), 2600);
}
function confirmLeave() {
    if (!UI.dirty) return true;
    if (!confirm(S('unsaved'))) return false;
    UI.dirty = false;
    return true;
}

function applyLang() {
    document.documentElement.lang = ALANG;
    document.documentElement.dir = ALANG === 'ar' ? 'rtl' : 'ltr';
    document.title = S('title') + ' | GlobXpay Knowledge Base';
    $('#admTitle').textContent = S('title');
    $('#admSub').textContent = S('sub');
    $('#admLock').innerHTML = ICO.lock + esc(S('adminsOnly'));
    $('#admLang').textContent = S('langBtn');
    $('#admBack').innerHTML = ICO.ext + '<span>' + esc(S('backToSite')) + '</span>';
}

const TABS = [['topics', 'tabTopics'], ['cats', 'tabCats'], ['docs', 'tabDocs'], ['updates', 'tabUpdates'], ['publish', 'tabPublish']];
function renderTabs() {
    const n = changes().length;
    $('#admTabs').innerHTML = TABS.map(([id, k]) =>
        `<button role="tab" class="adm-tab" data-tab="${id}" aria-selected="${UI.tab === id}">${esc(S(k))}${id === 'publish' && n ? `<span class="adm-tab-n">${n}</span>` : ''}</button>`).join('');
}
function renderStrip() {
    const n = changes().length;
    $('#admStrip').innerHTML = `
        <div class="adm-strip-in">
            <span class="adm-dot ${n ? 'on' : ''}" aria-hidden="true"></span>
            <span class="adm-strip-txt">${esc(n ? S('draftN', { n }) : S('draftNone'))}</span>
            <span class="adm-spacer"></span>
            <button class="btn btn-ghost btn-sm" data-act="preview">${ICO.eye}<span>${esc(S('preview'))}</span></button>
            <button class="btn btn-sm" data-act="zip" ${n || pendingFiles().length ? '' : 'disabled'}>${ICO.down}<span>${esc(S('download'))}</span></button>
        </div>
        ${STALE ? `<div class="adm-strip-warn">${esc(S('staleDraft'))} <button class="adm-link" data-act="fresh">${esc(S('startFresh'))}</button></div>` : ''}`;
}

function render() {
    renderTabs();
    renderStrip();
    const main = $('#admMain');
    main.className = 'adm-main adm-tab-' + UI.tab + (UI.mobileEdit ? ' is-editing' : '');
    if (UI.tab === 'topics') main.innerHTML = paneTopics();
    else if (UI.tab === 'cats') main.innerHTML = paneCats();
    else if (UI.tab === 'docs') main.innerHTML = paneDocs();
    else if (UI.tab === 'updates') main.innerHTML = paneUpdates();
    else main.innerHTML = panePublish();
    UI.dirty = false;
    const ta = $$('textarea', main); ta.forEach(autoGrow);
}

/* --------------------------- عناصر النماذج --------------------------- */
function field(label, inner, opts) {
    opts = opts || {};
    return `<div class="adm-field${opts.wide ? ' wide' : ''}">
        <label${opts.for ? ` for="${opts.for}"` : ''}>${esc(label)}${opts.req ? ' <span class="adm-req" aria-hidden="true">*</span>' : ''}${opts.opt ? ` <span class="adm-opt">(${esc(S('optional'))})</span>` : ''}</label>
        ${inner}
        ${opts.hint ? `<p class="adm-hint">${esc(opts.hint)}</p>` : ''}
    </div>`;
}
const inp = (id, val, attrs) => `<input id="${id}" name="${id}" value="${esc(val)}" ${attrs || ''}>`;
const area = (id, val, attrs) => `<textarea id="${id}" name="${id}" ${attrs || ''}>${esc(val)}</textarea>`;
function sel(id, options, val, attrs) {
    return `<select id="${id}" name="${id}" ${attrs || ''}>${options.map(([v, l]) => `<option value="${esc(v)}"${String(v) === String(val) ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
}
const visOptions = () => [['', S('visDefault')], ['shareable', S('visShareable')], ['internal', S('visInternal')], ['confidential', S('visConfidential')]];
function catOptions() {
    return catList().filter(c => !(c.ov && c.ov.archived)).map(c => [c.id, catTitle(c.id)]);
}
function fmtHelp() {
    return `<details class="adm-fmt"><summary>${esc(S('fmtTitle'))}</summary>
        <table>${S('fmtRows').map(([a, b]) => `<tr><td dir="auto"><code>${esc(a)}</code></td><td>${esc(b)}</td></tr>`).join('')}</table></details>`;
}
function autoGrow(el) {
    el.style.height = 'auto';
    el.style.height = Math.min(Math.max(el.scrollHeight + 2, 90), 640) + 'px';
}
function listHead(kind, newLabel, extra) {
    return `<div class="adm-list-head">
        <div class="adm-search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3" stroke-linecap="round"/></svg>
            <input type="search" id="admQ" data-kind="${kind}" value="${esc(UI.q[kind])}" placeholder="${esc(S('search'))}" aria-label="${esc(S('search'))}">
        </div>
        ${extra || ''}
        <button class="btn btn-sm adm-new" data-act="new-${kind}">${ICO.plus}<span>${esc(newLabel)}</span></button>
    </div>`;
}
const matchQ = (q, ...vals) => { q = q.trim().toLowerCase(); return !q || vals.some(v => String(v || '').toLowerCase().includes(q)); };
function emptyEditor(msg) { return `<div class="adm-empty"><p>${esc(msg)}</p></div>`; }
function backBtn() { return `<button class="adm-back-list" data-act="back">${ICO.back}<span>${esc(S('back'))}</span></button>`; }

/* ================================ المواضيع ================================ */
function paneTopics() {
    const q = UI.q.topics;
    const cats = catOptions();
    const list = topicList().filter(t =>
        (!UI.catFilter || t.category === UI.catFilter) &&
        matchQ(q, t.id, t.titleAr, t.titleEn));
    const order = new Map(cats.map((c, i) => [c[0], i]));
    list.sort((a, b) => (order.get(a.category) ?? 999) - (order.get(b.category) ?? 999));
    const filter = sel('admCatFilter', [['', S('allCats')]].concat(cats), UI.catFilter, 'class="adm-filter" aria-label="' + esc(S('fCat')) + '"');
    const rows = list.map(t => `
        <button class="adm-row${UI.sel.topics === t.id ? ' on' : ''}" data-pick="topics" data-id="${esc(t.id)}">
            <span class="adm-row-t" dir="auto">${esc(ALANG === 'en' && t.titleEn ? t.titleEn : t.titleAr)}</span>
            <span class="adm-row-m">${esc(catTitle(t.category))}${t.base && t.base.type ? ` · ${esc(S('stGuide'))}` : ''}</span>
            <span class="adm-row-s">${statusHtml(statusOf('articles', t.id))}</span>
        </button>`).join('');
    return `<section class="adm-list" aria-label="${esc(S('tabTopics'))}">
            ${listHead('topics', S('newTopic'), filter)}
            <div class="adm-rows">${rows || `<p class="adm-none">${esc(S('noResults'))}</p>`}</div>
        </section>
        <section class="adm-edit">${UI.sel.topics ? topicEditor(UI.sel.topics) : emptyEditor(S('pickTopic'))}</section>`;
}

function topicEditor(id) {
    const isNew = id === '__new';
    const b = isNew ? null : BASE_ART[id] || null;
    const ov = isNew ? {} : (DRAFT.articles[id] || {});
    const typed = !!(b && b.type);
    const arBase = baseTextAr(b), enBase = baseTextEn(b);
    const v = {
        title: ov.title || (b ? b.title : ''),
        titleEn: ov.titleEn != null ? ov.titleEn : baseTitleEn(b),
        category: ov.category || (b ? b.category : (UI.catFilter || 'forms')),
        content: ov.content != null ? ov.content : arBase,
        contentEn: ov.contentEn != null ? ov.contentEn : enBase,
        tags: (ov.tags || []).join('، '),
        visibility: ov.visibility || (b && b.visibility) || '',
        updated: ov.updated || (b && b.updated) || '',
        review: ov.review || '', reviewEn: ov.reviewEn || '',
        docId: ov.docId || (b && b.docId) || ''
    };
    if (!b && !isNew && ov.content == null) v.content = '';
    const docs = docList().filter(d => d.type !== 'video' && d.type !== 'image');
    const docOpts = [['', S('none')]].concat(docs.map(d => [d.id, (ALANG === 'en' && d.titleEn) ? d.titleEn : d.titleAr]));
    const pub = !!(PUBLISHED.articles[id]);
    const canDelete = !b && !pub && !isNew;
    const edited = !!DRAFT.articles[id] && !!b;
    const head = isNew ? S('newTopic') : (ALANG === 'en' && v.titleEn ? v.titleEn : v.title);

    return `${backBtn()}
    <form class="adm-form" id="topicForm" data-id="${esc(id)}" novalidate>
        <div class="adm-form-head">
            <div>
                <h1 dir="auto">${esc(head)}</h1>
                ${isNew ? '' : `<p class="adm-meta"><span>${esc(S('id'))}: <code dir="ltr">${esc(id)}</code></span>${statusHtml(statusOf('articles', id))}
                ${b || pub ? `<a class="adm-link" href="index.html#/article/${encodeURIComponent(id)}" target="_blank" rel="noopener">${ICO.ext}${esc(S('openInSite'))}</a>` : ''}</p>`}
            </div>
        </div>
        ${ov.archived ? `<p class="adm-note adm-note-arch">${esc(S('archivedNote'))}</p>` : ''}
        ${typed ? `<p class="adm-note">${esc(S('typedNote'))}</p>` : ''}

        <div class="adm-grid">
            ${field(S('fTitleAr'), inp('fTitle', v.title, 'dir="rtl" lang="ar" required'), { req: true, for: 'fTitle' })}
            ${field(S('fTitleEn'), inp('fTitleEn', v.titleEn, 'dir="ltr" lang="en"'), { for: 'fTitleEn' })}
            ${field(S('fCat'), sel('fCategory', catOptions(), v.category, typed ? 'disabled' : ''), { req: true, for: 'fCategory' })}
            ${field(S('fVis'), sel('fVis', visOptions(), v.visibility), { for: 'fVis' })}
        </div>

        ${typed ? '' : `
        <div class="adm-texts">
            ${field(S('fTextAr'), area('fContent', v.content, 'dir="rtl" lang="ar" rows="10"'), { wide: true, req: true, for: 'fContent' })}
            ${fmtHelp()}
            ${field(S('fTextEn'), area('fContentEn', v.contentEn, 'dir="ltr" lang="en" rows="8"'), { wide: true, for: 'fContentEn' })}
            <div class="adm-en-warn" id="enWarn" hidden>
                <p>${esc(S('enStale'))}</p>
                <label class="adm-check"><input type="checkbox" id="fEnKeep"> ${esc(S('enKeep'))}</label>
            </div>
            ${!v.contentEn && !isNew ? `<p class="adm-hint">${esc(S('enEmpty'))}</p>` : ''}
        </div>`}

        <div class="adm-grid">
            ${field(S('fTags'), inp('fTags', v.tags, 'dir="auto"'), { hint: S('fTagsHint'), for: 'fTags', opt: true })}
            ${field(S('fUpdated'), `<input type="date" id="fUpdated" name="fUpdated" value="${esc(v.updated)}" dir="ltr">`, { hint: S('fUpdatedHint'), for: 'fUpdated' })}
            ${typed ? '' : field(S('fDoc'), sel('fDoc', docOpts, v.docId), { for: 'fDoc', opt: true })}
        </div>
        <div class="adm-grid">
            ${field(S('fReviewAr'), area('fReview', v.review, 'dir="rtl" lang="ar" rows="2"'), { hint: S('fReviewHint'), for: 'fReview', opt: true })}
            ${field(S('fReviewEn'), area('fReviewEn', v.reviewEn, 'dir="ltr" lang="en" rows="2"'), { for: 'fReviewEn', opt: true })}
        </div>

        ${edited && !typed && (ov.content != null || ov.contentEn != null) ? `
        <details class="adm-orig"><summary>${esc(S('original'))}</summary>
            <pre dir="rtl" lang="ar">${esc(arBase)}</pre>
            ${enBase ? `<h4>${esc(S('originalEn'))}</h4><pre dir="ltr" lang="en">${esc(enBase)}</pre>` : ''}
        </details>` : ''}

        <div class="adm-actions">
            <button type="submit" class="btn">${esc(S('save'))}</button>
            ${edited ? `<button type="button" class="btn btn-ghost" data-act="restore" data-kind="articles">${esc(S('restore'))}</button>` : ''}
            ${!isNew && !canDelete ? `<button type="button" class="btn btn-ghost" data-act="${ov.archived ? 'unarchive' : 'archive'}" data-kind="articles">${esc(S(ov.archived ? 'unarchive' : 'archive'))}</button>` : ''}
            ${canDelete ? `<button type="button" class="btn btn-ghost adm-danger" data-act="delete" data-kind="articles">${esc(S('delDraft'))}</button>` : ''}
        </div>
    </form>`;
}

function saveTopic(form) {
    let id = form.dataset.id;
    const isNew = id === '__new';
    const b = isNew ? null : BASE_ART[id] || null;
    const typed = !!(b && b.type);
    const prev = isNew ? {} : (DRAFT.articles[id] || {});
    const val = k => { const el = form.elements[k]; return el ? el.value.trim() : ''; };
    const title = val('fTitle'), category = val('fCategory');
    const content = typed ? null : (form.elements.fContent ? form.elements.fContent.value.replace(/\s+$/, '') : '');
    const missing = [];
    if (!title) missing.push(S('fTitleAr'));
    if (!typed && !b && !content) missing.push(S('fTextAr'));
    if (missing.length) { toast(S('required', { f: missing.join('، ') })); return; }

    const arBase = baseTextAr(b), enBase = baseTextEn(b);
    const e = {};
    if (prev.archived) e.archived = true;
    if (!b || title !== b.title) e.title = title;
    const tEn = val('fTitleEn');
    if (tEn && tEn !== baseTitleEn(b)) e.titleEn = tEn;
    if (!typed && (!b || category !== b.category)) e.category = category;
    let textChanged = false;
    if (!typed) {
        if (!b || content.trim() !== arBase.trim()) { e.content = content; textChanged = !b || content.trim() !== (prev.content != null ? prev.content : arBase).trim(); }
        const cEn = form.elements.fContentEn.value.replace(/\s+$/, '');
        const keep = form.elements.fEnKeep && form.elements.fEnKeep.checked;
        if (cEn.trim() !== enBase.trim() || (keep && e.content != null && cEn.trim())) e.contentEn = cEn;
    }
    const tags = splitTags(val('fTags'));
    if (tags.length) e.tags = tags;
    const vis = val('fVis');
    if (vis && vis !== ((b && b.visibility) || '')) e.visibility = vis;
    let upd = val('fUpdated');
    const baseUpd = (b && b.updated) || '';
    if (textChanged && (!upd || upd === (prev.updated || baseUpd))) upd = today();
    if (upd && upd !== baseUpd) e.updated = upd;
    const rv = val('fReview'), rvEn = val('fReviewEn');
    if (rv) e.review = rv;
    if (rvEn) e.reviewEn = rvEn;
    const docId = typed ? '' : val('fDoc');
    if (docId && docId !== ((b && b.docId) || '')) e.docId = docId;

    if (isNew) {
        id = uniqueId(category + '.', tEn || 'topic', k => BASE_ART[k] || DRAFT.articles[k]);
    }
    const onlyArch = Object.keys(e).length === 1 && e.archived;
    if (b && (!Object.keys(e).length || (onlyArch && !prev.archived))) {
        if (DRAFT.articles[id]) { delete DRAFT.articles[id]; persist(); }
        toast(S('nothingChanged'));
    } else {
        if (same(e, prev) && !isNew) { toast(S('nothingChanged')); return; }
        DRAFT.articles[id] = e;
        persist();
        toast(S('saved'));
    }
    UI.sel.topics = id;
    render();
}

function uniqueId(prefix, label, exists) {
    let slug = String(label).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);
    if (!slug) slug = 'item';
    let id = prefix + slug, n = 2;
    while (exists(id)) id = prefix + slug + '-' + n++;
    return id;
}

/* ================================ التصنيفات ================================ */
function sectionOf(catId) {
    const ov = DRAFT.categories[catId];
    if (ov && ov.section) return ov.section;
    const s = (typeof SECTIONS !== 'undefined' ? SECTIONS : []).find(x => x.cats.includes(catId));
    return s ? s.id : '';
}
function paneCats() {
    const q = UI.q.cats;
    const secs = (typeof SECTIONS !== 'undefined' ? SECTIONS : []);
    const groups = secs.map(s => ({ id: s.id, title: tl(s.title), cats: [] }));
    groups.push({ id: '', title: tl(typeof SECTION_FALLBACK !== 'undefined' ? SECTION_FALLBACK.title : { ar: 'مراجع أخرى', en: 'Other references' }), cats: [] });
    catList().forEach(c => {
        if (!matchQ(q, c.id, catTitle(c.id, 'ar'), catTitle(c.id, 'en'))) return;
        const g = groups.find(x => x.id === sectionOf(c.id)) || groups[groups.length - 1];
        g.cats.push(c);
    });
    const countBy = {};
    topicList().forEach(t => { countBy[t.category] = (countBy[t.category] || 0) + 1; });
    const rows = groups.filter(g => g.cats.length).map(g => `
        <h3 class="adm-group">${esc(g.title)}</h3>
        ${g.cats.map(c => `
        <button class="adm-row${UI.sel.cats === c.id ? ' on' : ''}" data-pick="cats" data-id="${esc(c.id)}">
            <span class="adm-row-t" dir="auto">${esc(catTitle(c.id))}</span>
            <span class="adm-row-m">${esc(S('topicsN', { n: countBy[c.id] || 0 }))}</span>
            <span class="adm-row-s">${statusHtml(statusOf('categories', c.id))}</span>
        </button>`).join('')}`).join('');
    return `<section class="adm-list" aria-label="${esc(S('tabCats'))}">
            ${listHead('cats', S('newCat'))}
            <div class="adm-rows">${rows || `<p class="adm-none">${esc(S('noResults'))}</p>`}</div>
        </section>
        <section class="adm-edit">${UI.sel.cats ? catEditor(UI.sel.cats) : emptyEditor(S('pickCat'))}</section>`;
}

function catEditor(id) {
    const isNew = id === '__new';
    const b = isNew ? null : BASE_CAT[id] || null;
    const ov = isNew ? {} : (DRAFT.categories[id] || {});
    const en = EN_CAT[id] || {};
    const generated = id === 'partners';
    const v = {
        title: ov.title || (b ? b.title : ''),
        titleEn: ov.titleEn || en.title || '',
        description: ov.description != null ? ov.description : (b ? b.description || '' : ''),
        descriptionEn: ov.descriptionEn != null ? ov.descriptionEn : (en.description || ''),
        section: isNew ? '' : sectionOf(id)
    };
    const secs = (typeof SECTIONS !== 'undefined' ? SECTIONS : []).map(s => [s.id, tl(s.title)]);
    const pub = !!PUBLISHED.categories[id];
    const canDelete = !b && !pub && !isNew;
    const edited = !!DRAFT.categories[id] && !!b;
    const n = topicList().filter(t => t.category === id).length;
    return `${backBtn()}
    <form class="adm-form" id="catForm" data-id="${esc(id)}" novalidate>
        <div class="adm-form-head"><div>
            <h1 dir="auto">${esc(isNew ? S('newCat') : catTitle(id))}</h1>
            ${isNew ? '' : `<p class="adm-meta"><span>${esc(S('id'))}: <code dir="ltr">${esc(id)}</code></span><span>${esc(S('topicsN', { n }))}</span>${statusHtml(statusOf('categories', id))}
            ${b ? `<a class="adm-link" href="index.html#/category/${encodeURIComponent(id)}" target="_blank" rel="noopener">${ICO.ext}${esc(S('openInSite'))}</a>` : ''}</p>`}
        </div></div>
        ${generated ? `<p class="adm-note">${esc(S('catGenerated'))}</p>` : ''}
        ${!isNew && !topicList().some(t => t.category === id && !(t.ov && t.ov.archived)) ? `<p class="adm-note adm-note-warn">${esc(S('catEmpty'))}</p>` : ''}
        <div class="adm-grid">
            ${field(S('fTitleAr'), inp('cTitle', v.title, 'dir="rtl" lang="ar" required'), { req: true, for: 'cTitle' })}
            ${field(S('fTitleEn'), inp('cTitleEn', v.titleEn, 'dir="ltr" lang="en"'), { for: 'cTitleEn' })}
            ${field(S('fDescAr'), area('cDesc', v.description, 'dir="rtl" lang="ar" rows="3"'), { for: 'cDesc' })}
            ${field(S('fDescEn'), area('cDescEn', v.descriptionEn, 'dir="ltr" lang="en" rows="3"'), { for: 'cDescEn' })}
            ${generated ? '' : field(S('fSection'), sel('cSection', [['', S('sectionAuto')]].concat(secs), v.section), { for: 'cSection' })}
        </div>
        <div class="adm-actions">
            <button type="submit" class="btn">${esc(S('save'))}</button>
            ${edited ? `<button type="button" class="btn btn-ghost" data-act="restore" data-kind="categories">${esc(S('restore'))}</button>` : ''}
            ${canDelete ? `<button type="button" class="btn btn-ghost adm-danger" data-act="delete" data-kind="categories">${esc(S('delDraft'))}</button>` : ''}
        </div>
    </form>`;
}

function saveCat(form) {
    let id = form.dataset.id;
    const isNew = id === '__new';
    const b = isNew ? null : BASE_CAT[id] || null;
    const en = EN_CAT[id] || {};
    const prev = isNew ? {} : (DRAFT.categories[id] || {});
    const val = k => { const el = form.elements[k]; return el ? el.value.trim() : ''; };
    const title = val('cTitle');
    if (!title) { toast(S('required', { f: S('fTitleAr') })); return; }
    const e = {};
    if (!b || title !== b.title) e.title = title;
    const tEn = val('cTitleEn'); if (tEn && tEn !== (en.title || '')) e.titleEn = tEn;
    const d = val('cDesc'); if ((!b && d) || (b && d !== (b.description || ''))) e.description = d;
    const dEn = val('cDescEn'); if (dEn !== (en.description || '') && (dEn || en.description)) e.descriptionEn = dEn;
    const secEl = form.elements.cSection;
    if (secEl) {
        const baseSec = (typeof SECTIONS !== 'undefined' ? SECTIONS : []).find(x => x.cats.includes(id));
        if (secEl.value && secEl.value !== (baseSec ? baseSec.id : '')) e.section = secEl.value;
    }
    if (isNew) id = uniqueId('', tEn || 'category', k => BASE_CAT[k] || DRAFT.categories[k]);
    if (b && !Object.keys(e).length) {
        if (DRAFT.categories[id]) { delete DRAFT.categories[id]; persist(); }
        toast(S('nothingChanged'));
    } else {
        if (same(e, prev) && !isNew) { toast(S('nothingChanged')); return; }
        DRAFT.categories[id] = e;
        persist();
        toast(S('saved'));
    }
    UI.sel.cats = id;
    render();
}

/* ================================ المستندات ================================ */
const TYPE_LABEL = { pdf: 'PDF', sheet: 'Excel', word: 'Word', slides: 'PowerPoint', video: { ar: 'فيديو', en: 'Video' }, image: { ar: 'صورة', en: 'Image' }, file: { ar: 'ملف', en: 'File' } };
const typeTag = t => `<span class="ftag ftag-${t}" aria-hidden="true">${esc(tl(TYPE_LABEL[t] || TYPE_LABEL.file))}</span>`;
const fmtSize = n => !n ? '' : n < 1024 * 1024 ? Math.max(1, Math.round(n / 1024)) + ' KB' : (n / 1048576).toFixed(1) + ' MB';

function paneDocs() {
    const q = UI.q.docs;
    const all = docList();
    const types = [...new Set(all.map(d => d.type))];
    const list = all.filter(d => (!UI.typeFilter || d.type === UI.typeFilter) && matchQ(q, d.id, d.titleAr, d.titleEn, d.file));
    const filter = sel('admTypeFilter', [['', S('allTypes')]].concat(types.map(t => [t, tl(TYPE_LABEL[t] || TYPE_LABEL.file)])), UI.typeFilter, 'class="adm-filter" aria-label="type"');
    const rows = list.map(d => `
        <button class="adm-row adm-row-doc${UI.sel.docs === d.id ? ' on' : ''}" data-pick="docs" data-id="${esc(d.id)}">
            ${typeTag(d.type)}
            <span class="adm-row-t" dir="auto">${esc(ALANG === 'en' && d.titleEn ? d.titleEn : d.titleAr)}</span>
            <span class="adm-row-m">${esc(catTitle(d.category))}</span>
            <span class="adm-row-s">${statusHtml(statusOf('documents', d.id))}</span>
        </button>`).join('');
    return `<section class="adm-list" aria-label="${esc(S('tabDocs'))}">
            ${listHead('docs', S('newDoc'), filter)}
            <div class="adm-rows">${rows || `<p class="adm-none">${esc(S('noResults'))}</p>`}</div>
        </section>
        <section class="adm-edit">${UI.sel.docs ? docEditor(UI.sel.docs) : emptyEditor(S('pickDoc'))}</section>`;
}

function fileBox(id, which, path, size) {
    const key = id + '|' + which;
    const pend = FILES.index.get(key);
    const label = which === 'ar' ? S('fFileAr') : S('fFileEn');
    const cur = path ? `<span class="adm-file-cur"><span class="adm-file-k">${esc(S('currentFile'))}:</span> <code dir="ltr">${esc(path)}</code>${size ? ` <span class="adm-file-k">${fmtSize(size)}</span>` : ''}</span>` : '';
    return field(label, `
        <div class="adm-file" data-which="${which}">
            ${pend ? `<span class="adm-file-pend">${ICO.up}<span dir="auto">${esc(pend.name)}</span> <span class="adm-file-k">${fmtSize(pend.size)} · ${esc(S('pendingUpload'))}</span></span>` : cur}
            <label class="btn btn-ghost btn-sm adm-file-btn">
                ${ICO.up}<span>${esc(path || pend ? S('replaceFile') : S('chooseFile'))}</span>
                <input type="file" class="adm-file-input" data-which="${which}" accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.ppt,.pptx,.png,.jpg,.jpeg,.webp,.gif,.mp4,.webm">
            </label>
        </div>`, { req: which === 'ar', opt: which === 'en' });
}

function docEditor(id) {
    const isNew = id === '__new';
    const b = isNew ? null : BASE_DOC[id] || null;
    const ov = isNew ? (UI.newDoc || {}) : (docEntry(id) || {});
    const v = {
        title: ov.title || (b ? b.title.ar : ''),
        titleEn: ov.titleEn || (b ? (b.title.en !== b.title.ar ? b.title.en : '') : ''),
        description: ov.description != null ? ov.description : (b ? b.desc.ar || '' : ''),
        descriptionEn: ov.descriptionEn != null ? ov.descriptionEn : (b ? b.desc.en || '' : ''),
        category: ov.category || (b ? b.category : 'forms'),
        visibility: ov.visibility || (b ? b.visibility : 'internal'),
        updated: ov.updated || (b ? b.updated || '' : today()),
        tags: (ov.tags || []).join('، '),
        file: ov.file || (b ? b.file : ''), fileEn: ov.fileEn || (b ? b.fileEn || '' : ''),
        size: ov.size || (b ? b.size : 0), sizeEn: ov.sizeEn || (b ? b.sizeEn : 0)
    };
    const type = docType(v.file);
    const media = type === 'video' || type === 'image';
    const pub = !!pubDocEntry(id);
    const canDelete = !b && !pub && !isNew;
    const edited = !!docEntry(id) && !!b;
    const art = b && b.articleId && BASE_ART[b.articleId];
    const needsMove = v.visibility === 'confidential' && v.file && !/^restricted\//.test(v.file) && !FILES.index.get(id + '|ar');
    return `${backBtn()}
    <form class="adm-form" id="docForm" data-id="${esc(id)}" novalidate>
        <div class="adm-form-head"><div>
            <h1 dir="auto">${isNew ? esc(S('newDoc')) : typeTag(type) + ' ' + esc(ALANG === 'en' && v.titleEn ? v.titleEn : v.title)}</h1>
            ${isNew ? '' : `<p class="adm-meta"><span>${esc(S('id'))}: <code dir="ltr">${esc(id)}</code></span>${statusHtml(statusOf('documents', id))}
            ${art ? `<span>${esc(S('linkedTo'))}: ${esc((ALANG === 'en' && baseTitleEn(art)) || art.title)}</span>` : ''}
            ${b || pub ? `<a class="adm-link" href="index.html#/doc/${encodeURIComponent(id)}" target="_blank" rel="noopener">${ICO.ext}${esc(S('openInSite'))}</a>` : ''}</p>`}
        </div></div>
        ${ov.archived ? `<p class="adm-note adm-note-arch">${esc(S('archivedNote'))}</p>` : ''}
        ${needsMove ? `<div class="adm-note adm-note-warn"><p>${esc(S('confWarn'))}</p><button type="button" class="btn btn-sm" data-act="move-restricted">${ICO.lock}<span>${esc(S('moveRestricted'))}</span></button></div>` : ''}
        ${!isNew && /^restricted\//.test(v.file) && b && !/^restricted\//.test(b.file) ? `<p class="adm-note">${esc(S('movedNote'))}</p>` : ''}

        <div class="adm-grid">
            ${media ? '' : fileBox(id, 'ar', v.file, v.size)}
            ${media ? '' : fileBox(id, 'en', v.fileEn, v.sizeEn)}
            ${field(S('fTitleAr'), inp('dTitle', v.title, 'dir="rtl" lang="ar" required'), { req: true, for: 'dTitle' })}
            ${field(S('fTitleEn'), inp('dTitleEn', v.titleEn, 'dir="ltr" lang="en"'), { for: 'dTitleEn' })}
            ${field(S('fDescAr'), area('dDesc', v.description, 'dir="rtl" lang="ar" rows="3"'), { for: 'dDesc' })}
            ${field(S('fDescEn'), area('dDescEn', v.descriptionEn, 'dir="ltr" lang="en" rows="3"'), { for: 'dDescEn' })}
            ${field(S('fCat'), sel('dCategory', catOptions(), v.category), { for: 'dCategory' })}
            ${field(S('fVis'), sel('dVis', visOptions().slice(1), v.visibility), { for: 'dVis', hint: isNew ? S('confUpload') : '' })}
            ${field(S('fUpdated'), `<input type="date" id="dUpdated" name="dUpdated" value="${esc(v.updated)}" dir="ltr">`, { for: 'dUpdated' })}
            ${field(S('fTags'), inp('dTags', v.tags, 'dir="auto"'), { hint: S('fTagsHint'), for: 'dTags', opt: true })}
        </div>
        ${media ? '' : `<p class="adm-hint">${esc(S('fileHint'))}</p>`}
        <div class="adm-actions">
            <button type="submit" class="btn">${esc(S('save'))}</button>
            ${edited ? `<button type="button" class="btn btn-ghost" data-act="restore" data-kind="documents">${esc(S('restore'))}</button>` : ''}
            ${!isNew && !canDelete ? `<button type="button" class="btn btn-ghost" data-act="${ov.archived ? 'unarchive' : 'archive'}" data-kind="documents">${esc(S(ov.archived ? 'unarchive' : 'archive'))}</button>` : ''}
            ${canDelete ? `<button type="button" class="btn btn-ghost adm-danger" data-act="delete" data-kind="documents">${esc(S('delDraft'))}</button>` : ''}
        </div>
    </form>`;
}

const safeName = n => String(n).normalize('NFC').replace(/[\\/:*?"<>|#%&{}$!'`@=+^~\[\]]+/g, '').replace(/\s+/g, '-').replace(/-+/g, '-') || 'file';
const folderFor = vis => vis === 'confidential' ? 'restricted/' : 'documents/';
function knownPaths() {
    const s = new Set();
    DOCUMENTS.forEach(d => { if (d.file) s.add(d.file); if (d.fileEn) s.add(d.fileEn); });
    DRAFT.documents.forEach(d => { if (d.file) s.add(d.file); if (d.fileEn) s.add(d.fileEn); });
    return s;
}
function pathFor(name, vis, own) {
    const base = folderFor(vis) + safeName(name);
    const used = knownPaths();
    if (own) used.delete(own);
    if (!used.has(base)) return base;
    const dot = base.lastIndexOf('.');
    const stem = dot > 0 ? base.slice(0, dot) : base, ext = dot > 0 ? base.slice(dot) : '';
    let n = 2;
    while (used.has(stem + '-' + n + ext)) n++;
    return stem + '-' + n + ext;
}

/* ملفات مختارة في النموذج ولم يُضغط "حفظ" بعد */
const PICKED = { ar: null, en: null };

async function saveDoc(form) {
    let id = form.dataset.id;
    const isNew = id === '__new';
    const b = isNew ? null : BASE_DOC[id] || null;
    const prev = isNew ? {} : (docEntry(id) || {});
    const val = k => { const el = form.elements[k]; return el ? el.value.trim() : ''; };
    const title = val('dTitle');
    const vis = val('dVis') || 'internal';
    const missing = [];
    if (!title) missing.push(S('fTitleAr'));
    if (isNew && !PICKED.ar) missing.push(S('fFileAr'));
    if (missing.length) { toast(S('required', { f: missing.join('، ') })); return; }

    if (isNew) id = uniqueId('docs.', val('dTitleEn') || (PICKED.ar && PICKED.ar.name.replace(/\.[^.]+$/, '')) || 'document', k => BASE_DOC[k] || docEntry(k));
    const e = { id };
    if (prev.archived) e.archived = true;
    if (!b || title !== b.title.ar) e.title = title;
    const tEn = val('dTitleEn'); if (tEn && (!b || tEn !== b.title.en)) e.titleEn = tEn;
    const d = val('dDesc'); if ((!b && d) || (b && d !== (b.desc.ar || ''))) e.description = d;
    const dEn = val('dDescEn'); if ((!b && dEn) || (b && dEn !== (b.desc.en || ''))) e.descriptionEn = dEn;
    const cat = val('dCategory'); if (!b || cat !== b.category) e.category = cat;
    if (!b || vis !== b.visibility) e.visibility = vis;
    const upd = val('dUpdated');
    const tags = splitTags(val('dTags')); if (tags.length) e.tags = tags;

    /* الملفات: المرفوعة سابقًا في المسودة تبقى، والجديدة تُحفظ */
    let fileChanged = false;
    for (const which of ['ar', 'en']) {
        const fk = which === 'ar' ? 'file' : 'fileEn', sk = which === 'ar' ? 'size' : 'sizeEn';
        const key = id + '|' + which;
        if (PICKED[which]) {
            const f = PICKED[which];
            const p = pathFor(f.name, vis, prev[fk]);
            await FILES.put(key, { name: f.name, size: f.size, type: f.type, blob: f });
            e[fk] = p; e[sk] = f.size;
            fileChanged = true;
        } else if (prev[fk]) {
            e[fk] = prev[fk]; if (prev[sk]) e[sk] = prev[sk];
            /* ملف مرفوع في المسودة وتغيّر مستوى السرية: ينتقل للمجلد المناسب */
            if (FILES.index.get(key) && folderFor(vis) !== e[fk].slice(0, e[fk].indexOf('/') + 1)) {
                e[fk] = pathFor(FILES.index.get(key).name, vis, prev[fk]);
            }
        }
    }
    const baseUpd = (b && b.updated) || '';
    let u = upd;
    if (fileChanged && (!u || u === (prev.updated || baseUpd))) u = today();
    if (u && u !== baseUpd) e.updated = u;

    PICKED.ar = PICKED.en = null;
    UI.newDoc = null;
    const idx = DRAFT.documents.findIndex(x => x.id === id);
    const meaningful = Object.keys(e).filter(k => k !== 'id' && k !== 'archived').length || (e.archived && !b);
    if (b && !meaningful && !e.archived) {
        if (idx > -1) { DRAFT.documents.splice(idx, 1); persist(); }
        toast(S('nothingChanged'));
    } else if (!isNew && same(e, prev)) {
        toast(S('nothingChanged'));
    } else {
        if (idx > -1) DRAFT.documents[idx] = e; else DRAFT.documents.push(e);
        persist();
        toast(S('saved'));
    }
    UI.sel.docs = id;
    render();
}

async function moveToRestricted(id) {
    const b = BASE_DOC[id];
    if (!b) return;
    const prev = docEntry(id) || { id };
    const e = Object.assign({}, prev, { id, visibility: 'confidential' });
    try {
        for (const [which, fk, sk] of [['ar', 'file', 'size'], ['en', 'fileEn', 'sizeEn']]) {
            const src = prev[fk] || b[fk];
            if (!src || /^restricted\//.test(src)) continue;
            const r = await fetch(encodeURI(src), { credentials: 'same-origin' });
            if (!r.ok || /text\/html/.test(r.headers.get('content-type') || '')) throw new Error('fetch');
            const blob = await r.blob();
            const name = src.split('/').pop();
            await FILES.put(id + '|' + which, { name, size: blob.size, type: blob.type, blob });
            e[fk] = pathFor(name, 'confidential', prev[fk]);
            e[sk] = blob.size;
        }
    } catch { toast(S('moveFail')); return; }
    const idx = DRAFT.documents.findIndex(x => x.id === id);
    if (idx > -1) DRAFT.documents[idx] = e; else DRAFT.documents.push(e);
    persist();
    toast(S('saved'));
    render();
}

/* ================================ التحديثات ================================ */
function paneUpdates() {
    const ukey = u => u.date + '|' + tl(u.title);
    const pub = new Set(PUBLISHED.updates.map(ukey));
    const base = (typeof UPDATES !== 'undefined' ? UPDATES : []).map(u => ({ u, src: 'file' }));
    const drafted = DRAFT.updates.map((u, i) => ({ u, src: pub.has(ukey(u)) ? 'pub' : 'draft', i }));
    const all = drafted.concat(base).sort((a, b) => b.u.date.localeCompare(a.u.date));
    const changed = changes().filter(c => c.kind === 'articles' || c.kind === 'documents');
    const fmtD = iso => { try { return new Date(iso + 'T00:00:00').toLocaleDateString(ALANG === 'ar' ? 'ar-JO-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); } catch { return iso; } };
    return `<section class="adm-single">
        <div class="adm-form-head"><div><h1>${esc(S('tabUpdates'))}</h1><p class="adm-hint">${esc(S('updHint'))}</p></div></div>
        <form class="adm-form adm-card" id="updForm" novalidate>
            <h2>${esc(S('newUpdate'))}</h2>
            <div class="adm-grid">
                ${field(S('fDate'), `<input type="date" id="uDate" name="uDate" value="${today()}" dir="ltr" required>`, { req: true, for: 'uDate' })}
                <div></div>
                ${field(S('fUpdTitleAr'), inp('uTitle', '', 'dir="rtl" lang="ar" required'), { req: true, for: 'uTitle' })}
                ${field(S('fUpdTitleEn'), inp('uTitleEn', '', 'dir="ltr" lang="en"'), { for: 'uTitleEn' })}
            </div>
            <fieldset class="adm-items"><legend>${esc(S('fItems'))}</legend>
                ${changed.length ? `<p class="adm-hint">${esc(S('itemsHint'))}</p>` + changed.map(c => `
                    <label class="adm-check"><input type="checkbox" name="uItem" value="${esc(c.id)}" checked> <span dir="auto">${esc(c.name)}</span> <span class="adm-file-k">${esc(S(c.k))} · ${esc(S(c.op))}</span></label>`).join('')
                : `<p class="adm-hint">${esc(S('itemsNone'))}</p>`}
            </fieldset>
            <div class="adm-actions"><button type="submit" class="btn">${ICO.plus}<span>${esc(S('addUpdate'))}</span></button></div>
        </form>
        <ul class="adm-upd">${all.map(x => `
            <li>
                <time dir="ltr">${esc(fmtD(x.u.date))}</time>
                <span dir="auto">${esc(tl(x.u.title))}</span>
                <span class="adm-st ${x.src === 'draft' ? 'adm-st-unpub' : 'adm-st-pub'}">${esc(x.src === 'draft' ? S('updDraft') : S('updPublished'))}</span>
                ${x.src !== 'file' ? `<button class="adm-link adm-danger" data-act="del-update" data-i="${x.i}">${esc(S('remove'))}</button>` : ''}
            </li>`).join('')}</ul>
    </section>`;
}

function saveUpdate(form) {
    const date = form.elements.uDate.value, title = form.elements.uTitle.value.trim(), titleEn = form.elements.uTitleEn.value.trim();
    const missing = [];
    if (!date) missing.push(S('fDate'));
    if (!title) missing.push(S('fUpdTitleAr'));
    if (missing.length) { toast(S('required', { f: missing.join('، ') })); return; }
    const items = $$('input[name="uItem"]:checked', form).map(x => x.value);
    DRAFT.updates.unshift({ date, title: { ar: title, en: titleEn || title }, items });
    persist();
    toast(S('updAdded'));
    render();
}

/* ============================== المراجعة والنشر ============================== */
function panePublish() {
    const ch = changes(), files = pendingFiles(), del = filesToDelete();
    const fmtDT = iso => { try { return new Date(iso).toLocaleString(ALANG === 'ar' ? 'ar-JO-u-nu-latn' : 'en-GB', { dateStyle: 'long', timeStyle: 'short' }); } catch { return iso; } };
    const link = c => {
        const tab = { articles: 'topics', categories: 'cats', documents: 'docs', updates: 'updates' }[c.kind];
        return c.kind === 'updates' ? esc(c.name) : `<button class="adm-link" data-goto="${tab}" data-id="${esc(c.id)}" dir="auto">${esc(c.name)}</button>`;
    };
    return `<section class="adm-single">
        <div class="adm-form-head"><div><h1>${esc(S('tabPublish'))}</h1><p class="adm-lead">${esc(S('pubLead'))}</p></div></div>
        <ol class="adm-steps">${S('steps').map(x => `<li>${esc(x)}</li>`).join('')}</ol>

        <div class="adm-card">
            <h2>${esc(S('changesTitle'))}</h2>
            ${ch.length || files.length ? `<ul class="adm-changes">
                ${ch.map(c => `<li><span class="adm-op adm-op-${c.op}">${esc(S(c.op))}</span><span class="adm-file-k">${esc(S(c.k))}</span>${link(c)}</li>`).join('')}
                ${files.map(f => `<li><span class="adm-op adm-op-opAdded">${esc(S('kFile'))}</span><code dir="ltr">${esc(f.path)}</code><span class="adm-file-k">${fmtSize(f.info.size)}</span></li>`).join('')}
            </ul>` : `<p class="adm-hint">${esc(S('noChanges'))}</p>`}
            ${files.length ? `<p class="adm-hint">${esc(S('previewNoFiles'))}</p>` : ''}
            ${del.length ? `<div class="adm-note adm-note-warn"><p>${esc(S('filesToDelete'))}</p><ul>${del.map(p => `<li><code dir="ltr">${esc(p)}</code></li>`).join('')}</ul></div>` : ''}
            <div class="adm-actions">
                <button class="btn btn-ghost" data-act="preview">${ICO.eye}<span>${esc(S('preview'))}</span></button>
                <button class="btn" data-act="zip" ${ch.length || files.length ? '' : 'disabled'}>${ICO.down}<span>${esc(S('download'))}</span></button>
                <button class="btn btn-ghost" data-act="js">${esc(S('downloadJs'))}</button>
            </div>
        </div>

        <div class="adm-card adm-card-quiet">
            <p class="adm-meta"><span>${esc(S('pubVersion'))}: ${PUBLISHED.savedAt ? esc(fmtDT(PUBLISHED.savedAt)) : esc(S('pubNever'))}</span></p>
            <div class="adm-actions">
                <label class="btn btn-ghost btn-sm">${ICO.up}<span>${esc(S('importBtn'))}</span><input type="file" id="importFile" accept=".js,.json" hidden></label>
                <button class="btn btn-ghost btn-sm adm-danger" data-act="discard">${esc(S('discard'))}</button>
            </div>
        </div>

        <div class="adm-card adm-card-quiet">
            <h2>${ICO.lock}${esc(S('accessTitle'))}</h2>
            <ul class="adm-bullets">${S('access').map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        </div>
    </section>`;
}

/* ملف التعديلات بصيغة يقرؤها الموقع */
function overridesJs() {
    const out = { version: 1, savedAt: new Date().toISOString(), articles: DRAFT.articles, categories: DRAFT.categories, documents: DRAFT.documents, updates: DRAFT.updates };
    return `/* ============================================================================
   تعديلات الإدارة — Admin changes
   ----------------------------------------------------------------------------
   يُنشأ هذا الملف من صفحة الإدارة (admin.html). يُطبَّق فوق المحتوى الأصلي دون
   أن يغيّره: حذف هذا الملف أو تفريغه يعيد الموقع إلى محتواه الأصلي.
   This file is generated by admin.html and layered on top of the original
   content without changing it.
   ============================================================================ */
const CONTENT_OVERRIDES = ${JSON.stringify(out, null, 2)};
`;
}

function saveBlob(blob, name) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
}

/* ZIP بدون ضغط (store) — يكفي لحزمة صغيرة ولا يحتاج مكتبة */
const CRC_TABLE = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(buf) { let c = 0xFFFFFFFF; for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
function makeZip(entries) {
    const enc = new TextEncoder(), parts = [], central = [];
    let offset = 0;
    const d = new Date();
    const time = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1);
    const date = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
    entries.forEach(({ name, data }) => {
        const nb = enc.encode(name), crc = crc32(data), size = data.length;
        const lh = new DataView(new ArrayBuffer(30));
        lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true); lh.setUint16(8, 0, true);
        lh.setUint16(10, time, true); lh.setUint16(12, date, true); lh.setUint32(14, crc, true);
        lh.setUint32(18, size, true); lh.setUint32(22, size, true); lh.setUint16(26, nb.length, true); lh.setUint16(28, 0, true);
        parts.push(new Uint8Array(lh.buffer), nb, data);
        const ch = new DataView(new ArrayBuffer(46));
        ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true); ch.setUint16(10, 0, true);
        ch.setUint16(12, time, true); ch.setUint16(14, date, true); ch.setUint32(16, crc, true);
        ch.setUint32(20, size, true); ch.setUint32(24, size, true); ch.setUint16(28, nb.length, true);
        ch.setUint32(42, offset, true);
        central.push(new Uint8Array(ch.buffer), nb);
        offset += 30 + nb.length + size;
    });
    const cSize = central.reduce((s, x) => s + x.length, 0);
    const end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true); end.setUint16(8, entries.length, true); end.setUint16(10, entries.length, true);
    end.setUint32(12, cSize, true); end.setUint32(16, offset, true);
    return new Blob([...parts, ...central, new Uint8Array(end.buffer)], { type: 'application/zip' });
}

async function downloadZip() {
    const enc = new TextEncoder();
    const entries = [{ name: 'data/content-overrides.js', data: enc.encode(overridesJs()) }];
    for (const f of pendingFiles()) {
        const rec = await FILES.get(f.key);
        if (rec && rec.blob) entries.push({ name: f.path, data: new Uint8Array(await rec.blob.arrayBuffer()) });
    }
    const del = filesToDelete();
    const ch = changes();
    const lines = [
        'GlobXpay Knowledge Base — update package / حزمة تحديث',
        new Date().toISOString(),
        '',
        'AR: فكّ هذه الحزمة داخل مجلد الموقع واستبدل الملفات عند السؤال، ثم انشر الموقع.',
        'EN: Unzip inside the site folder, replace files when asked, then deploy the site.',
        '',
        'Changes / التعديلات:',
        ...ch.map(c => `- [${AS.en[c.op]}] ${AS.en[c.k]}: ${c.name} (${c.id})`),
        ...pendingFiles().map(f => `- [Added] File: ${f.path}`),
        ...(del.length ? ['', 'After publishing, delete these old files / بعد النشر احذف هذه الملفات القديمة:', ...del.map(p => '- ' + p)] : [])
    ];
    entries.push({ name: 'UPDATE-NOTES.txt', data: enc.encode(lines.join('\r\n')) });
    const stamp = today();
    saveBlob(makeZip(entries), `globxpay-kb-update-${stamp}.zip`);
    toast(S('zipReady'));
}

function openPreview() {
    persist();
    try { localStorage.setItem('gxkb:preview', '1'); } catch { /* */ }
    window.open('index.html#/', '_blank', 'noopener');
}

async function importFile(file) {
    try {
        const txt = await file.text();
        const start = txt.indexOf('{'), end = txt.lastIndexOf('}');
        const obj = JSON.parse(txt.slice(start, end + 1));
        if (!obj || typeof obj !== 'object' || (!obj.articles && !obj.documents && !obj.categories && !obj.updates)) throw new Error('shape');
        const basedOn = DRAFT.basedOn;
        DRAFT = normalizeOv(obj);
        DRAFT.basedOn = basedOn;
        persist();
        toast(S('imported'));
        render();
    } catch { toast(S('importBad')); }
}

/* ================================ الأحداث ================================ */
function pick(kind, id) {
    if (!confirmLeave()) return;
    UI.sel[kind] = id;
    UI.mobileEdit = !!id;
    PICKED.ar = PICKED.en = null;
    if (id === '__new' && kind === 'docs') UI.newDoc = null;
    render();
    const ed = $('.adm-edit');
    if (ed && window.matchMedia('(max-width: 900px)').matches) window.scrollTo({ top: 0 });
    const first = ed && ed.querySelector('input:not([type=file]), textarea');
    if (first && id === '__new') first.focus();
}

function currentId() {
    const f = $('.adm-form[data-id]');
    return f ? f.dataset.id : null;
}

async function onAction(act, btn) {
    const id = currentId();
    const kind = btn.dataset.kind;
    const tabOf = { articles: 'topics', categories: 'cats', documents: 'docs' };
    switch (act) {
        case 'preview': openPreview(); break;
        case 'zip': await downloadZip(); break;
        case 'js': saveBlob(new Blob([overridesJs()], { type: 'text/javascript' }), 'content-overrides.js'); toast(S('jsReady')); break;
        case 'fresh':
        case 'discard':
            if (!confirm(S('discardQ'))) return;
            DRAFT = normalizeOv(clone(PUBLISHED)); DRAFT.basedOn = PUBLISHED.savedAt; STALE = false;
            await FILES.clear();
            try { localStorage.removeItem('gxkb:draft'); localStorage.removeItem('gxkb:preview'); } catch { /* */ }
            UI.dirty = false;
            toast(S('discarded')); render(); break;
        case 'back': if (!confirmLeave()) return; UI.mobileEdit = false; UI.sel[UI.tab] = null; render(); break;
        case 'new-topics': pick('topics', '__new'); break;
        case 'new-cats': pick('cats', '__new'); break;
        case 'new-docs': pick('docs', '__new'); break;
        case 'restore':
            if (!confirm(S('restoreQ'))) return;
            if (kind === 'documents') {
                DRAFT.documents = DRAFT.documents.filter(d => d.id !== id);
                await FILES.del(id + '|ar'); await FILES.del(id + '|en');
            } else delete DRAFT[kind][id];
            UI.dirty = false; persist(); toast(S('restored')); render(); break;
        case 'archive':
        case 'unarchive': {
            if (act === 'archive' && !confirm(S('archiveQ'))) return;
            const on = act === 'archive';
            if (kind === 'documents') {
                let e = docEntry(id);
                if (!e) { e = { id }; DRAFT.documents.push(e); }
                if (on) e.archived = true; else delete e.archived;
                if (!on && BASE_DOC[id] && Object.keys(e).length === 1) DRAFT.documents = DRAFT.documents.filter(d => d.id !== id);
            } else {
                const e = DRAFT[kind][id] || (DRAFT[kind][id] = {});
                if (on) e.archived = true; else delete e.archived;
                if (!on && BASE_ART[id] && !Object.keys(e).length) delete DRAFT[kind][id];
            }
            UI.dirty = false; persist(); toast(S(on ? 'archived' : 'unarchived')); render(); break;
        }
        case 'delete':
            if (!confirm(S('delDraftQ'))) return;
            if (kind === 'documents') {
                DRAFT.documents = DRAFT.documents.filter(d => d.id !== id);
                await FILES.del(id + '|ar'); await FILES.del(id + '|en');
            } else delete DRAFT[kind][id];
            UI.sel[tabOf[kind]] = null; UI.mobileEdit = false; UI.dirty = false;
            persist(); toast(S('deleted')); render(); break;
        case 'move-restricted': await moveToRestricted(id); break;
        case 'del-update':
            DRAFT.updates.splice(Number(btn.dataset.i), 1);
            persist(); render(); break;
    }
}

function bind() {
    document.addEventListener('click', e => {
        const tab = e.target.closest('[data-tab]');
        if (tab) {
            if (tab.dataset.tab === UI.tab || !confirmLeave()) return;
            UI.tab = tab.dataset.tab; UI.mobileEdit = !!UI.sel[UI.tab];
            render(); return;
        }
        const p = e.target.closest('[data-pick]');
        if (p) { pick(p.dataset.pick, p.dataset.id); return; }
        const g = e.target.closest('[data-goto]');
        if (g) { UI.tab = g.dataset.goto; UI.sel[UI.tab] = g.dataset.id; UI.mobileEdit = true; render(); return; }
        const a = e.target.closest('[data-act]');
        if (a && !a.disabled) { e.preventDefault(); onAction(a.dataset.act, a); }
    });

    document.addEventListener('submit', e => {
        e.preventDefault();
        const f = e.target;
        if (f.id === 'topicForm') saveTopic(f);
        else if (f.id === 'catForm') saveCat(f);
        else if (f.id === 'docForm') saveDoc(f);
        else if (f.id === 'updForm') saveUpdate(f);
    });

    document.addEventListener('input', e => {
        const t = e.target;
        if (t.id === 'admQ') {
            UI.q[t.dataset.kind] = t.value;
            const pos = t.selectionStart;
            render();
            const q = $('#admQ'); if (q) { q.focus(); try { q.setSelectionRange(pos, pos); } catch { /* */ } }
            return;
        }
        if (t.closest('.adm-form') && t.type !== 'file' && t.closest('.adm-form').id !== 'updForm') UI.dirty = true;
        if (t.tagName === 'TEXTAREA') autoGrow(t);
        if (t.id === 'fContent' || t.id === 'fContentEn') enWarn();
    });

    document.addEventListener('change', async e => {
        const t = e.target;
        if (t.id === 'admCatFilter') { UI.catFilter = t.value; render(); return; }
        if (t.id === 'admTypeFilter') { UI.typeFilter = t.value; render(); return; }
        if (t.id === 'importFile' && t.files[0]) { await importFile(t.files[0]); return; }
        if (t.classList.contains('adm-file-input') && t.files[0]) {
            const f = t.files[0], which = t.dataset.which;
            PICKED[which] = f;
            UI.dirty = true;
            const box = t.closest('.adm-file');
            const shown = box.querySelector('.adm-file-cur, .adm-file-pend');
            const html = `<span class="adm-file-pend">${ICO.up}<span dir="auto">${esc(f.name)}</span> <span class="adm-file-k">${fmtSize(f.size)}</span></span>`;
            if (shown) shown.outerHTML = html; else box.insertAdjacentHTML('afterbegin', html);
            const form = t.closest('form');
            if (which === 'ar' && form.elements.dTitle && !form.elements.dTitle.value.trim()) {
                form.elements.dTitle.value = f.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ');
            }
        }
    });

    $('#admLang').addEventListener('click', () => {
        ALANG = ALANG === 'ar' ? 'en' : 'ar';
        try { localStorage.setItem('gxkb:lang', JSON.stringify(ALANG)); } catch { /* */ }
        applyLang(); render();
    });
    $('#admTheme').addEventListener('click', () => {
        const dark = document.documentElement.getAttribute('data-theme') !== 'dark';
        document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
        try { localStorage.setItem('gxkb:theme', JSON.stringify(dark ? 'dark' : 'light')); } catch { /* */ }
    });
    window.addEventListener('beforeunload', e => { if (UI.dirty) { e.preventDefault(); e.returnValue = ''; } });
}

/* تحذير النص الإنجليزي حين يتغيّر العربي وحده */
function enWarn() {
    const f = $('#topicForm');
    const w = $('#enWarn');
    if (!f || !w) return;
    const b = BASE_ART[f.dataset.id];
    const prev = DRAFT.articles[f.dataset.id] || {};
    const ar = f.elements.fContent.value.trim(), en = f.elements.fContentEn.value.trim();
    const arWas = (prev.content != null ? prev.content : baseTextAr(b)).trim();
    const enWas = (prev.contentEn != null ? prev.contentEn : baseTextEn(b)).trim();
    w.hidden = !(b && en && ar !== arWas && en === enWas);
}

/* ---------------------------------- البدء ---------------------------------- */
(async function init() {
    applyLang();
    bind();
    render();
    await FILES.load();
    render();
})();
