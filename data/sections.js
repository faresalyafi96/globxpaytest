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
    handling: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 13v-1a8 8 0 0116 0v1" stroke-linecap="round"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M19 19c0 1.5-2 2.5-5 2.5" stroke-linecap="round"/></svg>',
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

    /* nav/href: لهذا القسم صفحته الخاصة (دليل SOP في data/sop.js)، فيظهر في القائمة
       رابطًا واحدًا بدل قائمة تصنيفات، وروابط القسم تفتح الدليل */
    { id: 'handling', icon: SECTION_ICONS.handling, nav: 'sop', href: '#/sop',
      title: { ar: 'التعامل مع العملاء (SOP)', en: 'Handling customers (SOP)' },
      desc:  { ar: 'التحقق من الهوية، وخطوات التواصل، والطلبات، والشكاوى والتصعيد، والاحتيال وحماية البيانات.', en: 'Verification, contact steps, requests, complaints and escalation, fraud and data protection.' },
      cats: ['sopBasics', 'sopCases'] },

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
    pinnedDocs: ['docs.servicesTraining', 'forms.f4', 'forms.f1', 'customerInfo.undertaking', 'forms.f5', 'forms.f3', 'docs.tradingGuide'],
    /* مواضيع أساسية تظهر حتى تتكوّن لدى الموظف قائمة "الأكثر زيارة" */
    essentials: ['accountCreation.mainAccount', 'sopBasics.verification', 'cashIn.cliq', 'fees.serviceFees', 'customerInfo.dormant', 'cards.cardRequestAndLimits', 'partners.glance']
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
    'accountClosure.closeAccount':  ['cashOut.ibanCashOut', 'cashOut.atmCard'],
    'cashIn.overview': ['sopCases.moneyNotArrived', 'fees.serviceFees'],
    'cashOut.overview': ['fees.serviceFees', 'sopCases.withdrawalIssues'],
    'cashOut.ibanCashOut': ['sopCases.withdrawalIssues'],
    'cashOut.alSaudiCashOut': ['sopCases.withdrawalIssues', 'saudiExchange.deleteRemittance'],
    'cards.cardTypes': ['cards.validity', 'fees.cardFees'],
    'cards.expiredCards': ['cards.validity', 'fees.cardFees'],
    'cards.closeCard': ['sopBasics.serviceRequests', 'sopCases.fraud', 'accountClosure.closeAccount'],
    'cards.validity': ['guides.front.cardStatus'],
    'cards.worldCard': ['cards.goldCard'],
    'accountCreation.mainAccount': ['customerInfo.undertaking'],
    'troubleshooting.accountCreationIssues': ['customerInfo.undertaking'],
    'troubleshooting.cardWithdrawalIssues': ['guides.back.checkCardIssues', 'sopCases.fraud', 'sopCases.atmAgentIssues'],
    'troubleshooting.cliqNotReceived': ['sopCases.moneyNotArrived', 'cashIn.cliq'],
    'troubleshooting.cardVisibilityIssues': ['guides.front.cardStatus'],
    'fees.cardLimits': ['guides.back.checkCardLimits'],
    'customerInfo.dormant': ['policies.reactivation'],
    'sopBasics.verification': ['sopCases.fraud', 'sopCases.suspiciousActivity'],
    'sopBasics.serviceRequests': ['customerInfo.undertaking', 'customerInfo.phoneNumberChange', 'customerInfo.dormant', 'guides.front.activateCard'],
    'sopBasics.retention': ['accountClosure.closeAccount'],
    'sopBasics.dataProtection': ['policies.dataProtection'],
    'sopCases.moneyNotArrived': ['sopCases.escalationContacts'],
    'sopCases.withdrawalIssues': ['sopCases.escalationContacts'],
    'sopCases.chargeback': ['forms.f1'],
    'sopCases.escalation': ['sopCases.escalationContacts']
};

/* ----------------- ملاحظات مراجعة (لا تغيّر المحتوى الأصلي) ----------------- */
const REVIEW = {
    'sopCases.fraud': {
        ar: 'بحاجة لتأكيد: تشير SOP (البند 6.4) إلى خط يعمل 24/7 للإبلاغ عن فقدان البطاقة أو سرقتها أو الاحتيال، لكن الرقم لم يُحدد بعد في دليل التدريب. أضيفوه هنا عند تأكيده.',
        en: 'Needs confirmation: the SOP (section 6.4) mentions a 24/7 line for reporting lost or stolen cards and fraud, but the training deck does not give the number yet. Add it here once confirmed.'
    },
    'sopBasics.role': {
        ar: 'بحاجة لتأكيد: تذكر SOP أيضًا نظام "Mylers"، لكن استخدامه لم يُحدد بعد. وإذا انتقل مركز الاتصال من Infobip، يجب تحديث جدول الأنظمة.',
        en: 'Needs confirmation: the SOP also mentions a system called "Mylers", but its use is not defined yet. If the contact center moves off Infobip, update the systems table.'
    },
    'valetaxGuide.cardCost': {
        ar: 'بحاجة لتأكيد: دليل تطبيقات الشركاء (7 كانون الأول 2026) وملف أسعار البطاقات يذكران أن البطاقة الذهبية بالدولار لعملاء Valetax بسعر 15 دولار، بينما يذكر هذا الموضوع 20 دولار. لم يُعدَّل المحتوى بانتظار تأكيد الإدارة.',
        en: 'Needs confirmation: the client apps guide (7 Dec 2026) and the card price file give the Valetax Gold USD card as USD 15, while this topic says USD 20. The content has not been changed until management confirms.'
    },
    'partners.valetax': {
        ar: 'بحاجة لتأكيد: موضوع "تكلفة البطاقة" في دليل Valetax القديم يذكر 20 دولار للبطاقة بالدولار، بينما يذكر هذا الدليل 15 دولار للبطاقة الذهبية بالدولار.',
        en: 'Needs confirmation: the older Valetax "card cost" topic says USD 20 for the USD card, while this guide says USD 15 for the Gold USD card.',
        link: 'valetaxGuide.cardCost'
    },
    'cashIn.ibanTransfer': {
        ar: "بحاجة لتأكيد: عرض تدريب الخدمات (كانون الأول 2026) يذكر أرقام IBAN تنتهي بـ …315101، وهي الأرقام التي استُبدلت في الموقع بتاريخ 8 كانون الأول 2026. أبقينا الأرقام الحالية في هذا الموضوع حتى تؤكد المالية.",
        en: "Needs confirmation: the services training deck (Dec 2026) lists IBANs ending …315101, which are the numbers this site replaced on 8 Dec 2026. The current numbers in this topic are kept until Finance confirms."
    },
    'cashIn.bankDeposit': {
        ar: "بحاجة لتأكيد: عرض تدريب الخدمات (كانون الأول 2026) يذكر أرقام IBAN تنتهي بـ …315101، وهي الأرقام التي استُبدلت في الموقع بتاريخ 8 كانون الأول 2026. أبقينا الأرقام الحالية في هذا الموضوع حتى تؤكد المالية.",
        en: "Needs confirmation: the services training deck (Dec 2026) lists IBANs ending …315101, which are the numbers this site replaced on 8 Dec 2026. The current numbers in this topic are kept until Finance confirms."
    },
    'cashOut.atmCard': {
        ar: "بحاجة لتأكيد: حد السحب اليومي من الصراف هنا 500–2,000 دينار حسب الصراف (دليل الخدمات)، بينما تقول SOP 3.9 إنه 500 دينار للبطاقات المدفوعة مسبقًا و3,000 دينار للبطاقة الرئيسية. كان الموقع يذكر 1,250 دينارًا.",
        en: "Needs confirmation: the daily ATM limit here is 500–2,000 JOD depending on the ATM (services guide), while SOP 3.9 says 500 JOD for prepaid cards and 3,000 JOD for the primary card. The site previously said 1,250 JOD."
    },
    'fees.cardLimits': {
        ar: "بحاجة لتأكيد: حد السحب اليومي من الصراف هنا 500–2,000 دينار حسب الصراف (دليل الخدمات)، بينما تقول SOP 3.9 إنه 500 دينار للبطاقات المدفوعة مسبقًا و3,000 دينار للبطاقة الرئيسية. كان الموقع يذكر 1,250 دينارًا.",
        en: "Needs confirmation: the daily ATM limit here is 500–2,000 JOD depending on the ATM (services guide), while SOP 3.9 says 500 JOD for prepaid cards and 3,000 JOD for the primary card. The site previously said 1,250 JOD."
    },
    'cards.cardTypes': {
        ar: "بحاجة لتأكيد: مدة التوصيل هنا من دليل الخدمات (عمّان حتى يومي عمل، والمحافظات وخارج الأردن حتى 7 أيام)، بينما تقول SOP 2.5 للعملاء 5 أيام عمل. وكان هذا الموضوع يذكر سابقًا 3-4 أيام للمحافظات و5-7 أيام عمل (حتى 14 يومًا) للشحن الدولي، وسوارًا بشريحة بـ 15 دينارًا، بينما يذكر الدليل سوارًا واحدًا بـ 10 دنانير.",
        en: "Needs confirmation: delivery times here come from the services guide (Amman up to 2 working days, other governorates and abroad up to 7 days), while SOP 2.5 tells customers 5 working days. This topic previously said 3-4 days for governorates, 5-7 working days (up to 14) internationally, and a chip bracelet at 15 JOD, while the guide lists a single bracelet at 10 JOD."
    },
    'cards.worldCard': {
        ar: "بحاجة لتأكيد: جدول الرسوم يذكر بطاقة Business World (75 دينارًا) فقط، ولا يذكر بطاقة World للأفراد. تأكد أن هذه المزايا تخص بطاقة Business World.",
        en: "Needs confirmation: the fee table lists only the Business World card (75 JOD), not a personal World card. Confirm these benefits belong to the Business World card."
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
    ['فلسطين', 'فلسطيني', 'فلسطينية', 'عرب 48', 'عرب الداخل', 'palestine', 'palestinian', 'arabs of 48'],
    ['توصيل', 'ارامكس', 'أرامكس', 'aramex', 'delivery'],
    ['اسوارة', 'إسوارة', 'اسواره', 'bracelet'],
    ['مجمد', 'خامل', 'dormant'],
    ['اجياد', 'أجياد', 'ajiad'],
    ['شركاء', 'شريك', 'partner', 'partners', 'client apps'],
    ['تداول', 'trading', 'trade'],
    ['وكيل', 'وكلاء', 'agent', 'agents'],
    ['ايبان', 'آيبان', 'iban', 'بنك', 'bank'],
    ['اغلاق', 'إغلاق', 'اقفال', 'إقفال', 'تسكير', 'سكر', 'حذف الحساب', 'close account', 'closure', 'delete account', 'close', 'closed'],
    ['دينار', 'jod'],
    ['دولار', 'usd'],
    ['express remit', 'express limit', 'اكسبرس', 'إكسبرس', 'الصرافة السعودية', 'saudi exchange'],
    ['احتيال', 'نصب', 'مسروقة', 'مفقودة', 'fraud', 'stolen', 'lost card'],
    ['شكوى', 'شكاوى', 'complaint', 'complaints'],
    ['تصعيد', 'صعد', 'escalation', 'escalate'],
    ['غسل اموال', 'غسل الأموال', 'مشبوه', 'aml', 'suspicious', 'money laundering'],
    ['وفاة', 'متوفى', 'ورثة', 'deceased', 'death', 'heirs'],
    ['تحقق', 'التحقق', 'verification', 'verify'],
    ['صلاحية', 'انتهاء', 'منتهية', 'validity', 'expiry', 'expired'],
    ['كاش باك', 'استرداد نقدي', 'cashback'],
    ['تدريب', 'عرض', 'training', 'deck', 'sop']
];
