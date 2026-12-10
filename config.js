/* ============================================================================
   الملفات والنماذج — Files & forms
   ----------------------------------------------------------------------------
   كل عنصر في files يظهر كموضوع في قسم "النماذج والملفات" وفي مكتبة المستندات.
   Each entry becomes a topic (category "forms" unless you set one) and a row in
   the Documents library.

   الحقول الأساسية (كما كانت):
     name   اسم الملف كما يظهر بالعربية
     file   مسار الملف (ضع الملفات الجديدة داخل مجلد documents/)
     steps  خطوات الإجراء (اختياري)

   حقول إضافية اختيارية:
     id            معرّف ثابت للرابط (إن لم يُحدد: forms.f0, forms.f1 ... حسب الترتيب)
                   ⚠️ عند إضافة ملف جديد بدون id أضفه في آخر القائمة حتى لا تتغير روابط الملفات القديمة.
     category      القسم الذي يظهر فيه الموضوع (الافتراضي forms)
     nameEn        الاسم بالإنجليزية
     description / descriptionEn   وصف قصير
     fileEn        نسخة إنجليزية من الملف (إن وجدت)
     updated       تاريخ آخر تحديث للملف بصيغة YYYY-MM-DD
     size / sizeEn حجم الملف بالبايت (يُعرض للموظف)
     visibility    'shareable' يمكن إرساله للعميل · 'internal' للموظفين فقط (الافتراضي)
                   · 'confidential' سري (يجب حمايته على الخادم، راجع README)
     tags          كلمات بحث إضافية
   ============================================================================ */
const config = {
    files: [
        {
            name: 'تنزيل ملف ترخيص الشركة ',
            file: 'globxpaypres.pdf',
            steps: [],
            nameEn: 'Company licence file',
            description: 'العرض التعريفي للشركة متضمنًا ترخيص البنك المركزي الأردني.',
            descriptionEn: 'Company presentation, including the Central Bank of Jordan licence.',
            updated: '2025-09-12',
            size: 1716685,
            visibility: 'internal',
            tags: ['ترخيص', 'رخصة', 'البنك المركزي', 'license', 'licence', 'CBJ', 'presentation']
        },
        {
            name: 'تنزيل ملف Charge Back',
            file: 'Chargeback form.pdf',
            steps: [
                'Verify the customer identity',
                'Check the transaction that the customer is talking about',
                'Ask the customer to fill the Charge back form : Mention to the customer that the result might take up to 45 days',
                'Once the customer send the form, send the email to operations team',
                'يرجى العلم أنه في حال رغبة العميل بتقديم نموذج اعتراض، يتم استيفاء رسوم بقيمة 5 JOD أو 7 USD تكون الرسوم مستردة في حال ثبت وجود خطأ بالحركة وكان الاعتراض صحيح، أما إذا تبين أن الحركة سليمة ولا يوجد فيها أي خطأ، فتكون الرسوم غير مستردة'
                     ],
            nameEn: 'Chargeback form',
            description: 'نموذج الاعتراض على حركة بطاقة، يعبّئه العميل ويُرسل إلى فريق العمليات.',
            descriptionEn: 'Card transaction dispute form. The customer fills it in and it goes to the Operations team.',
            updated: '2010-07-15',
            size: 23200,
            visibility: 'shareable',
            tags: ['اعتراض', 'استرداد', 'chargeback', 'dispute']
        },
        {
            name: 'تنزيل ملف Globx Agent Networks',
            file: 'GlobXpay Networks.xlsx',
            steps: [],
            nameEn: 'GlobXpay agent networks (all countries)',
            description: 'فروع وكلاء الصرافة المعتمدين حسب الدولة: الأردن، فلسطين، الكويت، لبنان، السعودية، البحرين، مصر، قطر، سوريا، اليمن، الإمارات وأمريكا.',
            descriptionEn: 'Approved exchange agent branches by country: Jordan, Palestine, Kuwait, Lebanon, Saudi Arabia, Bahrain, Egypt, Qatar, Syria, Yemen, UAE and USA.',
            updated: '2026-01-24',
            size: 93122,
            visibility: 'internal',
            tags: ['وكلاء', 'وكيل', 'فروع', 'صرافة', 'agents', 'branches', 'exchange']
        },
          {
            name: 'GlobXpay-Aramex Delivery Charges',
            file: 'GlobXpay-Aramex Delivery Charges.xlsx',
            steps: [],
            nameEn: 'GlobXpay-Aramex delivery charges',
            description: 'أسعار توصيل البطاقات عبر أرامكس: داخل عمّان، باقي المحافظات، والدول الأخرى.',
            descriptionEn: 'Card delivery prices by Aramex: Amman, other governorates and other countries.',
            updated: '2026-05-06',
            size: 42709,
            visibility: 'internal',
            tags: ['توصيل', 'أرامكس', 'ارامكس', 'شحن البطاقة', 'delivery', 'aramex']
        },
        {
            name: 'أسعار إصدار البطاقات وأسعار التوصيل',
            file: 'Card Items Price.xlsx',
            steps: [
                'يحتوي الملف على أسعار إصدار البطاقات لكل جهة: Globx، Valetax، Trading Road، Gabbi Digital',
                'كل صفحة تُبيّن اسم البطاقة بالعربي والإنجليزي، السعر، والعملة (دينار أو دولار)',
                'صفحة "Card deliveries" تحتوي على أسعار التوصيل لجميع الدول',
                'تأكد من اختيار الصفحة الصحيحة حسب الجهة التي يتبع لها العميل قبل إخباره بالسعر'
            ],
            nameEn: 'Card issuance and delivery prices',
            description: 'أسعار إصدار البطاقات لكل جهة (Globx، Valetax، Trading Road، Gabbi Digital) وأسعار التوصيل لجميع الدول.',
            descriptionEn: 'Card issuance prices for each entity (Globx, Valetax, Trading Road, Gabbi Digital) and delivery prices for all countries.',
            updated: '2026-08-03',
            size: 22403,
            visibility: 'internal',
            tags: ['أسعار', 'سعر البطاقة', 'بطاقات', 'card price', 'prices', 'Gabbi']
        },
        {
            name: 'تنزيل ملف Globx Agent Networks للعملاء داخل الأردن',
            file: 'GlobXpay Agent Networks - Jordan.xlsx',
            steps: [],
            nameEn: 'GlobXpay agent networks (Jordan)',
            description: 'شبكة وكلاء GlobXpay داخل الأردن للإيداع والسحب النقدي.',
            descriptionEn: 'GlobXpay agent network inside Jordan for cash deposits and withdrawals.',
            updated: '2026-11-22',
            size: 17316,
            visibility: 'internal',
            tags: ['وكلاء الأردن', 'وكيل', 'agents jordan', 'cash']
        },
        {
            id: 'docs.tradingGuide',
            category: 'partners',
            name: 'دليل مركز الاتصال السريع: تطبيقات الشركاء (PDF)',
            nameEn: 'Client apps: Call Center quick guide (PDF)',
            file: 'documents/GlobXpay_Trading_Clients_Guide_AR.pdf',
            fileEn: 'documents/GlobXpay_Trading_Clients_Guide_EN.pdf',
            steps: [],
            description: 'الدليل الكامل للشركاء الثمانية: فتح الحساب، الإيداع والسحب، الرسوم ومن يدفعها، البطاقة، وإجابات جاهزة لأسئلة العملاء. 30 صفحة، بالعربية والإنجليزية.',
            descriptionEn: 'The full guide for the eight clients: account opening, deposits and withdrawals, fees and who pays, cards, and ready answers to customer questions. 30 pages, Arabic and English.',
            updated: '2026-12-07',
            size: 2083851,
            sizeEn: 1880462,
            visibility: 'internal',
            tags: ['شركاء', 'تداول', 'partners', 'trading', 'client apps', 'call center']
        }
    ],

    /* معلومات الملفات المرفقة بمواضيع أخرى (ليست ضمن القائمة أعلاه) — حسب اسم الملف */
    fileInfo: {
        'UndertakingForm.docx': {
            nameEn: 'Undertaking form',
            description: 'نموذج تعهد لتجديد وثيقة الهوية التالفة أو غير الواضحة، يُرسل للعميل مع طلب مستند داعم.',
            descriptionEn: 'Undertaking form for a damaged or unclear ID, sent to the customer together with a request for a supporting document.',
            updated: '2026-09-22',
            size: 182171,
            visibility: 'shareable',
            tags: ['تعهد', 'هوية تالفة', 'undertaking']
        },
        'Change number form.pdf': {
            nameEn: 'Phone number change form',
            description: 'نموذج طلب تغيير رقم الهاتف المسجّل، يعبّئه العميل ويرفق صورة الهوية.',
            descriptionEn: 'Request form to change the registered phone number. The customer fills it in and attaches the ID.',
            updated: '2025-04-29',
            size: 160146,
            visibility: 'shareable',
            tags: ['تغيير الرقم', 'رقم الهاتف', 'change number', 'phone']
        }
    }
};
