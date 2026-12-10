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
