/* ============================================================================
   هيكل قاعدة المعرفة — Knowledge base structure
   ----------------------------------------------------------------------------
   SECTIONS   الأقسام الرئيسية في القائمة الجانبية والصفحة الرئيسية.
              كل قسم يضم تصنيفات (categories) موجودة بالفعل في البيانات.
              أي تصنيف جديد لا يُذكر هنا يظهر تلقائيًا في قسم "مراجع أخرى"،
              فلا حاجة لتعديل هذا الملف عند كل إضافة.
   HOME       ما يظهر في الصفحة الرئيسية (مستندات مثبتة، مواضيع أساسية).
   RELATED    روابط بين مواضيع من أقسام مختلفة (تُضاف في الاتجاهين).
   REVIEW     ملاحظات مراجعة تظهر أعلى الموضوع دون تغيير محتواه.
   SYNONYMS   مرادفات للبحث (عربي/إنجليزي).
   ============================================================================ */

const SECTION_ICONS = {
    money:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 8h13l-3-3M20 16H7l3 3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    products: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4" stroke-linecap="round"/></svg>',
    services: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="8" r="3.5"/><path d="M3 20a6 6 0 0112 0M16 11h5M18.5 8.5v5" stroke-linecap="round"/></svg>',
    partners: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 17l5.5-5.5 4 4L21 7M15 7h6v6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    rules:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l7 3v6c0 4-3 7.5-7 9-4-1.5-7-5-7-9V6l7-3z" stroke-linejoin="round"/><path d="M9.5 12l2 2 3.5-4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    support:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 .3c0 1.7-2.5 2-2.5 3.7M12 17h.01" stroke-linecap="round"/></svg>',
    docs:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8l-5-5z" stroke-linejoin="round"/><path d="M14 3v5h5M9 13h6M9 17h4" stroke-linecap="round"/></svg>',
    systems:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4" stroke-linecap="round"/></svg>',
    company:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 21V6l8-3 8 3v15M9 21v-5h6v5M8 9h.01M12 9h.01M16 9h.01M8 12.5h.01M12 12.5h.01M16 12.5h.01" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    other:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 6h16M4 12h16M4 18h10" stroke-linecap="round"/></svg>'
};

const SECTIONS = [
    { id: 'money',    icon: SECTION_ICONS.money,
      title: { ar: 'الإيداع والسحب والتحويلات', en: 'Deposits, withdrawals & transfers' },
      desc:  { ar: 'طرق الشحن والسحب والتحويل وحذف الحوالات.', en: 'Ways to add, withdraw and transfer money.' },
      cats: ['cashIn', 'cashOut', 'transfers', 'saudiExchange'] },

    { id: 'products', icon: SECTION_ICONS.products,
      title: { ar: 'الحسابات والبطاقات', en: 'Accounts & cards' },
      desc:  { ar: 'أنواع الحسابات والبطاقات ومزاياها وحدودها.', en: 'Account and card types, benefits and limits.' },
      cats: ['accounts', 'cards'] },

    { id: 'services', icon: SECTION_ICONS.services,
      title: { ar: 'خدمات الحسابات', en: 'Account services' },
      desc:  { ar: 'فتح الحسابات، تعديل بيانات العميل، ربط الإسوارة، إغلاق الحساب.', en: 'Opening accounts, customer data changes, bracelet linking, account closure.' },
      cats: ['accountCreation', 'customerInfo', 'braceletLink', 'accountClosure'] },

    { id: 'partners', icon: SECTION_ICONS.partners,
      title: { ar: 'شركاء التداول', en: 'Trading partners' },
      desc:  { ar: 'تطبيقات الشركاء الثمانية: الحساب، الإيداع والسحب، الرسوم والبطاقات.', en: 'The eight client apps: accounts, deposits, withdrawals, fees and cards.' },
      cats: ['partners', 'valetaxGuide'] },

    { id: 'rules',    icon: SECTION_ICONS.rules,
      title: { ar: 'الرسوم والسياسات والامتثال', en: 'Fees, policies & compliance' },
      desc:  { ar: 'الرسوم والحدود والسياسات التنظيمية وحماية البيانات.', en: 'Fees, limits, regulatory policies and data protection.' },
      cats: ['fees', 'policies'] },

    { id: 'support',  icon: SECTION_ICONS.support,
      title: { ar: 'حل المشاكل', en: 'Troubleshooting' },
      desc:  { ar: 'حلول للمشاكل التي تواجه العملاء.', en: 'Fixes for common customer problems.' },
      cats: ['troubleshooting'] },

    { id: 'docs',     icon: SECTION_ICONS.docs,
      title: { ar: 'النماذج والمستندات', en: 'Forms & documents' },
      desc:  { ar: 'نماذج وملفات جاهزة للعرض والتنزيل.', en: 'Forms and files to view and download.' },
      cats: ['forms', 'media'] },

    { id: 'systems',  icon: SECTION_ICONS.systems,
      title: { ar: 'أدلة الأنظمة والتدريب', en: 'System guides & training' },
      desc:  { ar: 'شرح أنظمة Front وBack وPortal بالصور.', en: 'Front, Back and Portal systems, step by step with screenshots.' },
      cats: ['front', 'back', 'portal'] },

    { id: 'company',  icon: SECTION_ICONS.company,
      title: { ar: 'الشركة والتواصل', en: 'Company & contact' },
      desc:  { ar: 'من نحن، الترخيص، تحميل التطبيق وقنوات التواصل.', en: 'About us, licence, app download and contact channels.' },
      cats: ['company', 'appDownload', 'contact'] }
];

/* القسم الاحتياطي لأي تصنيف جديد غير مذكور أعلاه */
const SECTION_FALLBACK = {
    id: 'other', icon: SECTION_ICONS.other,
    title: { ar: 'مراجع أخرى', en: 'Other references' },
    desc:  { ar: 'مواضيع أُضيفت حديثًا ولم تُصنَّف بعد.', en: 'Recently added topics not yet placed in a section.' },
    cats: []
};

/* ------------------------------ الصفحة الرئيسية ------------------------------ */
const HOME = {
    /* مستندات يكثر استخدامها — تظهر في الصفحة الرئيسية */
    pinnedDocs: ['forms.f4', 'forms.f1', 'customerInfo.undertaking', 'forms.f5', 'forms.f3', 'docs.tradingGuide'],
    /* مواضيع أساسية تظهر حتى تتكوّن لدى الموظف قائمة "الأكثر زيارة" */
    essentials: ['accountCreation.mainAccount', 'cashIn.cliq', 'fees.serviceFees', 'customerInfo.dormant', 'cards.cardRequestAndLimits', 'partners.glance']
};

/* --------------------- روابط بين مواضيع من أقسام مختلفة --------------------- */
const RELATED = {
    'valetaxGuide.cardCost':        ['partners.valetax', 'forms.f4'],
    'accountCreation.valetaxAccount': ['partners.valetax'],
    'accountCreation.atfxFirstTime':  ['partners.atfx'],
    'partners.walletFees':          ['fees.serviceFees', 'cashIn.visaCard', 'cashOut.atmCard', 'cashIn.efawateercom'],
    'partners.glance':              ['forms.f4', 'forms.f3'],
    'partners.rules':               ['policies.accountPolicies'],
    'customerInfo.phoneNumberChange': ['forms.f1'],
    'cashIn.alSaudiExchange':       ['saudiExchange.deleteRemittance'],
    /* قبل إغلاق الحساب يجب أن يكون الرصيد صفرًا: روابط لطرق السحب */
    'accountClosure.closeAccount':  ['cashOut.ibanCashOut', 'cashOut.atmCard']
};

/* ----------------- ملاحظات مراجعة (لا تغيّر المحتوى الأصلي) ----------------- */
const REVIEW = {
    'valetaxGuide.cardCost': {
        ar: 'بحاجة لتأكيد: دليل تطبيقات الشركاء (7 كانون الأول 2026) وملف أسعار البطاقات يذكران أن البطاقة الذهبية بالدولار لعملاء Valetax بسعر 15 دولار، بينما يذكر هذا الموضوع 20 دولار. لم يُعدَّل المحتوى بانتظار تأكيد الإدارة.',
        en: 'Needs confirmation: the client apps guide (7 Dec 2026) and the card price file give the Valetax Gold USD card as USD 15, while this topic says USD 20. The content has not been changed until management confirms.'
    },
    'partners.valetax': {
        ar: 'بحاجة لتأكيد: موضوع "تكلفة البطاقة" في دليل Valetax القديم يذكر 20 دولار للبطاقة بالدولار، بينما يذكر هذا الدليل 15 دولار للبطاقة الذهبية بالدولار.',
        en: 'Needs confirmation: the older Valetax "card cost" topic says USD 20 for the USD card, while this guide says USD 15 for the Gold USD card.',
        link: 'valetaxGuide.cardCost'
    }
};

/* ------------------------------ مرادفات البحث ------------------------------ */
/* كل سطر مجموعة كلمات بنفس المعنى؛ البحث بأي منها يجد الباقي */
const SYNONYMS = [
    ['شحن', 'ايداع', 'إيداع', 'تعبئة', 'deposit', 'top up', 'cash in', 'cashin', 'add money', 'feed'],
    ['سحب', 'withdraw', 'withdrawal', 'cash out', 'cashout'],
    ['رسوم', 'عمولة', 'عموله', 'تكلفة', 'سعر', 'fee', 'fees', 'cost', 'price'],
    ['بطاقة', 'بطاقه', 'كرت', 'card', 'mastercard'],
    ['كليك', 'cliq'],
    ['اي فواتيركم', 'فواتيركم', 'efawateercom', 'efawateer'],
    ['حوالة', 'حواله', 'تحويل', 'transfer', 'remittance'],
    ['اعتراض', 'استرداد', 'chargeback', 'dispute'],
    ['صراف', 'الصراف', 'atm'],
    ['نموذج', 'استمارة', 'form'],
    ['هوية', 'هويه', 'kyc', 'id', 'idwise'],
    ['توصيل', 'ارامكس', 'أرامكس', 'aramex', 'delivery'],
    ['اسوارة', 'إسوارة', 'اسواره', 'bracelet'],
    ['مجمد', 'خامل', 'dormant'],
    ['اجياد', 'أجياد', 'ajiad'],
    ['شركاء', 'شريك', 'partner', 'partners', 'client apps'],
    ['تداول', 'trading', 'trade'],
    ['وكيل', 'وكلاء', 'agent', 'agents'],
    ['ايبان', 'آيبان', 'iban', 'بنك', 'bank'],
    ['اغلاق', 'إغلاق', 'اقفال', 'إقفال', 'حذف الحساب', 'close account', 'closure', 'delete account'],
    ['دينار', 'jod'],
    ['دولار', 'usd']
];
