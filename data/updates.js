/* ============================================================================
   سجل التحديثات — What's new
   ----------------------------------------------------------------------------
   أضف كل تحديث جديد في أعلى القائمة. يظهر في الصفحة الرئيسية تحت
   "أُضيف أو حُدّث مؤخرًا"، ويُستخدم تاريخه كتاريخ آخر تحديث للمواضيع المذكورة.

   { date: 'YYYY-MM-DD',
     title: { ar: '…', en: '…' },
     items: ['معرّف الموضوع أو المستند', …] }
   ============================================================================ */
const UPDATES = [
    {
        date: '2026-12-22',
        title: { ar: 'Accuindex: خطوات فتح الحساب أو تمويل حساب MT5 محدّثة مع زر «نسخ الخطوات»، وقبول جواز السفر الفلسطيني لعرب 48 بشروط', en: 'Accuindex: updated steps to open an account or fund MT5, with a "Copy steps" button; Palestinian passports accepted for Arabs of 48 with conditions' },
        items: ['partners.accuindex', 'accountCreation.mainAccount', 'troubleshooting.accountCreationIssues']
    },
    {
        date: '2026-12-20',
        title: { ar: 'إضافة «إغلاق البطاقة» في البطاقات المدفوعة مسبقًا: الإغلاق نهائي ويتم بطلب من العميل بالبريد الإلكتروني', en: 'Added "Closing a card" under prepaid cards: closure is final and is requested by the customer by email' },
        items: ['cards.closeCard', 'sopBasics.serviceRequests']
    },
    {
        date: '2026-12-16',
        link: '#/sop',
        title: { ar: 'دليل "التعامل مع العملاء (SOP)" في القائمة: كل إجراءات الوحدات 11–20 في صفحات سهلة القراءة', en: '"Handling customers (SOP)" handbook in the menu: every procedure from modules 11–20 on easy-to-read pages' },
        items: ['sopCases.atmAgentIssues', 'sopCases.fraud', 'sopBasics.role', 'company.coreValues']
    },
    {
        date: '2026-12-15',
        title: { ar: 'عرض تدريب الخدمات: قسم جديد "التعامل مع العملاء (SOP)" ومواضيع جديدة للإيداع والسحب والبطاقات', en: 'Services training deck: new "Handling customers (SOP)" section and new topics for deposits, withdrawals and cards' },
        items: ['docs.servicesTraining', 'sopBasics.verification', 'sopBasics.contactSteps', 'sopBasics.serviceRequests',
                'sopCases.moneyNotArrived', 'sopCases.escalationContacts', 'sopCases.chargeback', 'sopCases.fraud',
                'sopCases.suspiciousActivity', 'sopCases.complaints', 'sopCases.escalation', 'sopCases.withdrawalIssues',
                'sopCases.atmAgentIssues', 'sopBasics.role', 'sopBasics.outbound', 'sopBasics.retention',
                'sopBasics.extraCare', 'sopBasics.dataProtection', 'cashIn.overview', 'cashOut.overview',
                'cards.validity', 'cards.expiredCards', 'troubleshooting.cliqNotReceived', 'docs.servicesTrainingPptx']
    },
    {
        date: '2026-12-15',
        title: { ar: 'تحديث الحسابات والرسوم والحدود والبطاقات حسب عرض تدريب الخدمات', en: 'Accounts, fees, limits and cards updated to match the services training deck' },
        items: ['accounts.boostAccount', 'accounts.xpandAccount', 'accounts.ezAccount', 'fees.cardFees', 'fees.serviceFees',
                'fees.cardLimits', 'fees.transactionLimits', 'cashOut.atmCard', 'cashOut.ibanCashOut', 'cards.cardTypes',
                'cards.goldCard', 'cards.worldCard', 'cards.cardRequestAndLimits', 'accountCreation.mainAccount',
                'customerInfo.undertaking', 'customerInfo.phoneNumberChange', 'customerInfo.dormant',
                'troubleshooting.loginIssues', 'troubleshooting.accountCreationIssues', 'troubleshooting.cardWithdrawalIssues',
                'troubleshooting.cardVisibilityIssues', 'accountClosure.closeAccount', 'cashIn.bankDeposit',
                'cashIn.alSaudiExchange', 'cashOut.alSaudiCashOut', 'cashIn.visaCard', 'cashIn.efawateercom',
                'transfers.internalTransfer', 'policies.accountPolicies', 'company.whoWeAre', 'company.coreValues',
                'company.license', 'contact.channels', 'forms.f1',
                'guides.front.cardStatus', 'guides.front.editCustomerInfo', 'guides.front.activateCard',
                'guides.front.resendCardPIN', 'guides.front.unblockCardPIN', 'guides.back.checkCardIssues',
                'guides.back.checkCardLimits', 'guides.back.checkCardTransactions']
    },
    {
        date: '2026-12-10',
        title: { ar: 'Accuindex: فتح الحساب والإيداع أصبحا من بوابة العملاء، وتحديث خطوات السعودي للصرافة، وإضافة "كيفية إغلاق الحساب"', en: 'Accuindex: account opening and deposits now go through the Client Portal; updated Al Saudi Exchange steps; added "How to close an account"' },
        items: ['partners.accuindex', 'cashIn.alSaudiExchange', 'cashOut.alSaudiCashOut', 'accountClosure.closeAccount']
    },
    {
        date: '2026-12-08',
        title: { ar: 'إضافة دليل تطبيقات الشركاء: 8 شركات تداول', en: 'Added the client apps guide: 8 trading partners' },
        items: ['partners.overview', 'partners.glance', 'partners.walletFees', 'partners.rules',
                'partners.accuindex', 'partners.ajiad', 'partners.arrowpay', 'partners.atfx',
                'partners.cfi', 'partners.raprime', 'partners.tradingroad', 'partners.valetax',
                'docs.tradingGuide']
    },
    {
        date: '2026-12-08',
        title: { ar: 'مكتبة المستندات: معاينة ملفات PDF وExcel وWord داخل الموقع', en: 'Document library: preview PDF, Excel and Word files in the site' },
        items: [],
        link: '#/documents'
    }
];
