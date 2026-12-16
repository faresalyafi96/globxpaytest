/* ============================================================================
   دليل التعامل مع العملاء (SOP) — SOP handbook
   ----------------------------------------------------------------------------
   يرتّب مواضيع قاعدة المعرفة في وحدات كما في دليل التدريب على الخدمات
   (الوحدات 11–20، المبنية على SOP v2.0 / GXP-CAR-SOP-001).
   النص نفسه في المواضيع (data/knowledge-base.js و knowledge-base.en.js):
   عدّل الموضوع هناك، وسيظهر التعديل هنا وفي صفحة الموضوع معًا.

   modules  الوحدات بالترتيب. num رقم الوحدة في دليل التدريب، sop رقم الإجراء،
            topics معرّفات المواضيع بترتيب القراءة.
   quick    اختصارات "اذهب مباشرة إلى الإجراء" في صفحة الدليل.
   ============================================================================ */

const SOP_GUIDE = {
    title: { ar: 'التعامل مع العملاء (SOP)', en: 'Handling customers (SOP)' },
    intro: {
        ar: 'كيف نتحقق ونجيب ونصعّد ونحمي، بناءً على SOP v2.0 (GXP-CAR-SOP-001). كل وحدة تجمع إجراءاتها في صفحة واحدة تُقرأ من الأعلى إلى الأسفل.',
        en: 'How we verify, answer, escalate and protect, based on SOP v2.0 (GXP-CAR-SOP-001). Each module puts its procedures on one page you read from top to bottom.'
    },
    docId: 'docs.servicesTraining',
    systemsSection: 'systems',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 13v-1a8 8 0 0116 0v1" stroke-linecap="round"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M19 19c0 1.5-2 2.5-5 2.5" stroke-linecap="round"/></svg>',

    modules: [
        {
            id: 'start', num: 0, sop: '',
            title: { ar: 'ابدأ من هنا: دورنا والقنوات والأنظمة', en: 'Start here: our role, channels and systems' },
            desc: {
                ar: 'ما نقوم به وما لا نقوم به، والقنوات التي نغطيها، والأنظمة التي نستخدمها يوميًا.',
                en: 'What we do and do not do, the channels we cover and the systems we use every day.'
            },
            topics: ['sopBasics.role']
        },
        {
            id: 'verify', num: 11, sop: 'SOP 1',
            title: { ar: 'التحقق من هوية العميل', en: "Verifying the customer's identity" },
            desc: {
                ar: 'قبل مشاركة أي معلومة أو تنفيذ أي طلب: ماذا تسأل، وما لا تسأل عنه أبدًا، والحالات الخاصة وعلامات التحذير.',
                en: 'Before sharing any information or acting on a request: what to ask, what never to ask, special cases and warning signs.'
            },
            topics: ['sopBasics.verification']
        },
        {
            id: 'requests', num: 12, sop: 'SOP 2',
            title: { ar: 'الاستفسارات والطلبات', en: 'Inquiries and requests' },
            desc: {
                ar: 'الخطوات الثماني لكل تواصل، وطلبات الخدمة: الفتح المستعجل، تغيير الهاتف، البطاقات والأساور، الحساب الخامل، ووفاة العميل.',
                en: 'The eight steps of every contact, and service requests: urgent opening, phone change, cards and bracelets, dormant accounts and a customer\'s death.'
            },
            topics: ['sopBasics.contactSteps', 'customerInfo.undertaking', 'customerInfo.phoneNumberChange', 'sopBasics.serviceRequests', 'customerInfo.dormant']
        },
        {
            id: 'payments', num: 13, sop: 'SOP 3',
            title: { ar: 'مشكلات الدفع والمحفظة', en: 'Payment and wallet issues' },
            desc: {
                ar: 'مال لم يصل، وسحوبات وتحويلات عالقة، ومشكلات البطاقات والصرافات والوكلاء، والاعتراض على معاملة بطاقة.',
                en: 'Money that has not arrived, stuck withdrawals and transfers, card, ATM and agent problems, and card disputes.'
            },
            topics: ['sopCases.moneyNotArrived', 'sopCases.withdrawalIssues', 'sopCases.atmAgentIssues', 'sopCases.chargeback']
        },
        {
            id: 'complaints', num: 14, sop: 'SOP 4',
            title: { ar: 'الشكاوى', en: 'Complaints' },
            desc: {
                ar: 'دورنا في الشكوى: نهدّئ ونستمع ونساعد ونوثّق ونحوّل إلى قسم الشكاوى، وما يجب أن تتضمنه رسالتك.',
                en: 'Our part in a complaint: calm, listen, help, record and pass it to the Complaints department, and what your message must include.'
            },
            topics: ['sopCases.complaints']
        },
        {
            id: 'escalation', num: 15, sop: 'SOP 5',
            title: { ar: 'التصعيد', en: 'Escalation' },
            desc: {
                ar: 'مستويات التصعيد الأربعة، ومتى تصعّد فورًا، وإلى من، وكيف تصعّد بشكل صحيح.',
                en: 'The four escalation levels, when to escalate at once, to whom, and how to escalate well.'
            },
            topics: ['sopCases.escalation', 'sopCases.escalationContacts']
        },
        {
            id: 'fraud', num: 16, sop: 'SOP 6',
            title: { ar: 'الاحتيال والبطاقات المفقودة', en: 'Fraud and lost cards' },
            desc: {
                ar: 'ماذا تفعل أثناء التواصل، وخلال 30 دقيقة، وبعدها، عند الاحتيال أو المعاملات غير المصرّح بها أو فقدان البطاقة.',
                en: 'What to do during the contact, within 30 minutes and afterwards, for fraud, unauthorised transactions or a lost card.'
            },
            topics: ['sopCases.fraud']
        },
        {
            id: 'aml', num: 17, sop: 'SOP 7',
            title: { ar: 'النشاط المشبوه (مكافحة غسل الأموال)', en: 'Suspicious activity (AML)' },
            desc: {
                ar: 'لاحظه، بلّغ عنه، ولا تقل شيئًا: علامات التحذير وخطوات الإبلاغ.',
                en: 'Spot it, report it, say nothing: warning signs and how to report.'
            },
            topics: ['sopCases.suspiciousActivity']
        },
        {
            id: 'outbound', num: 18, sop: 'SOP 9–10',
            title: { ar: 'الاتصال الصادر والاحتفاظ وإغلاق الحساب', en: 'Outbound calls, retention and closing an account' },
            desc: {
                ar: 'قواعد المكالمات الصادرة والمتابعة، والاحتفاظ بالعملاء المعرّضين للمغادرة، وإغلاق الحساب من التطبيق أو عن طريق مركز الاتصال.',
                en: 'Rules for outbound calls and follow-ups, keeping customers at risk of leaving, and closing an account in the app or through the contact center.'
            },
            topics: ['sopBasics.outbound', 'sopBasics.retention', 'accountClosure.closeAccount']
        },
        {
            id: 'care', num: 19, sop: 'SOP 11',
            title: { ar: 'العملاء الذين يحتاجون عناية خاصة', en: 'Customers who need extra care' },
            desc: {
                ar: 'المبادئ، والتسهيلات حسب الحاجة، وما تفعله أثناء التواصل.',
                en: 'Principles, adjustments by need, and what to do during the contact.'
            },
            topics: ['sopBasics.extraCare']
        },
        {
            id: 'data', num: 20, sop: 'SOP 12',
            title: { ar: 'حماية بيانات العملاء', en: 'Protecting customer data' },
            desc: {
                ar: 'ما تفعله دائمًا وما لا تفعله أبدًا، وحقوق العميل وفق قانون حماية البيانات الشخصية.',
                en: 'What you always do and never do, and the customer\'s rights under the personal data protection law.'
            },
            topics: ['sopBasics.dataProtection']
        }
    ],

    quick: [
        { topic: 'sopCases.fraud',                label: { ar: 'بطاقة مفقودة أو مسروقة أو احتيال', en: 'Lost or stolen card, or fraud' } },
        { topic: 'sopCases.suspiciousActivity',   label: { ar: 'نشاط مشبوه', en: 'Suspicious activity' } },
        { topic: 'sopCases.moneyNotArrived',      label: { ar: 'مال لم يصل إلى الحساب', en: 'Money has not arrived' } },
        { topic: 'sopCases.chargeback',           label: { ar: 'اعتراض على معاملة بطاقة', en: 'Card dispute (chargeback)' } },
        { topic: 'sopCases.complaints',           label: { ar: 'العميل يريد تقديم شكوى', en: 'Customer wants to complain' } },
        { topic: 'sopCases.escalation',           label: { ar: 'العميل يطلب مديرًا', en: 'Customer asks for a manager' } },
        { topic: 'customerInfo.phoneNumberChange', label: { ar: 'تغيير رقم الهاتف', en: 'Changing the phone number' } },
        { topic: 'customerInfo.undertaking',      label: { ar: 'هوية منتهية أو تالفة', en: 'Expired or damaged ID' } },
        { topic: 'customerInfo.dormant',          label: { ar: 'حساب خامل', en: 'Dormant account' } },
        { topic: 'accountClosure.closeAccount',   label: { ar: 'إغلاق الحساب', en: 'Closing an account' } }
    ]
};
