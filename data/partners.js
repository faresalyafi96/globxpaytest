/* ============================================================================
   شركاء التداول (تطبيقات الشركاء) — Trading partners / client apps
   ----------------------------------------------------------------------------
   Source: "Client Apps: Call Center Quick Guide" (AR + EN PDFs in /documents)
           Call Center handover, client summary (Business Development,
           30 Nov 2026) · updated 7 Dec 2026.

   Every figure here is copied from the guide. Do not round or "fix" numbers.
   A row with  tbc: true  is NOT confirmed: agents must not quote the figure.

   Inline markup used in the strings below:
     [[Feed My Trade Account]]  → shown as an app button / menu label
     **text**                    → bold

   Structure:
     PARTNER_STD          shared tables (standard wallet fees, sign-up steps)
     PARTNERS[]           one object per client, A–Z
     PARTNER_GLANCE_ROWS  rows of the comparison table
     PARTNER_RULES        "Rules for all"
   Each partner becomes a page "partners.<id>" in the category "partners".
   ============================================================================ */

const L = (ar, en) => ({ ar, en });

const PARTNER_GUIDE = {
    updated: '2026-12-07',
    status: L('نهائي · 30 تشرين الثاني 2026', 'Final · 30 Nov 2026'),
    source: L('المصدر: ملخص تسليم مركز الاتصال لجميع الشركاء (تطوير الأعمال، 30 تشرين الثاني 2026) · تحديث 7 كانون الأول 2026',
              'Source: Call Center handover, client summary (Business Development, 30 Nov 2026) · updated 7 Dec 2026'),
    docId: 'docs.tradingGuide'
};

/* --------------------------- نصوص الواجهة للقسم --------------------------- */
const PT = {
    opening:   L('فتح الحساب', 'Account opening'),
    money:     L('الإيداع والسحب', 'Deposits & withdrawals'),
    fees:      L('الرسوم ومن يدفعها', 'Fees & who pays'),
    card:      L('البطاقة', 'Card'),
    qa:        L('العميل يسأل وأنت تجيب', 'Customer asks, you answer'),
    qaKey:     L('قل = العبارة التي تستخدمها مع العميل. الإجراء = ما تقوم به أنت كموظف.', 'Say = words to use with the customer. Do = your action as the agent.'),
    asks:      L('العميل يسأل', 'Customer asks'),
    say:       L('قل', 'Say'),
    do:        L('الإجراء', 'Do'),
    referTo:   L('حوّل إلى {x} في', 'Refer to {x} for'),
    feesIntro: L('التطبيق يعرض دائمًا الرسوم والمبلغ الإجمالي قبل أن يؤكد العميل.', 'The app always shows the fee and total before the customer confirms.'),
    tradeFees: L('الإيداع والسحب من حساب التداول', 'Trading account deposits and withdrawals'),
    addMoney:  L('إضافة الأموال إلى المحفظة', 'Adding money to the wallet'),
    cashOut:   L('السحب من المحفظة', 'Cashing out from the wallet'),
    otherFees: L('رسوم أخرى في المحفظة والبطاقة', 'Other wallet and card fees'),
    howIssued: L('كيف تصدر البطاقة', 'How the card is issued'),
    cardFees:  L('رسوم البطاقة', 'Card fees'),
    colWhat:   L('العملية', 'What'),
    colFee:    L('الرسوم', 'Fee'),
    colPaid:   L('يدفعها', 'Paid by'),
    colExc:    L('استثناء', 'Exception'),
    colMethod: L('الطريقة', 'Method'),
    customer:  L('العميل', 'Customer'),
    none:      L('بدون', 'None'),
    tbc:       L('قيد التأكيد', 'TBC'),
    tbcLong:   L('غير مؤكد بعد لهذه الشركة. لا تذكر الرقم للعميل، وقل له: "التطبيق يعرض لك الرسوم والمبلغ الإجمالي بالضبط قبل التأكيد."',
                 'Not yet confirmed for this client. Don\'t quote the figure. Say: "The app shows you the exact fee and total before you confirm."'),
    deposit:   L('الإيداع', 'Deposit'),
    withdrawal:L('السحب', 'Withdrawal'),
    clientOf:  L('الشركة {n} من 8', 'Client {n} of 8'),
    pickTitle: L('اختر الشركة التي يتداول معها العميل', 'Pick the client the customer trades with'),
    otherNames:L('أسماء شركات أخرى قد تسمعها', 'Other client names you may hear'),
    openedBy:  L('يفتح الحساب', 'Opened by'),
    depWdFee:  L('رسوم الإيداع / السحب', 'Dep. / wd. fee'),
    topic:     L('الموضوع', 'Topic'),
    glanceNote:L('التوصيل "2 / 3 / 5–9" = 2 دينار في عمّان، 3 دنانير في باقي المحافظات، ومن 5 إلى 9 دنانير خارج الأردن.',
                 'Delivery "JOD 2 / 3 / 5–9" = JOD 2 in Amman, JOD 3 in other governorates, JOD 5 to 9 abroad.'),
    cfiExtra:  L('لدى CFI Pay رسوم إضافية قليلة على المحفظة والبطاقة (التحويلات، المشتريات الصغيرة أونلاين، الحساب الخامل). راجع صفحة رسوم CFI Pay.',
                 'CFI Pay has a few extra wallet and card fees (transfers, small online purchases, dormant accounts). See the CFI Pay fees page.'),
    walletIntro: L('رسوم GlobXpay المعتادة لجميع الشركات. راجع عمود الاستثناءات قبل أن تجيب.', 'GlobXpay standard fees for all clients. Check the exception column before you answer.'),
    addGroup:  L('إضافة الأموال', 'Add money'),
    outGroup:  L('السحب', 'Cash out'),
    labels:    L('رموز ستراها في الدليل', 'Labels you will see'),
    whoPays:   L('من يدفع الرسوم', 'Who pays the fee'),
    uiLabel:   L('اسم الزر أو القائمة كما يظهر في التطبيق بالضبط', 'Button or menu name, exactly as it appears in the app'),
    client:    L('الشركة', 'Client')
};

/* --------------------------- جداول ونصوص مشتركة --------------------------- */
const PARTNER_STD = {
    eligibility: L('**من يحق له فتح حساب:** من عمر 18 سنة فأكثر مع هوية سارية. الأردني يستخدم الهوية الشخصية (الرقم الوطني)، وغير الأردني يستخدم جواز السفر وبطاقة الإقامة. الحد الأعلى للرصيد 20,000 دينار للشخص (أو ما يعادلها بالدولار).',
                   '**Who can hold an account:** 18 or over with a valid ID. Jordanians use the national ID; non-Jordanians use passport and residency card. Up to JOD 20,000 per person (or the USD equivalent).'),

    signup: [
        L('رقم الهاتف ورمز من 6 أرقام يصل عبر SMS أو واتساب.', 'Mobile number and a 6-digit code by SMS or WhatsApp.'),
        L('كلمة مرور من 8 خانات أو أكثر، فيها أحرف كبيرة وصغيرة ورقم ورمز خاص.', 'Password: 8+ characters with upper and lower case, a number and a special character.'),
        L('التحقق الإلكتروني (e-KYC): مسح الهوية، ثم تأكيد البيانات المقروءة منها، ثم صورة سيلفي.', 'e-KYC: scan the ID, confirm the details read from it, take a selfie.'),
        L('أسئلة: الغرض من الحساب، البريد الإلكتروني، الإقامة، العنوان، العمل ومصدر الدخل.', 'Questions: purpose, email, residency, address, work and source of income.'),
        L('إرسال الطلب. تُفتح المحفظة ويُنشأ حساب EZ تلقائيًا.', 'Submit. The wallet opens with the EZ account created automatically.')
    ],
    signupStd:   L('خطوات التسجيل (المسار المعتاد في GlobXpay)', 'Sign-up steps (standard GlobXpay flow)'),
    signup2min:  L('خطوات التسجيل (حوالي دقيقتين)', 'Sign-up steps (about 2 minutes)'),

    noCarryOver: L('خاصية الملف الموحّد لجميع الشركاء غير مفعّلة بعد، لذلك لا تنتقل محفظة GlobXpay الحالية إلى هذا الحساب.',
                   'One profile across all clients is not live yet, so an existing GlobXpay wallet does not carry over.'),

    cardLate:    L('إذا لم تصل البطاقة بعد 4 أيام عمل: تحقّق من عنوان التوصيل وصعّد الحالة إلى GlobXpay.',
                   'Card not arrived after 4 working days: check the delivery address and escalate to GlobXpay.'),
    qaLate: { q: L('بطاقتي لم تصل.', 'My card hasn\'t arrived.'), do: L('بعد 4 أيام عمل: تحقّق من عنوان التوصيل وصعّد الحالة إلى GlobXpay.', 'After 4 working days: check the delivery address and escalate to GlobXpay.') },

    delivJo:     L('2 دينار في عمّان، 3 دنانير في باقي المحافظات', 'JOD 2 Amman, JOD 3 other governorates'),
    delivAbroad: L('من 5 إلى 9 دنانير', 'JOD 5 to 9'),
    stdCardFees: L('رسوم بطاقات GlobXpay المعتادة', 'Standard GlobXpay card fees'),

    clientCharges: x => L(`أي رسوم تفرضها ${x.ar} من طرفها خاصة بها. حوّل هذه الأسئلة إلى ${x.ar}.`, `Any charge ${x.en} applies on its side is ${x.en}'s own. Refer those questions to ${x.en}.`),

    /* رسوم المحفظة المعتادة — صف واحد لكل طريقة، والشركات تعدّل ما يخصها فقط */
    walletAdd: {
        cliq:      { what: L('كليك CliQ (طلب من الاسم المستعار [[GlobXpay]])', 'CliQ (request from alias [[GlobXpay]])'),
                     fee: L('بدون رسوم', 'No fee'), payer: 'none',
                     exc: L('RA Prime: غير متاح (دولار فقط)', 'RA Prime: not available (USD only)') },
        efawateer: { what: L('إي فواتيركم: GlobXpay › Individual Account Funding', 'eFAWATEERcom › GlobXpay › Individual Account Funding'),
                     fee: L('من 0.5 إلى 3 دنانير حسب المبلغ', 'JOD 0.5 to 3 by amount'), tbc: true, payer: 'customer',
                     exc: L('RA Prime: غير متاح (دولار فقط)', 'RA Prime: not available (USD only)') },
        card:      { what: L('بطاقة خصم أو ائتمان، Apple Pay', 'Debit or credit card, Apple Pay'),
                     fee: L('3%', '3%'), tbc: true, payer: 'customer',
                     exc: L('Valetax: تغطيها Valetax', 'Valetax: covered by Valetax') },
        bank:      { what: L('حوالة بنكية أو إيداع نقدي في البنك (يرسل العميل الإيصال)', 'Bank transfer or cash deposit at a bank (customer sends the receipt)'),
                     fee: L('تظهر في التطبيق', 'Shown in app'), tbc: true, payer: 'customer',
                     exc: L('CFI: ثابتة 2 دينار / 2.8 دولار · RA Prime: حوالة بالدولار فقط', 'CFI: fixed JOD 2 / USD 2.8 · RA Prime: USD transfer only') },
        agent:     { what: L('نقدًا لدى وكيل GlobXpay', 'Cash at a GlobXpay agent'),
                     fee: L('بالتكلفة', 'At cost'), tbc: true, payer: 'customer' }
    },
    walletOut: {
        iban:      { what: L('حوالة بنكية إلى IBAN باسم العميل ([[Payments › Transfer To BANK]])', 'Bank transfer to own-name IBAN ([[Payments › Transfer To BANK]])'),
                     fee: L('تظهر في التطبيق', 'Shown in app'), tbc: true, payer: 'customer',
                     exc: L('CFI: ثابتة 2 دينار / 2.8 دولار', 'CFI: fixed JOD 2 / USD 2.8') },
        agent:     { what: L('سحب نقدي لدى الوكيل', 'Agent cash withdrawal'),
                     fee: L('بالتكلفة', 'At cost'), tbc: true, payer: 'customer' },
        atm:       { what: L('سحب من الصراف الآلي (أي صراف Mastercard)', 'ATM withdrawal (any Mastercard ATM)'),
                     fee: L('4% بحد أدنى 4 دولار، مضافًا إليها رسوم الصراف من خارج الشبكة: 1.5 دولار في أي صراف داخل الأردن، وخارج الأردن حسب مالك الصراف',
                            '4%, min USD 4, plus the out-of-network charge: USD 1.5 at any ATM in Jordan; set by the ATM owner abroad'),
                     payer: 'customer' }
    }
};

/* خطوات التسجيل لعملاء CFI (6 خطوات) */
const CFI_SIGNUP = [
    L('رقم الهاتف (+962 تلقائيًا) ورمز من 6 أرقام يصل عبر SMS أو واتساب.', 'Mobile number (+962 by default) and a 6-digit code by SMS or WhatsApp.'),
    ...PARTNER_STD.signup.slice(1),
    L('تسجيل الدخول إلى CFI Pay برقم الهاتف وكلمة المرور ورمز لمرة واحدة.', 'Log in to CFI Pay with mobile number, password and a one-time code.')
];

/* ================================ الشركاء ================================ */
const PARTNERS = [

/* ------------------------------- 1 Accuindex ------------------------------ */
{
    id: 'accuindex',
    updated: '2026-12-22',      /* تاريخ آخر تحديث لهذه الصفحة إن كان بعد تاريخ الدليل */
    name: L('Accuindex', 'Accuindex'),
    short: L('Accuindex', 'Accuindex'),
    tagline: L('تطبيق GlobXpay بعلامة Accuindex. ينشئ العميل محفظته من بوابة العملاء في Accuindex، ثم يدخل التطبيق برقم المرجع.', 'Accuindex-branded GlobXpay app. Customers create their wallet in the Accuindex Client Portal, then log in to the app with a reference number.'),
    card1: { opens: L('العميل عبر [[Create Wallet]] في بوابة العملاء', 'Customer, [[Create Wallet]] in the Client Portal'), fee: L('1.5 دولار / 1 دينار لكل عملية · تدفعها Accuindex', 'USD 1.5 / JOD 1 each way · Accuindex pays') },
    facts: [
        { k: L('من يفتح الحساب', 'Account opened by'), v: L('العميل نفسه عبر [[Create Wallet]] في بوابة العملاء (my.accuindex.com)', 'The customer, with [[Create Wallet]] in the Client Portal (my.accuindex.com)') },
        { k: L('العملة', 'Currency'), v: L('دينار ودولار', 'JOD & USD') },
        { k: L('الرسوم، تدفعها Accuindex', 'Fees, paid by Accuindex'), v: L('الإيداع والسحب: 1.5 دولار / 1 دينار لكل عملية', 'Deposit and withdrawal: USD 1.5 / JOD 1 each') },
        { k: L('البطاقة', 'Card'), v: L('تُطلب من التطبيق · مجانية للمقيمين في الأردن', 'Requested in the app · free for Jordan residents') }
    ],
    referTo: { who: L('مدير الحساب في Accuindex', 'the Accuindex account manager'), items: [
        L('**عمليات السحب** من حساب التداول.', '**Withdrawals** from the trading account.'),
        L('أي رسوم تفرضها Accuindex من طرفها خاصة بها.', 'Any charge Accuindex applies on its side is Accuindex\'s own.')
    ]},
    opening: {
        title: L('العميل ينشئ المحفظة من بوابة العملاء', 'The customer creates the wallet in the Client Portal'),
        text: [
            L('ينشئ العميل محفظة GlobXpay من بوابة العملاء في Accuindex عبر [[Create Wallet]]، ثم يدخل تطبيق GlobXpay بعد اختيار ACCUINDEX عبر [[Reference Number Login]].', 'The customer creates the GlobXpay wallet in the Accuindex Client Portal with [[Create Wallet]], then selects ACCUINDEX in the GlobXpay app and logs in with [[Reference Number Login]].'),
            L('الخطوات كاملة (من 1 إلى 7) في قسم الإيداع والسحب أدناه. إذا اتصل عميل يريد فتح حساب، أرشده خلالها.', 'The full steps (1 to 7) are in the deposits and withdrawals section below. If a customer calls to open an account, walk them through these steps.')
        ],
        eligibility: PARTNER_STD.eligibility,
        callout: L('**السحب لا يتم من التطبيق.** يتواصل العميل مع مدير حسابه في Accuindex.', '**Withdrawals are not done in the app.** The customer contacts their Accuindex account manager.')
    },
    /* حُدّث في 10 كانون الأول 2026 بطلب الإدارة: خطوات تمويل حساب MT5 من بوابة العملاء.
       وحُدّث في 22 كانون الأول 2026 بنص الإدارة: فتح الحساب أو التمويل، والدفع من التطبيق */
    deposit: {
        title: L('كيفية فتح حساب أو تمويل حساب MT5 عبر محفظة GlobXpay', 'How to open an account or fund your MT5 account through the GlobXpay wallet'),
        groups: [
            { title: L('في بوابة العملاء (Client Portal)', 'In the Client Portal'), steps: [
                { t: L('تسجيل الدخول', 'Log in'), d: L('ادخل إلى my.accuindex.com، واختر [[Client Portal]] (وليس IB Portal)، ثم سجّل الدخول.', 'Go to my.accuindex.com, select [[Client Portal]] (not IB Portal) and log in.') },
                { t: L('بدء الإيداع', 'Start your deposit'), d: L('اختر [[Deposit]]، ثم اختر [[GlobXpay]].', 'Select [[Deposit]], then choose [[GlobXpay]].') },
                { t: L('اختيار الحساب', 'Choose your account'), d: L('اختر الحساب الذي تريد الإيداع فيه.', 'Select the account you want to deposit into.') },
                { t: L('إنشاء المحفظة', 'Create your wallet'), d: L('اضغط على [[Create Wallet]]، واملأ بياناتك، ثم أرسلها.', 'Click [[Create Wallet]], fill in your information and submit.') }
            ]},
            { title: L('على الهاتف', 'On your phone'), steps: [
                { t: L('رسالة SMS', 'Check your SMS'), d: L('ستصلك رسالة تؤكد أن حسابك في GlobXpay أصبح جاهزًا لاستكمال إجراءات إنشاء الحساب.', 'You will receive a message confirming your GlobXpay account is ready for you to complete the account setup.') },
                { t: L('تحميل التطبيق', 'Download the app'), d: L('حمّل تطبيق GlobXpay على iPhone أو Android.', 'Get GlobXpay for iPhone or Android.') },
                { t: L('تسجيل الدخول إلى التطبيق', 'Log in to the app'), d: L('اضغط على محرك البحث وتأكد من اختيار ACCUINDEX، ثم اضغط [[Reference Number Login]] وأكمل خطوات التسجيل.', 'Tap the search bar and make sure ACCUINDEX is selected, then tap [[Reference Number Login]] and complete onboarding.') },
                { t: L('شحن المحفظة', 'Fund your wallet'), d: L('أضف رصيدًا إلى حسابك في GlobXpay.', 'Add funds to your GlobXpay account.') }
            ]},
            { title: L('بالعودة إلى بوابة العملاء', 'Back in the Client Portal'), steps: [
                { t: L('تمويل حساب MT5', 'Fund your MT5'), d: L('ارجع إلى المحفظة في البوابة، وحوّل المبلغ إلى حساب MT5. أو يمكنك التمويل من تطبيق GlobXpay عبر خيار [[ادفع إلى Accuindex]].', 'Go back to the wallet on the portal and transfer the funds to your MT5 account. Or fund it from the GlobXpay app with the [[Pay to Accuindex]] option.') }
            ]}
        ]
    },
    withdrawal: {
        title: L('السحب (Accuindex ← المحفظة)', 'Withdrawal (Accuindex › wallet)'),
        flow: [L('العميل', 'Customer'), L('يتواصل مع مدير الحساب في Accuindex', 'Contacts the Accuindex account manager')],
        notes: [
            L('انصح العميل **بالتواصل مع مدير حسابه في Accuindex** لإجراء السحب.', 'Advise the customer to **contact their Accuindex account manager** to withdraw.'),
            L('**الرسوم: 1.5 دولار / 1 دينار تدفعها Accuindex.** لا شيء على العميل.', '**Fee: USD 1.5 / JOD 1, paid by Accuindex.** Nothing is charged to the customer.')
        ]
    },
    tradeFees: [
        { what: L('إيداع: من بوابة العملاء عبر محفظة GlobXpay', 'Deposit: from the Client Portal through the GlobXpay wallet'), fee: L('1.5 دولار / 1 دينار', 'USD 1.5 / JOD 1'), payer: 'client' },
        { what: L('سحب: عن طريق مدير الحساب', 'Withdrawal: through the account manager'), fee: L('1.5 دولار / 1 دينار', 'USD 1.5 / JOD 1'), payer: 'client' }
    ],
    card: {
        steps: [
            L('يطلب العميل **أي نوع بطاقة من التطبيق**. عند وصولها: [[Cards › Activate]].', 'The customer **requests any card type in the app**. On arrival: [[Cards › Activate]].'),
            L('**مقيم في الأردن:** البطاقة مجانية وتدفع Accuindex رسوم التوصيل. تُخصم رسوم البطاقة عند الطلب وتُعاد خلال 24 ساعة.', '**Lives in Jordan:** the card is free and Accuindex pays the delivery. The card fee is deducted at request and refunded within 24 hours.'),
            L('**مقيم خارج الأردن:** رسوم بطاقات GlobXpay المعتادة (**البطاقة الذهبية بالدولار: 15 دولار**)، ويدفع العميل رسوم التوصيل.', '**Lives outside Jordan:** standard GlobXpay card fees (**Gold USD card: USD 15**), and the customer pays the delivery.')
        ],
        fees: [
            { what: L('البطاقة، لعميل مقيم في الأردن', 'Card, customer living in Jordan'), fee: L('مجانية (تُخصم ثم تُعاد خلال 24 ساعة)', 'Free (deducted, then refunded within 24 hours)'), payer: 'client' },
            { what: L('البطاقة، لعميل مقيم خارج الأردن', 'Card, customer living outside Jordan'), fee: L('رسوم بطاقات GlobXpay المعتادة · الذهبية بالدولار: 15 دولار', 'Standard GlobXpay card fees · Gold USD: USD 15'), payer: 'customer' },
            { what: L('التوصيل داخل الأردن (للمقيمين في الأردن)', 'Delivery in Jordan (Jordan residents)'), fee: 'delivJo', payer: 'client' },
            { what: L('التوصيل خارج الأردن (للمقيمين خارج الأردن)', 'Delivery abroad (customers living outside Jordan)'), fee: 'delivAbroad', payer: 'customer' }
        ]
    },
    qa: [
        { q: L('كيف أفتح حسابًا؟', 'How do I open an account?'), say: L('ادخل إلى my.accuindex.com واختر [[Client Portal]]، ثم [[Deposit]] ثم [[GlobXpay]]، واختر حسابك، ثم اضغط [[Create Wallet]] واملأ بياناتك. ستصلك رسالة تؤكد أن حسابك جاهز لاستكمال إجراءات إنشاء الحساب، بعدها حمّل تطبيق GlobXpay، واضغط على محرك البحث واختر ACCUINDEX، ثم ادخل عبر [[Reference Number Login]] وأكمل خطوات التسجيل.', 'Go to my.accuindex.com and choose [[Client Portal]], then [[Deposit]] and [[GlobXpay]], select your account, click [[Create Wallet]] and fill in your details. You will get a message that your account is ready for you to complete the setup; then download the GlobXpay app, tap the search bar and select ACCUINDEX, log in with [[Reference Number Login]] and complete onboarding.') },
        { q: L('كيف أحوّل أموالًا إلى حساب التداول؟', 'How do I move money to my trading account?'), say: L('أضف رصيدًا إلى محفظتك في تطبيق GlobXpay، ثم ارجع إلى المحفظة في بوابة العملاء على my.accuindex.com وحوّل المبلغ إلى حساب MT5. أو حوّل من تطبيق GlobXpay مباشرة عبر خيار [[ادفع إلى Accuindex]].', 'Add funds to your wallet in the GlobXpay app, then go back to the wallet in the Client Portal at my.accuindex.com and transfer the funds to your MT5 account. Or transfer straight from the GlobXpay app with the [[Pay to Accuindex]] option.') },
        { q: L('كيف أسحب من حساب التداول؟', 'How do I withdraw from my trading account?'), say: L('يرجى التواصل مع مدير حسابك في Accuindex، فهو من يتولى عمليات السحب.', 'Please contact your Accuindex account manager; they handle withdrawals.') },
        { q: L('هل توجد رسوم على الإيداع أو السحب؟', 'Is there a fee to deposit or withdraw?'), say: L('تدفعها Accuindex: 1.5 دولار (أو 1 دينار) على كل إيداع وكل سحب. لا يوجد عليك أي مبلغ.', 'Accuindex pays it: USD 1.5 (or JOD 1) per deposit and per withdrawal. Nothing is charged to you.') },
        { q: L('كيف أحصل على بطاقة؟', 'How do I get a card?'), say: L('اطلبها من التطبيق، وجميع أنواع البطاقات متاحة.', 'Request it in the app; any card type is available.') },
        { q: L('لماذا خُصمت رسوم البطاقة؟ ظننت أنها مجانية.', 'Why was I charged for the card? I thought it was free.'), say: L('إذا كنت مقيمًا في الأردن فالبطاقة مجانية. تُخصم الرسوم عند الطلب وتُعاد خلال 24 ساعة.', 'If you live in Jordan the card is free. The fee is deducted when you request it and refunded within 24 hours.') },
        { q: L('هل أدفع رسوم التوصيل؟', 'Do I pay for delivery?'), say: L('إذا كنت مقيمًا في الأردن فلا، تدفع Accuindex رسوم التوصيل. خارج الأردن يكون التوصيل من 5 إلى 9 دنانير وتدفعه أنت.', 'Not if you live in Jordan: Accuindex pays the delivery. Outside Jordan, delivery is JOD 5 to 9 and you pay it.') },
        { q: L('أنا مقيم خارج الأردن. كم تكلفة البطاقة؟', 'I live outside Jordan. What does the card cost?'), say: L('تنطبق رسوم بطاقات GlobXpay المعتادة، والبطاقة الذهبية بالدولار بـ 15 دولار. التوصيل خارج الأردن من 5 إلى 9 دنانير.', 'The standard GlobXpay card fees apply; the Gold USD card is USD 15. Delivery abroad is JOD 5 to 9.') },
        'late'
    ],
    glance: {
        currency: L('دينار ودولار', 'JOD & USD'),
        opens: L('العميل عبر [[Create Wallet]] في بوابة العملاء', 'Customer, [[Create Wallet]] in the Client Portal'),
        ifCall: L('أرشده خلال خطوات بوابة العملاء', 'Guide them through the Client Portal steps'),
        deposit: L('بوابة العملاء › المحفظة › حساب MT5، أو من التطبيق: [[ادفع إلى Accuindex]]', 'Client Portal › wallet › MT5 account, or in the app: [[Pay to Accuindex]]'),
        withdrawal: L('عن طريق مدير الحساب في Accuindex', 'Through the Accuindex account manager'),
        fee: L('**1.5 دولار / 1 دينار للإيداع والسحب · تدفعها Accuindex**', '**USD 1.5 / JOD 1 each way · Accuindex pays**'),
        cardIssue: L('يطلبها العميل من التطبيق (أي نوع)', 'Customer requests it in the app (any type)'),
        cardCost: L('في الأردن: مجانية، تدفعها Accuindex (تُعاد خلال 24 ساعة) · خارج الأردن: الرسوم المعتادة، الذهبية 15 دولار · العميل', 'Jordan: free, Accuindex pays (refunded within 24 h) · abroad: standard fees, Gold USD 15 · customer'),
        delivery: L('2 / 3 دنانير · Accuindex (للمقيمين في الأردن) · 5–9 للخارج · العميل', 'JOD 2 / 3 · Accuindex (Jordan residents) · 5–9 abroad · customer')
    }
},

/* ---------------------------- 2 Ajiad Securities -------------------------- */
{
    id: 'ajiad',
    name: L('أجياد للأوراق المالية', 'Ajiad Securities'),
    short: L('أجياد', 'Ajiad'),
    payerName: L('أجياد', 'Ajiad'),
    tagline: L('وسيط محلي في بورصة عمّان. إيداع وسحب فوري لمستثمري أجياد عبر GlobXpay.', 'Local ASE broker. Instant deposits and withdrawals for Ajiad investors, through GlobXpay.'),
    card1: { opens: L('مدير الحساب في أجياد', 'Ajiad Account Manager'), fee: L('0.50 دينار لكل عملية · يدفعها العميل', 'JOD 0.50 each · customer pays') },
    facts: [
        { k: L('الشركة · العملة', 'Client · currency'), v: L('أجياد للأوراق المالية، عمّان · دينار', 'Ajiad Securities, Amman · JOD') },
        { k: L('من يفتح الحساب', 'Account opened by'), v: L('مدراء الحسابات في أجياد', 'Ajiad Account Managers') },
        { k: L('رسوم الإيداع / السحب', 'Deposit / withdrawal fee'), v: L('0.50 دينار لكل عملية، يدفعها العميل', 'JOD 0.50 each, paid by the customer') },
        { k: L('البطاقة', 'Card'), v: L('بطاقة GlobXpay مسبقة الدفع (Mastercard) · 3.50 دينار يدفعها العميل', 'GlobXpay prepaid Mastercard · JOD 3.50, customer pays') }
    ],
    referTo: { who: L('أجياد', 'Ajiad'), items: [
        L('**فتح حساب** أو **طلب بطاقة**: مدير حساب العميل في أجياد أو مكاتب أجياد.', '**Opening an account** or **requesting a card**: the customer\'s Ajiad Account Manager or the Ajiad offices.'),
        L('أي رسوم تفرضها أجياد من طرفها خاصة بها. حوّل هذه الأسئلة إلى أجياد.', 'Any charge Ajiad applies on its side is Ajiad\'s own. Refer those questions to Ajiad.')
    ]},
    opening: {
        title: L('يُفتح الحساب عن طريق أجياد', 'Opened through Ajiad'),
        text: [
            L('يفتح الحساب مدراء الحسابات في أجياد. **العميل لا يبدأ التسجيل بنفسه.**', 'The account is opened by Ajiad Securities Account Managers. **The customer does not start on their own.**'),
            L('يتواصل العميل مع مدير حسابه في أجياد، وهو يفتح له المحفظة.', 'The customer contacts their Ajiad Account Manager, who opens the wallet for them.'),
            L('ترتبط المحفظة برقم حساب التداول الخاص بالعميل لدى أجياد.', 'The wallet is linked to the customer\'s Ajiad trading account number.'),
            L('بعد فتحها يسجّل العميل الدخول إلى التطبيق للإيداع والسحب.', 'Once it is open, the customer logs in to the app to deposit and withdraw.')
        ],
        ifCall: L('حوّله إلى **مدير حسابه في أجياد** أو إلى **مكاتب أجياد**.', 'Refer them to their **Ajiad Account Manager** or the **Ajiad offices**.'),
        eligibility: L('**من يحق له فتح حساب:** من عمر 18 سنة فأكثر مع هوية سارية. الأردني يستخدم الهوية الشخصية (الرقم الوطني)، وغير الأردني يستخدم جواز السفر وبطاقة الإقامة. الحد الأعلى للرصيد 20,000 دينار للشخص في المحفظة.',
                       '**Who can hold an account:** 18 or over with a valid ID. Jordanians use the national ID; non-Jordanians use passport and residency card. Up to JOD 20,000 per person in the wallet.'),
        callout: 'noCarryOver'
    },
    deposit: {
        title: L('الإيداع (المحفظة ← أجياد)', 'Deposit (wallet › Ajiad)'),
        flow: [L('التطبيق', 'App'), L('[[Feed My Ajiad Trading Account]]', '[[Feed My Ajiad Trading Account]]'), L('رقم حساب التداول + المبلغ', 'Trading account no. + amount'), L('تأكيد', 'Confirm'), L('تمت الإضافة', 'Credited')],
        notes: [
            L('يُدخل العميل رقم حساب التداول لدى أجياد والمبلغ.', 'The customer enters their Ajiad trading account number and the amount.'),
            L('**الرسوم: 0.50 دينار يدفعها العميل.**', '**Fee: JOD 0.50, paid by the customer.**'),
            L('تذهب الأموال إلى حساب أموال العملاء لدى أجياد، وليس إلى أي حساب شخصي.', 'Money goes to Ajiad\'s client money account, never to a personal account.')
        ]
    },
    withdrawal: {
        title: L('السحب (أجياد ← المحفظة)', 'Withdrawal (Ajiad › wallet)'),
        flow: [L('التطبيق', 'App'), L('[[Withdrawal Request]]', '[[Withdrawal Request]]'), L('رقم حساب التداول + المبلغ', 'Trading account no. + amount'), L('أجياد تنفّذ الطلب', 'Ajiad processes'), L('في المحفظة', 'In wallet')],
        notes: [
            L('يُطلب من التطبيق: يُدخل العميل رقم حساب التداول والمبلغ المطلوب سحبه.', 'Requested in the app: the customer enters the trading account number and the amount to withdraw.'),
            L('**الرسوم: 0.50 دينار يدفعها العميل.**', '**Fee: JOD 0.50, paid by the customer.**'),
            L('يمكن سحب **النقد المتاح والمسوّى فقط** لدى أجياد (تسوية الأسهم تتم خلال يومي عمل T+2).', 'Only **settled, free cash** at Ajiad can be withdrawn (shares settle T+2).')
        ]
    },
    tradeFees: [
        { what: L('إيداع: [[Feed My Ajiad Trading Account]]', 'Deposit: [[Feed My Ajiad Trading Account]]'), fee: L('0.50 دينار', 'JOD 0.50'), payer: 'customer' },
        { what: L('سحب: [[Withdrawal Request]]', 'Withdrawal: [[Withdrawal Request]]'), fee: L('0.50 دينار', 'JOD 0.50'), payer: 'customer' }
    ],
    card: {
        type: L('بطاقة GlobXpay مسبقة الدفع (Mastercard).', 'GlobXpay prepaid Mastercard.'),
        steps: [
            L('يعبّئ العميل **نموذج طلب بطاقة في مكاتب أجياد للأوراق المالية**.', 'The customer fills in a **card request form at the Ajiad Securities offices**.'),
            L('يرسل فريق أجياد الطلب إلى GlobXpay، ويصدر GlobXpay البطاقة.', 'The Ajiad team sends the request to GlobXpay, and GlobXpay issues the card.'),
            L('**يستلم العميل البطاقة من مكاتب أجياد.** لا يوجد توصيل للمنزل.', 'The customer **picks the card up from the Ajiad offices**. There is no home delivery.'),
            L('يفعّل العميل البطاقة من التطبيق عبر [[Cards › Activate]].', 'The customer activates it in the app under [[Cards › Activate]].')
        ],
        fees: [
            { what: L('تكلفة البطاقة', 'Card cost'), fee: L('3.50 دينار', 'JOD 3.50'), payer: 'customer' },
            { what: L('التوصيل', 'Delivery'), fee: L('لا يوجد، تُستلم من مكاتب أجياد', 'None, collected at Ajiad offices'), payer: 'none' }
        ],
        late: L('إذا لم تكن البطاقة جاهزة للاستلام: تأكد مع فريق أجياد أن النموذج قد أُرسل، ثم صعّد الحالة إلى GlobXpay.', 'Card not ready for pickup: check with the Ajiad team that the form was sent, then escalate to GlobXpay.')
    },
    qa: [
        { q: L('كيف أفتح محفظة؟', 'How do I open a wallet?'), say: L('مدير حسابك في أجياد هو من يفتحها لك. تواصل معه أو قم بزيارة مكاتب أجياد.', 'Your Ajiad Account Manager opens it for you. Please contact them or visit the Ajiad offices.') },
        { q: L('عندي محفظة GlobXpay. هل أستطيع استخدامها؟', 'I already have a GlobXpay wallet. Can I use it?'), say: L('ليس بعد. خاصية الملف الموحّد غير مفعّلة حاليًا، لذلك لا تنتقل محفظتك الحالية.', 'Not yet. One profile across all our partners isn\'t live, so your existing wallet doesn\'t carry over.') },
        { q: L('كيف أحوّل أموالًا إلى حساب التداول؟', 'How do I move money to my trading account?'), say: L('من التطبيق اضغط [[Feed My Ajiad Trading Account]]، وأدخل رقم حساب التداول لدى أجياد والمبلغ، ثم أكّد.', 'In the app, tap [[Feed My Ajiad Trading Account]], enter your Ajiad trading account number and the amount, then confirm.') },
        { q: L('كم الرسوم؟', 'What\'s the fee?'), say: L('0.50 دينار على كل إيداع وكل سحب. التطبيق يعرض الرسوم والمبلغ الإجمالي قبل التأكيد.', 'JOD 0.50 for each deposit and each withdrawal. The app shows the fee and total before you confirm.') },
        { q: L('لماذا لا أستطيع سحب كامل رصيدي؟', 'Why can\'t I withdraw my full balance?'), say: L('يمكن سحب النقد المتاح والمسوّى فقط لدى أجياد، وتسوية الأسهم تحتاج يومي عمل (T+2).', 'Only settled, free cash at Ajiad can be withdrawn. Shares take two working days to settle (T+2).') },
        { q: L('كيف أحصل على بطاقة؟', 'How do I get a card?'), say: L('عبّئ نموذج طلب بطاقة في مكاتب أجياد، وتستلم البطاقة من هناك أيضًا، فلا يوجد توصيل للمنزل. تكلفة البطاقة 3.50 دينار.', 'Fill in a card request form at the Ajiad offices, and collect the card there too. There\'s no home delivery. The card costs JOD 3.50.') },
        { q: L('بطاقتي لم تجهز بعد.', 'My card isn\'t ready yet.'), do: L('تأكد مع فريق أجياد أن النموذج قد أُرسل، ثم صعّد الحالة إلى GlobXpay.', 'Check with the Ajiad team that the form was sent, then escalate to GlobXpay.') }
    ],
    glance: {
        currency: L('دينار', 'JOD'),
        opens: L('مدير الحساب في أجياد', 'Ajiad Account Manager'),
        ifCall: L('مدير الحساب أو مكاتب أجياد', 'Ajiad Account Manager or offices'),
        deposit: L('التطبيق › [[Feed My Ajiad Trading Account]]', 'App › [[Feed My Ajiad Trading Account]]'),
        withdrawal: L('التطبيق › [[Withdrawal Request]]؛ النقد المسوّى فقط (T+2)', 'App › [[Withdrawal Request]]; settled cash only (T+2)'),
        fee: L('**0.50 دينار لكل عملية · يدفعها العميل**', '**JOD 0.50 each · customer pays**'),
        cardIssue: L('نموذج طلب في مكاتب أجياد؛ والاستلام من هناك', 'Request form at Ajiad offices; pick up there'),
        cardCost: L('3.50 دينار · العميل', 'JOD 3.50 · customer'),
        delivery: L('لا يوجد: الاستلام من مكاتب أجياد', 'None: collected at Ajiad offices')
    }
},

/* --------------------------- 3 Arrow Pay (Arrow Trade) -------------------- */
{
    id: 'arrowpay',
    name: L('Arrow Pay (Arrow Trade)', 'Arrow Pay (Arrow Trade)'),
    short: L('Arrow Pay', 'Arrow Pay'),
    payerName: L('Arrow Trade', 'Arrow Trade'),
    tagline: L('تطبيق Arrow Pay من GlobXpay لمتداولي Arrow Trade: إيداع وسحب فوري وبطاقة Arrow Pay الذهبية بالدولار.', 'Arrow Pay, A GlobXpay App, for Arrow Trade traders: instant deposits, withdrawals and the Arrow Pay Gold USD card.'),
    card1: { opens: L('العميل ([[Create Account]]) أو Arrow Trade برفع جماعي', 'Customer ([[Create Account]]) or Arrow Trade in bulk'), fee: L('1.5 دولار · تدفعها Arrow Trade', 'USD 1.5 · Arrow Trade pays') },
    facts: [
        { k: L('الشركة · العملة', 'Client · currency'), v: L('Arrow Trade (موريشيوس) · دولار', 'Arrow Trade (Mauritius) · USD') },
        { k: L('التطبيق', 'App'), v: L('Arrow Pay, A GlobXpay App', 'Arrow Pay, A GlobXpay App') },
        { k: L('رسوم الإيداع / السحب', 'Deposit / withdrawal fee'), v: L('1.5 دولار تدفعها Arrow Trade', 'USD 1.5, paid by Arrow Trade') },
        { k: L('البطاقة', 'Card'), v: L('بطاقة Mastercard ذهبية بالدولار على حساب Arrow Trade', 'Gold USD Mastercard, paid by Arrow Trade') }
    ],
    referTo: { who: L('مدير الحساب في Arrow Trade', 'the Arrow Trade Account Manager'), items: [
        L('**طلبات البطاقات.** العميل لا يطلب البطاقة من GlobXpay مباشرة.', '**Card requests.** Customers do not request cards from GlobXpay directly.'),
        L('أي رسوم تفرضها Arrow Trade من طرفها خاصة بها.', 'Any charge Arrow Trade applies on its side is Arrow Trade\'s own.'),
        L('تطبيق Arrow Pay متاح لعملاء التداول في Arrow Trade فقط.', 'Only Arrow Trade trading clients can hold Arrow Pay.')
    ]},
    opening: {
        title: L('طريقتان لفتح الحساب', 'Two ways to open the account'),
        text: [
            L('**العميل بنفسه:** من تطبيق Arrow Pay يضغط [[Create Account]] ويتبع الخطوات.', '**By the customer:** in the Arrow Pay app, tap [[Create Account]] and follow the steps.'),
            L('**رفع جماعي من Arrow Trade:** ينشئ مدراء الحسابات في Arrow Trade الحساب، ثم يفتح العميل التطبيق ويستخدم [[First Time Login]] لإعداد الدخول.', '**In bulk by Arrow Trade:** Arrow Trade Account Managers create the account. The customer then opens the app and uses [[First Time Login]] to set up access.')
        ],
        signupTitle: 'signup2min',
        callout: L('تطبيق Arrow Pay منفصل عن تطبيق GlobXpay، لذلك يسجّل عملاء GlobXpay الحاليون من جديد.', 'Arrow Pay is separate from the GlobXpay app, so existing GlobXpay customers register again.')
    },
    deposit: {
        title: L('الإيداع (المحفظة ← Arrow Trade)', 'Deposit (wallet › Arrow Trade)'),
        flow: [L('تطبيق Arrow Pay', 'Arrow Pay app'), L('[[Feed My Arrow Trade Account]]', '[[Feed My Arrow Trade Account]]'), L('رقم حساب التداول + المبلغ', 'Trading account no. + amount'), L('تأكيد', 'Confirm'), L('تمت الإضافة', 'Credited')],
        notes: [
            L('يُدخل العميل رقم حساب التداول لدى Arrow Trade والمبلغ.', 'The customer enters their Arrow Trade trading account number and the amount.'),
            L('**الرسوم: 1.5 دولار تدفعها Arrow Trade.** لا شيء على العميل.', '**Fee: USD 1.5, paid by Arrow Trade.** Nothing is charged to the customer.')
        ]
    },
    withdrawal: {
        title: L('السحب (Arrow Trade ← المحفظة)', 'Withdrawal (Arrow Trade › wallet)'),
        flow: [L('تطبيق Arrow Pay', 'Arrow Pay app'), L('[[Withdrawal Request]]', '[[Withdrawal Request]]'), L('رقم حساب التداول + المبلغ', 'Trading account no. + amount'), L('تأكيد', 'Confirm'), L('في المحفظة', 'In wallet')],
        notes: [
            L('يُطلب من التطبيق: يُدخل العميل رقم حساب التداول والمبلغ ثم يؤكد.', 'Requested in the app: the customer enters the trading account number and the amount, then confirms.'),
            L('**الرسوم: 1.5 دولار تدفعها Arrow Trade.** لا شيء على العميل.', '**Fee: USD 1.5, paid by Arrow Trade.** Nothing is charged to the customer.')
        ]
    },
    tradeFees: [
        { what: L('إيداع: [[Feed My Arrow Trade Account]]', 'Deposit: [[Feed My Arrow Trade Account]]'), fee: L('1.5 دولار', 'USD 1.5'), payer: 'client' },
        { what: L('سحب: [[Withdrawal Request]]', 'Withdrawal: [[Withdrawal Request]]'), fee: L('1.5 دولار', 'USD 1.5'), payer: 'client' }
    ],
    card: {
        type: L('بطاقة Arrow Pay الذهبية بالدولار (Mastercard).', 'Arrow Pay Gold USD Mastercard.'),
        steps: [
            L('**بطاقة جديدة:** يطلبها العميل من مدير حسابه في Arrow Trade، فترسل Arrow Trade الطلب إلى GlobXpay الذي يصدر البطاقة ويوصلها عبر أرامكس.', '**New card:** the customer asks their Arrow Trade Account Manager. Arrow Trade sends the request to GlobXpay, which issues the card and delivers it by Aramex.'),
            L('**بطاقة من مخزون Arrow Trade:** لدى Arrow Trade بطاقات غير مرتبطة بعميل. يستلم العميل واحدة ويفعّلها من التطبيق عبر [[Link Card]] (آخر 4 أرقام من البطاقة والرمز الموجود على الظرف). لا يمكن إضافة أموال على البطاقة قبل ربطها.', '**Card from Arrow Trade\'s stock:** Arrow Trade holds non-KYC cards. The customer receives one and activates it in the app with [[Link Card]] (last 4 digits of the card and the envelope code). A stock card cannot hold money until it is linked.'),
            L('العميل لا يطلب البطاقة من GlobXpay مباشرة؛ حوّله إلى مدير حسابه. تدفع Arrow Trade ثمن البطاقة والتوصيل، لذلك لا يدفع العميل شيئًا.', 'Customers do not request cards from GlobXpay directly; refer them to their Account Manager. Arrow Trade pays for the card and delivery, so the customer pays nothing.')
        ],
        fees: [
            { what: L('البطاقة الذهبية بالدولار', 'Gold USD card'), fee: L('15 دولار', 'USD 15'), payer: 'client' },
            { what: L('التوصيل عبر أرامكس داخل الأردن', 'Delivery by Aramex in Jordan'), fee: 'delivJo', payer: 'client' },
            { what: L('التوصيل عبر أرامكس خارج الأردن', 'Delivery by Aramex abroad'), fee: 'delivAbroad', payer: 'client' }
        ]
    },
    qa: [
        { q: L('كيف أفتح حسابًا؟', 'How do I open an account?'), say: L('من تطبيق Arrow Pay اضغط [[Create Account]]، والتسجيل يستغرق حوالي دقيقتين. وإذا أنشأ مدير حسابك الحساب لك، استخدم [[First Time Login]].', 'In the Arrow Pay app, tap [[Create Account]]. It takes about 2 minutes. If your Account Manager already created it for you, use [[First Time Login]].') },
        { q: L('لست عميلًا لدى Arrow Trade. هل أستطيع فتح Arrow Pay؟', 'I\'m not an Arrow Trade client. Can I open Arrow Pay?'), say: L('تطبيق Arrow Pay مخصص لعملاء التداول في Arrow Trade فقط.', 'Arrow Pay is only for Arrow Trade trading clients.') },
        { q: L('هل أستطيع استخدام حسابي في GlobXpay؟', 'Can I use my GlobXpay account?'), say: L('لا. Arrow Pay تطبيق منفصل، لذلك تحتاج إلى التسجيل من جديد.', 'No. Arrow Pay is a separate app, so you need to register again.') },
        { q: L('هل توجد رسوم على الإيداع أو السحب؟', 'Is there a fee to deposit or withdraw?'), say: L('الرسوم 1.5 دولار على كل إيداع أو سحب، وتدفعها Arrow Trade. لا يوجد عليك أي مبلغ.', 'It\'s USD 1.5 per deposit or withdrawal, and Arrow Trade pays it. Nothing is charged to you.') },
        { q: L('كيف أحصل على بطاقة؟', 'How do I get a card?'), say: L('اطلبها من مدير حسابك في Arrow Trade، فيرسل الطلب إلينا وتصلك البطاقة عبر أرامكس.', 'Please ask your Arrow Trade Account Manager. They send the request to us and the card is delivered to you by Aramex.') },
        { q: L('استلمت بطاقة من Arrow Trade. كيف أفعّلها؟', 'Arrow Trade gave me a card. How do I activate it?'), say: L('استخدم [[Link Card]] في التطبيق، وأدخل آخر 4 أرقام من البطاقة والرمز الموجود على الظرف. لا يمكن إضافة أموال على البطاقة قبل ربطها.', 'Use [[Link Card]] in the app with the last 4 digits of the card and the code on the envelope. The card can\'t hold money until it\'s linked.') },
        { q: L('هل أدفع ثمن البطاقة أو التوصيل؟', 'Do I pay for the card or the delivery?'), say: L('لا. تدفع Arrow Trade ثمن البطاقة الذهبية والتوصيل.', 'No. Arrow Trade pays for the Gold USD card and the delivery.') },
        'late'
    ],
    glance: {
        currency: L('دولار', 'USD'),
        opens: L('العميل ([[Create Account]]) أو Arrow Trade برفع جماعي', 'Customer ([[Create Account]]) or Arrow Trade in bulk'),
        ifCall: L('اشرح Create Account، أو مدير الحساب', 'Explain Create Account, or Account Manager'),
        deposit: L('التطبيق › [[Feed My Arrow Trade Account]]', 'App › [[Feed My Arrow Trade Account]]'),
        withdrawal: L('التطبيق › [[Withdrawal Request]]', 'App › [[Withdrawal Request]]'),
        fee: L('**1.5 دولار · تدفعها Arrow Trade**', '**USD 1.5 · Arrow Trade pays**'),
        cardIssue: L('عبر مدير الحساب، أو بطاقة من المخزون + [[Link Card]]', 'Via Account Manager, or stock card + [[Link Card]]'),
        cardCost: L('15 دولار · Arrow Trade', 'USD 15 · Arrow Trade'),
        delivery: L('أرامكس 2 / 3 / 5–9 دنانير · Arrow Trade', 'Aramex JOD 2 / 3 / 5–9 · Arrow Trade')
    }
},

/* ------------------------------ 4 ATFX · AT Securities -------------------- */
{
    id: 'atfx',
    name: L('ATFX · AT Securities', 'ATFX · AT Securities'),
    short: L('ATFX', 'ATFX'),
    aliases: ['AT Securities', 'ATT'],
    tagline: L('تطبيق GlobXpay بعلامة ATFX. وتتبع AT Securities نفس الإعدادات تمامًا.', 'ATFX-branded GlobXpay app. AT Securities follows exactly the same setup.'),
    card1: { opens: L('ATFX، ثم [[First Time Login]]', 'ATFX, then [[First Time Login]]'), fee: L('1.5 دولار / 1 دينار · تدفعها ATFX', 'USD 1.5 / JOD 1 · ATFX pays') },
    facts: [
        { k: L('من يفتح الحساب', 'Account opened by'), v: L('ATFX، ثم [[First Time Login]]', 'ATFX, then [[First Time Login]]') },
        { k: L('العملة', 'Currency'), v: L('دينار ودولار', 'JOD & USD') },
        { k: L('رسوم الإيداع / السحب', 'Deposit / withdrawal fee'), v: L('1.5 دولار / 1 دينار، تدفعها ATFX', 'USD 1.5 / JOD 1, paid by ATFX') },
        { k: L('البطاقة', 'Card'), v: L('Mastercard مسبقة الدفع، تلقائيًا · 10 دنانير تدفعها ATFX', 'Prepaid Mastercard, automatic · JOD 10 paid by ATFX') }
    ],
    referTo: { who: L('مدير الحساب في ATFX', 'the ATFX Account Manager'), items: [
        L('**فتح حساب.** تنشئ ATFX الحسابات لعملائها.', '**Opening an account.** ATFX creates accounts for its customers.'),
        L('**عمليات السحب.** تتم من تطبيق ATFX بإرشاد مدير الحساب في ATFX.', '**Withdrawals.** They are done in the ATFX app, guided by the ATFX Account Manager.')
    ], note: L('**عملاء AT Securities:** نفس إعدادات ATFX. استخدم هذا القسم وحوّلهم إلى مدير حسابهم في AT Securities.', '**AT Securities customers:** same setup as ATFX. Use this section and refer them to their AT Securities Account Manager.') },
    opening: {
        title: L('يُفتح الحساب عن طريق ATFX', 'Opened by ATFX'),
        text: [
            L('تنشئ ATFX الحساب للعميل. العميل لا يسجّل بنفسه.', 'ATFX creates the account for the customer. The customer does not register on their own.'),
            L('بعدها يفتح العميل التطبيق ويستخدم [[First Time Login]] لإعداد الدخول.', 'The customer then opens the app and uses [[First Time Login]] to set up access.')
        ],
        ifCall: L('حوّله إلى مدير حسابه في ATFX.', 'Refer them to their ATFX Account Manager.'),
        callout: L('تعمل AT Securities مثل ATFX تمامًا. كل ما في هذه الصفحة ينطبق على عملاء AT Securities أيضًا.', 'AT Securities is the same as ATFX. Everything on this page applies to AT Securities customers too.')
    },
    deposit: {
        title: L('الإيداع (المحفظة ← ATFX)', 'Deposit (wallet › ATFX)'),
        flow: [L('التطبيق', 'App'), L('[[Feed My Trade Account]]', '[[Feed My Trade Account]]'), L('رقم حساب التداول + المبلغ', 'Trading account no. + amount'), L('تأكيد', 'Confirm'), L('تمت الإضافة', 'Credited')],
        notes: [
            L('يُدخل العميل رقم حساب التداول والمبلغ ثم يؤكد.', 'The customer enters the trading account number and the amount, then confirms.'),
            L('**الرسوم: 1.5 دولار / 1 دينار تدفعها ATFX.** لا شيء على العميل.', '**Fee: USD 1.5 / JOD 1, paid by ATFX.** Nothing is charged to the customer.')
        ]
    },
    withdrawal: {
        title: L('السحب (ATFX ← المحفظة)', 'Withdrawal (ATFX › wallet)'),
        flow: [L('تطبيق ATFX', 'ATFX app'), L('سحب', 'Withdrawal'), L('بإرشاد مدير الحساب في ATFX', 'Guided by the ATFX Account Manager')],
        notes: [
            L('عمليات السحب تتم من تطبيق ATFX، ويرشد مدير الحساب في ATFX العميل خلال العملية.', 'Withdrawals are made in the ATFX app, with the customer\'s ATFX Account Manager guiding the process.'),
            L('**الرسوم: 1.5 دولار / 1 دينار تدفعها ATFX.** لا شيء على العميل.', '**Fee: USD 1.5 / JOD 1, paid by ATFX.** Nothing is charged to the customer.')
        ]
    },
    tradeFees: [
        { what: L('إيداع: [[Feed My Trade Account]]', 'Deposit: [[Feed My Trade Account]]'), fee: L('1.5 دولار / 1 دينار', 'USD 1.5 / JOD 1'), payer: 'client' },
        { what: L('سحب: من تطبيق ATFX', 'Withdrawal: in the ATFX app'), fee: L('1.5 دولار / 1 دينار', 'USD 1.5 / JOD 1'), payer: 'client' }
    ],
    card: {
        type: L('بطاقة Mastercard مسبقة الدفع.', 'Prepaid Mastercard.'),
        steps: [
            L('تصدر تلقائيًا بمجرد إنشاء الحساب، بدون الحاجة لطلب.', 'Issued by default once the account is created. No request is needed.'),
            L('يصدر GlobXpay البطاقة ويوصلها. تدفع ATFX ثمن البطاقة والتوصيل.', 'GlobXpay issues and delivers the card. ATFX pays the card and the delivery.'),
            L('عند وصولها يضغط العميل [[Cards › Activate]].', 'On arrival, the customer taps [[Cards › Activate]].')
        ],
        fees: [
            { what: L('بطاقة Mastercard مسبقة الدفع', 'Prepaid Mastercard'), fee: L('10 دنانير', 'JOD 10'), payer: 'client' },
            { what: L('التوصيل داخل الأردن', 'Delivery in Jordan'), fee: 'delivJo', payer: 'client' },
            { what: L('التوصيل خارج الأردن', 'Delivery abroad'), fee: 'delivAbroad', payer: 'client' }
        ]
    },
    qa: [
        { q: L('كيف أفتح حسابًا؟', 'How do I open an account?'), say: L('تنشئه لك ATFX. يرجى التواصل مع مدير حسابك في ATFX.', 'ATFX creates it for you. Please contact your ATFX Account Manager.') },
        { q: L('حسابي جاهز. كيف أسجّل الدخول؟', 'My account is ready. How do I log in?'), say: L('افتح التطبيق واستخدم [[First Time Login]] لإعداد الدخول.', 'Open the app and use [[First Time Login]] to set up your access.') },
        { q: L('كيف أحوّل أموالًا إلى حساب التداول؟', 'How do I move money to my trading account?'), say: L('من التطبيق اضغط [[Feed My Trade Account]]، وأدخل رقم حساب التداول والمبلغ، ثم أكّد.', 'In the app, tap [[Feed My Trade Account]], enter your trading account number and the amount, then confirm.') },
        { q: L('كيف أسحب؟', 'How do I withdraw?'), say: L('عمليات السحب تتم من تطبيق ATFX، ومدير حسابك في ATFX سيرشدك خلالها.', 'Withdrawals are made in the ATFX app. Your ATFX Account Manager will guide you through it.') },
        { q: L('هل توجد رسوم على الإيداع أو السحب؟', 'Is there a fee to deposit or withdraw?'), say: L('الرسوم 1.5 دولار (أو 1 دينار) وتدفعها ATFX. لا يوجد عليك أي مبلغ.', 'It\'s USD 1.5 (or JOD 1), and ATFX pays it. Nothing is charged to you.') },
        { q: L('هل أحتاج لطلب بطاقة؟ وهل أدفع ثمنها؟', 'Do I need to request a card? Do I pay for it?'), say: L('لا لكليهما. تصدر البطاقة تلقائيًا مع حسابك، وتدفع ATFX ثمن البطاقة والتوصيل.', 'No to both. The card is issued automatically with your account, and ATFX pays for the card and the delivery.') },
        { q: L('أنا عميل لدى AT Securities.', 'I\'m with AT Securities.'), do: L('نفس إعدادات ATFX: أجب من هذا القسم، وحوّل أسئلة الحساب إلى مدير حسابه في AT Securities.', 'Same setup as ATFX: answer from this section, and refer account questions to their AT Securities Account Manager.') },
        'late'
    ],
    glance: {
        currency: L('دينار ودولار', 'JOD & USD'),
        opens: L('ATFX، ثم [[First Time Login]]', 'ATFX, then [[First Time Login]]'),
        ifCall: L('مدير الحساب في ATFX', 'ATFX Account Manager'),
        deposit: L('التطبيق › [[Feed My Trade Account]]', 'App › [[Feed My Trade Account]]'),
        withdrawal: L('تطبيق ATFX بإرشاد مدير الحساب', 'ATFX app, guided by the Account Manager'),
        fee: L('**1.5 دولار / 1 دينار · تدفعها ATFX**', '**USD 1.5 / JOD 1 · ATFX pays**'),
        cardIssue: L('تلقائيًا مع الحساب', 'Automatic with the account'),
        cardCost: L('10 دنانير · ATFX', 'JOD 10 · ATFX'),
        delivery: L('2 / 3 / 5–9 دنانير للخارج · ATFX', 'JOD 2 / 3 / 5–9 abroad · ATFX')
    }
},

/* --------------------------------- 5 CFI Pay ------------------------------ */
{
    id: 'cfi',
    name: L('CFI Pay (CFI الأردن)', 'CFI Pay (CFI Jordan)'),
    short: L('CFI Pay', 'CFI Pay'),
    payerName: L('CFI', 'CFI'),
    aliases: ['Gate2Pay', 'CFI Financial Group'],
    tagline: L('تطبيق بعلامة CFI لعملاء مجموعة CFI المالية، يعمل على منصة GlobXpay.', 'White-label trading app for CFI Financial Group clients, powered by GlobXpay.'),
    card1: { opens: L('العميل من بوابة أو تطبيق CFI', 'Customer, from the CFI portal or app'), fee: L('0.5 دولار / 0.25 دينار · تدفعها CFI', 'USD 0.5 / JOD 0.25 · CFI pays') },
    facts: [
        { k: L('من يفتح الحساب', 'Account opened by'), v: L('العميل نفسه من بوابة أو تطبيق CFI', 'The customer, from the CFI portal or app') },
        { k: L('العملة', 'Currency'), v: L('دينار ودولار', 'JOD & USD') },
        { k: L('رسوم الإيداع / السحب', 'Deposit / withdrawal fee'), v: L('0.5 دولار / 0.25 دينار، تدفعها CFI', 'USD 0.5 / JOD 0.25, paid by CFI') },
        { k: L('البطاقة', 'Card'), v: L('البطاقة القياسية بالدينار · 3.5 دينار تدفعها CFI', 'Standard JOD card · JOD 3.5 paid by CFI') }
    ],
    whoAnswers: { title: L('من يتولى ماذا', 'Who answers what'), items: [
        L('**الخط الأول:** دعم CFI · help.jo@cfi.trade · +962 6 5548844. الأسئلة العامة والمساعدة في التسجيل وطريقة الاستخدام.', '**First line:** CFI Support · help.jo@cfi.trade · +962 6 5548844. General questions, registration help, how-to.'),
        L('**الخط الثاني:** GlobXpay، وتتواصل معنا CFI عبر قناة CFI Pay على Teams. استثناءات التحقق من الهوية (KYC)، والعمليات الفاشلة أو المتأخرة، وأعطال البطاقات، والتسويات.', '**Second line:** GlobXpay, reached by CFI through the CFI Pay Teams channel. KYC exceptions, failed or delayed transactions, card faults and reconciliation.'),
        L('عميل يريد فتح حساب: حوّله إلى بوابة أو تطبيق التداول لدى CFI.', 'A customer who wants to open an account: refer them to the CFI trading portal or app.'),
        L('إذا اتصل بنا عميل CFI Pay مباشرة، نساعده ونسجّل الحالة بالتفاصيل المذكورة في القسم 5.', 'If a CFI Pay customer calls us directly, help them and log the case with the details in section 5.')
    ]},
    opening: {
        title: L('يُفتح من بوابة أو تطبيق CFI', 'Opened from the CFI portal or app'),
        text: [
            L('من بوابة أو تطبيق التداول لدى CFI يختار العميل الإيداع عبر GlobXpay، ثم يسجّل.', 'In the CFI trading portal or app, the customer chooses deposit through GlobXpay, then registers.'),
            L('**تطبيق CFI:** يسجّل الدخول إلى CFI، يضغط [[Deposit Funds]] ويختار [[GlobXpay]]. إذا لم تكن لديه محفظة ينتقل مباشرة إلى التسجيل.', '**CFI app:** sign in to CFI, tap [[Deposit Funds]], choose [[GlobXpay]]. A customer with no wallet goes straight into sign-up.'),
            L('**موقع CFI (بوابة العملاء):** [[Funds › Deposit › GlobXpay › Request GlobXpay Wallet]]. تصل العميل رسالة SMS ويكمل التسجيل في تطبيق CFI Pay.', '**CFI website (client portal):** [[Funds › Deposit › GlobXpay › Request GlobXpay Wallet]]. The customer gets an SMS and finishes in the CFI Pay app.')
        ],
        signupTitle: 'signup2min',
        signup: CFI_SIGNUP,
        eligibility: L('**من يحق له فتح حساب:** من عمر 18 سنة فأكثر مع هوية سارية. الأردني: الهوية الشخصية. غير الأردني: جواز السفر وبطاقة الإقامة. الحد الأعلى للرصيد 20,000 دينار للشخص.', '**Who can hold an account:** 18 or over with a valid ID. Jordanians: national ID. Non-Jordanians: passport and residency card. Up to JOD 20,000 per person.'),
        callout: L('حساب CFI Pay منفصل عن تطبيق GlobXpay. عملاء GlobXpay الحاليون يجب أن يسجّلوا من جديد في CFI Pay، فخاصية الملف الموحّد لجميع الشركاء غير مفعّلة بعد.', 'CFI Pay is a separate account from the GlobXpay app. Existing GlobXpay customers must register again in CFI Pay. One profile across all clients is not live yet.')
    },
    deposit: {
        title: L('الإيداع في حساب التداول (المحفظة ← CFI)', 'Deposit to the trading account (wallet › CFI)'),
        flow: [L('تطبيق أو بوابة CFI', 'CFI app or portal'), L('إيداع', 'Deposit'), L('GlobXpay', 'GlobXpay'), L('المبلغ', 'Amount'), L('يُخصم من CFI Pay', 'Deducted from CFI Pay')],
        notes: [
            L('يحدد العميل المبلغ ويُخصم تلقائيًا من محفظة CFI Pay.', 'The customer selects the amount and it is deducted automatically from their CFI Pay wallet.'),
            L('المبالغ الكبيرة قد تحتاج مراجعة سريعة من CFI أولًا.', 'Larger deposits may need a quick review by CFI first.'),
            L('**الرسوم: 0.5 دولار / 0.25 دينار تدفعها CFI.** لا شيء على العميل.', '**Fee: USD 0.5 / JOD 0.25, paid by CFI.** Nothing is charged to the customer.')
        ]
    },
    withdrawal: {
        title: L('السحب من حساب التداول (CFI ← المحفظة)', 'Withdraw from the trading account (CFI › wallet)'),
        flow: [L('تطبيق أو بوابة CFI', 'CFI app or portal'), L('سحب', 'Withdraw'), L('GlobXpay', 'GlobXpay'), L('يُحوَّل إلى CFI Pay', 'Transferred to CFI Pay')],
        notes: [
            L('يُحوَّل المبلغ إلى محفظة CFI Pay الخاصة بالعميل.', 'The amount is transferred to the customer\'s CFI Pay wallet.'),
            L('قد تظهر عملية السحب "قيد الانتظار" أثناء مراجعة CFI لها.', 'A withdrawal can show "Pending" while CFI reviews it.'),
            L('**الرسوم: 0.5 دولار / 0.25 دينار تدفعها CFI.** لا شيء على العميل.', '**Fee: USD 0.5 / JOD 0.25, paid by CFI.** Nothing is charged to the customer.')
        ]
    },
    moneyCallout: L('الأموال في المحفظة تأتي دائمًا من حسابات باسم العميل نفسه وتذهب إليها.', 'Money in the wallet always comes from and goes to accounts in the customer\'s own name.'),
    tradeFees: [
        { what: L('إيداع في حساب التداول لدى CFI', 'Deposit to the CFI trading account'), fee: L('0.5 دولار / 0.25 دينار', 'USD 0.5 / JOD 0.25'), payer: 'client' },
        { what: L('سحب إلى CFI Pay', 'Withdrawal to CFI Pay'), fee: L('0.5 دولار / 0.25 دينار', 'USD 0.5 / JOD 0.25'), payer: 'client' }
    ],
    walletOverride: {
        add: { bank: { fee: L('ثابتة: 2 دينار / 2.8 دولار', 'Fixed JOD 2 / USD 2.8'), tbc: false } },
        out: { iban: { fee: L('ثابتة: 2 دينار / 2.8 دولار', 'Fixed JOD 2 / USD 2.8'), tbc: false } }
    },
    otherFees: [
        { what: L('تحويل داخلي (بين حسابات العميل EZ وXpand وBoost والبطاقات)', 'Internal transfer (own EZ, Xpand, Boost, cards)'), fee: L('مجاني', 'Free'), payer: 'none' },
        { what: L('تحويل إلى صاحب محفظة آخر', 'Transfer to another wallet holder'), fee: L('0.7 دولار', 'USD 0.7'), tbc: true, payer: 'customer' },
        { what: L('شراء أونلاين بأقل من 28 دولار', 'Online purchase under USD 28'), fee: L('0.30 دولار', 'USD 0.30'), tbc: true, payer: 'customer' },
        { what: L('مشتريات بالبطاقة داخل الأردن، في المتجر أو أونلاين', 'Card purchases in Jordan, shop or online'), fee: L('مجاني', 'Free'), payer: 'none' },
        { what: L('حساب خامل (12 شهرًا بدون حركة)', 'Dormant account (12 months with no activity)'), fee: L('3 دولار شهريًا', 'USD 3 / month'), tbc: true, payer: 'customer' }
    ],
    card: {
        type: L('أنواع البطاقات: جميع الأنواع متاحة، وتركّز CFI على البطاقة القياسية بالدينار.', 'Card types: all types are available; CFI is focusing on the standard JOD card.'),
        steps: [
            L('تُطلب البطاقة عن طريق مدير حساب العميل {tbc}.', 'The card is requested through the customer\'s account manager {tbc}.'),
            L('يصدر GlobXpay البطاقة ويوصلها. تدفع CFI ثمن البطاقة والتوصيل.', 'GlobXpay issues the card and delivers it. CFI pays the card and the delivery.'),
            L('عند وصولها يفتح العميل CFI Pay ويضغط [[Cards › Activate]].', 'When it arrives, the customer opens CFI Pay and taps [[Cards › Activate]].')
        ],
        fees: [
            { what: L('البطاقة القياسية بالدينار', 'Standard JOD card'), fee: L('3.5 دينار', 'JOD 3.5'), payer: 'client' },
            { what: L('أنواع البطاقات الأخرى', 'Other card types'), fee: 'stdCardFees', payer: 'client' },
            { what: L('التوصيل داخل الأردن', 'Delivery in Jordan'), fee: 'delivJo', payer: 'client' },
            { what: L('التوصيل خارج الأردن', 'Delivery abroad'), fee: 'delivAbroad', payer: 'client' }
        ],
        say: L('إذا سأل العميل عن رسوم البطاقة: "تدفع CFI ثمن بطاقة CFI Pay وتوصيلها، فلا يوجد عليك أي مبلغ."', 'If a customer asks about the card fee: "CFI pays for your CFI Pay card and its delivery, so there is nothing for you to pay."'),
        late: L('إذا لم تصل البطاقة بعد 4 أيام عمل: تحقّق من عنوان التوصيل وصعّد الحالة إلى GlobXpay كمشكلة بطاقة.', 'Card not arrived after 4 working days: check the delivery address and escalate to GlobXpay as a card issue.'),
        extra: L('**حاملو بطاقات Gate2Pay.** ينتقل حاملو بطاقات Gate2Pay الحاليون إلى بطاقة CFI Pay. تتواصل CFI معهم على دفعات (البطاقات المنتهية أو القريبة من الانتهاء أولًا). يسجّل العميل في CFI Pay، ثم يستلم البطاقة الجديدة ويفعّلها، وبعدها فقط يسلّم بطاقة Gate2Pay القديمة، حتى لا يبقى بدون بطاقة. مكان الاستلام لهؤلاء العملاء ما زال قيد الاتفاق مع CFI.',
                  '**Gate2Pay cardholders.** Existing Gate2Pay cardholders are moving to the CFI Pay card. CFI contacts them in waves (expired or expiring cards first). The customer registers in CFI Pay, then collects and activates the new card, and only then hands over the old Gate2Pay card, so they are never left without a card. The collection location is still being agreed with CFI.')
    },
    qa: [
        { q: L('كيف أسجّل؟', 'How do I sign up?'), say: L('من بوابة أو تطبيق التداول لدى CFI: اختر الإيداع عبر GlobXpay ثم سجّل. في تطبيق CFI: [[Deposit Funds › GlobXpay]].', 'From the CFI trading portal or app: choose deposit through GlobXpay, then register. In the CFI app that\'s [[Deposit Funds › GlobXpay]].') },
        { q: L('هل أستطيع استخدام حسابي في GlobXpay؟', 'Can I use my GlobXpay account?'), say: L('لا، يحتاج CFI Pay إلى تسجيل خاص به.', 'No, CFI Pay needs its own registration.') },
        { q: L('هل توجد رسوم على الإيداع في CFI أو السحب منها؟', 'Is there a fee to deposit to or withdraw from CFI?'), say: L('الرسوم 0.5 دولار (أو 0.25 دينار) وتدفعها CFI. لا يوجد عليك أي مبلغ.', 'It\'s USD 0.5 (or JOD 0.25), and CFI pays it. Nothing is charged to you.') },
        { q: L('كم رسوم الحوالة البنكية؟', 'What does a bank transfer cost?'), say: L('رسوم ثابتة 2 دينار (أو 2.8 دولار)، سواء لإضافة الأموال بحوالة بنكية أو إيداع نقدي في البنك، أو لتحويل الأموال إلى حسابك البنكي.', 'A fixed JOD 2 (or USD 2.8), both to add money by bank transfer or cash deposit at a bank and to send money to your own bank account.') },
        { q: L('عملية السحب قيد الانتظار.', 'My withdrawal is pending.'), say: L('العملية بانتظار CFI، ويمكنك متابعة حالتها من سجل الحركات.', 'It\'s waiting for CFI. You can check the status in your transaction history.') },
        { q: L('مسح الهوية يفشل باستمرار.', 'My ID scan keeps failing.'), say: L('استخدم إضاءة جيدة بدون انعكاس، واجعل الوثيقة كاملة داخل الإطار. يجب أن تكون الهوية سارية وأن يكون عمرك 18 سنة فأكثر.', 'Use good light with no glare and keep the whole document in the frame. The ID must be valid and you must be 18 or over.') },
        { q: L('تظهر رسالة: تم الوصول للحد الأعلى من الأجهزة.', 'It says max devices reached.'), do: L('يقوم الدعم بإزالة الهاتف القديم من الحساب.', 'Support removes the old phone from the account.') },
        { q: L('تم رفض الحوالة البنكية.', 'My bank transfer was rejected.'), say: L('يجب أن يكون رقم IBAN باسمك أنت.', 'The IBAN must be in your own name.') },
        { q: L('هل أدفع ثمن البطاقة؟', 'Do I pay for the card?'), say: L('لا. تدفع CFI ثمن البطاقة والتوصيل.', 'No. CFI pays for the card and the delivery.') },
        { q: L('أريد إغلاق حسابي.', 'I want to close my account.'), say: L('يمكنك طلب حذف الحساب من داخل التطبيق.', 'You can request deletion inside the app.') }
    ],
    qaNotes: [
        L('**سجّل دائمًا:** رقم العميل لدى CFI، رقم الهاتف المسجّل، رقم مرجع العملية، التاريخ والوقت، المبلغ، طريقة الدفع، ورسالة الخطأ الظاهرة.', '**Always record:** CFI client ID, registered mobile number, transaction reference, date and time, amount, method and the error shown.'),
        L('صعّد المشاكل المتكررة، أو التي تؤثر على عدة عملاء، أو الشكاوى، أو المسائل الرقابية، إلى مسؤول التواصل لدى CFI وإدارة الحسابات في GlobXpay (تطوير الأعمال).', 'Escalate repeated issues, several customers affected, complaints or regulatory matters to the CFI focal point and GlobXpay account management (Business Development).'),
        L('اعتراضات البطاقة تُقدَّم خلال 120 يومًا من تاريخ العملية.', 'Card disputes must be raised within 120 days of the transaction.')
    ],
    glance: {
        currency: L('دينار ودولار', 'JOD & USD'),
        opens: L('العميل من بوابة أو تطبيق CFI', 'Customer, from the CFI portal or app'),
        ifCall: L('بوابة أو تطبيق CFI', 'CFI trading portal or app'),
        deposit: L('تطبيق أو بوابة CFI › إيداع › GlobXpay؛ يُخصم من CFI Pay', 'CFI app or portal › Deposit › GlobXpay; taken from CFI Pay'),
        withdrawal: L('تطبيق أو بوابة CFI › سحب › GlobXpay؛ إلى CFI Pay', 'CFI app or portal › Withdraw › GlobXpay; to CFI Pay'),
        fee: L('**0.5 دولار / 0.25 دينار · تدفعها CFI**', '**USD 0.5 / JOD 0.25 · CFI pays**'),
        cardIssue: L('عن طريق مدير الحساب {tbc}', 'Through the account manager {tbc}'),
        cardCost: L('القياسية بالدينار 3.5 دينار · CFI', 'Standard JOD card JOD 3.5 · CFI'),
        delivery: L('2 / 3 / 5–9 دنانير للخارج · CFI', 'JOD 2 / 3 / 5–9 abroad · CFI')
    }
},

/* ------------------------------ 6 RA Prime Cards -------------------------- */
{
    id: 'raprime',
    name: L('RA Prime Cards (RA Prime)', 'RA Prime Cards (RA Prime)'),
    short: L('RA Prime', 'RA Prime'),
    aliases: ['RAprime'],
    tagline: L('تطبيق RA Prime Cards من GlobXpay: حساب وبطاقة بالدولار لمتداولي RA Prime.', 'RA Prime Cards, A GlobXpay App: a USD account and card for RA Prime traders.'),
    card1: { opens: L('بوابة التداول لدى RA Prime عبر API', 'RA Prime trading portal, by API'), fee: L('1.5 دولار · تدفعها RA Prime', 'USD 1.5 · RA Prime pays') },
    facts: [
        { k: L('الشركة', 'Client'), v: L('RA Prime (RAprime)', 'RA Prime (RAprime)') },
        { k: L('من يفتح الحساب', 'Account opened by'), v: L('بوابة التداول لدى RA Prime، عبر API', 'RA Prime trading portal, by API') },
        { k: L('رسوم الإيداع / السحب', 'Deposit / withdrawal fee'), v: L('1.5 دولار تدفعها RA Prime', 'USD 1.5, paid by RA Prime') },
        { k: L('الحساب والبطاقة', 'Account & card'), v: L('بالدولار فقط · البطاقة تلقائية، 15 دولار تدفعها RA Prime', 'USD only · card automatic, USD 15 paid by RA Prime') }
    ],
    referTo: { who: L('RA Prime', 'RA Prime'), items: [
        L('**فتح حساب:** بوابة التداول لدى RA Prime أو دعم RA Prime.', '**Opening an account:** the RA Prime trading portal or RA Prime support.'),
        L('**الموافقة على عمليات السحب**، وأي رسوم تفرضها RA Prime من طرفها.', '**Approving withdrawals**, and any charge RA Prime applies on its side.')
    ]},
    opening: {
        title: L('يُفتح الحساب من بوابة التداول لدى RA Prime', 'Opened from the RA Prime trading portal'),
        text: [
            L('ترسل بوابة التداول لدى RA Prime بيانات العميل إلى GlobXpay عبر API. العميل لا يسجّل بشكل منفصل في التطبيق.', 'The RA Prime trading portal sends the customer\'s details to GlobXpay by API. The customer does not register separately in the app.'),
            L('بعدها يسجّل العميل الدخول إلى تطبيق RA Prime Cards ليرى الحساب والبطاقة {tbc}.', 'The customer then logs in to the RA Prime Cards app to see the account and card {tbc}.'),
            L('فتح الحساب مجاني. إذا اتصل عميل يريد فتح حساب، حوّله إلى بوابة التداول لدى RA Prime أو دعم RA Prime.', 'Opening the account is free. If a customer calls to open one, refer them to the RA Prime trading portal or RA Prime support.')
        ],
        gets: { title: L('ماذا يحصل العميل', 'What the customer gets'), items: [
            L('حساب EZ بالدولار وبطاقة RA Prime بالدولار.', 'One USD EZ account and the RA Prime USD card.'),
            L('لا توجد محفظة بالدينار، ولا Xpand أو Boost، ولا استرداد نقدي (كاش باك) على مشتريات البطاقة.', 'No JOD wallet, no Xpand or Boost, no cashback on card spending.'),
            L('الرصيد يحقق عائدًا يُحسب يوميًا ويُضاف شهريًا. اذكر النسبة (1% سنويًا) فقط إذا سأل العميل {tbc}.', 'The balance earns returns, calculated daily and credited every month. Quote the rate (1% a year) only if asked {tbc}.')
        ]},
        eligibility: L('**من يحق له فتح حساب:** من عمر 18 سنة فأكثر مع هوية سارية. الحد الأعلى للرصيد ما يعادل 20,000 دينار بالدولار للشخص.', '**Who can hold an account:** 18 or over with a valid ID. Up to the USD equivalent of JOD 20,000 per person.'),
        callout: L('تطبيق RA Prime Cards منفصل عن تطبيق GlobXpay، لذلك لا تنتقل محفظة GlobXpay الحالية إليه.', 'RA Prime Cards is separate from the GlobXpay app, so an existing GlobXpay wallet does not carry over.')
    },
    deposit: {
        title: L('الإيداع (المحفظة ← RA Prime)', 'Deposit (wallet › RA Prime)'),
        flow: [L('تطبيق RA Prime Cards', 'RA Prime Cards app'), L('تمويل حساب التداول', 'Feed the trading account'), L('رقم حساب التداول + المبلغ', 'Trading account no. + amount'), L('تأكيد', 'Confirm'), L('تمت الإضافة', 'Credited')],
        notes: [
            L('يودع العميل من التطبيق: رقم حساب التداول والمبلغ، ثم التأكيد.', 'The customer deposits from the app: trading account number and amount, then confirm.'),
            L('تنتقل الأموال من حساب EZ بالدولار إلى حساب التداول لدى RA Prime.', 'Money moves from the USD EZ account to the RA Prime trading account.'),
            L('**الرسوم: 1.5 دولار تدفعها RA Prime.** لا شيء على العميل.', '**Fee: USD 1.5, paid by RA Prime.** Nothing is charged to the customer.')
        ]
    },
    withdrawal: {
        title: L('السحب (RA Prime ← المحفظة)', 'Withdrawal (RA Prime › wallet)'),
        flow: [L('بوابة التداول لدى RA Prime', 'RA Prime trading portal'), L('[[Withdraw to RA Prime Cards]]', '[[Withdraw to RA Prime Cards]]'), L('موافقة RA Prime', 'RA Prime approves'), L('في حساب EZ بالدولار', 'In USD EZ account')],
        notes: [
            L('حالة "قيد الانتظار" طبيعية حتى توافق RA Prime.', '"Pending" is normal until RA Prime approves.'),
            L('**الرسوم: 1.5 دولار تدفعها RA Prime.** لا شيء على العميل.', '**Fee: USD 1.5, paid by RA Prime.** Nothing is charged to the customer.'),
            L('بعد وصولها، تحقق الأموال عائدًا وتكون جاهزة للاستخدام بالبطاقة أو للتحويل البنكي.', 'Once in, the money earns returns and is ready for the card or a bank transfer.')
        ]
    },
    tradeFees: [
        { what: L('إيداع في حساب التداول لدى RA Prime', 'Deposit to the RA Prime trading account'), fee: L('1.5 دولار', 'USD 1.5'), payer: 'client' },
        { what: L('سحب إلى حساب RA Prime Cards', 'Withdrawal to the RA Prime Cards account'), fee: L('1.5 دولار', 'USD 1.5'), payer: 'client' }
    ],
    walletCustom: {
        addTitle: L('إضافة الأموال إلى المحفظة (بالدولار فقط)', 'Adding money to the wallet (USD only)'),
        add: [
            'card',
            { what: L('حوالة بنكية بالدولار (يرسل العميل الإيصال)', 'USD bank transfer (customer sends the receipt)'), fee: L('تظهر في التطبيق', 'Shown in app'), tbc: true, payer: 'customer' }
        ],
        addNote: L('بالدولار فقط: لا ينطبق CliQ ولا إي فواتيركم.', 'USD only: CliQ and eFAWATEERcom do not apply.'),
        out: [
            { what: L('حوالة بنكية بالدولار إلى حساب باسم العميل', 'USD bank transfer to own-name account'), fee: L('تظهر في التطبيق', 'Shown in app'), tbc: true, payer: 'customer' },
            'atm'
        ]
    },
    card: {
        steps: [
            L('لا حاجة لطلب بطاقة. تصدر بطاقة RA Prime بالدولار تلقائيًا لكل حساب يُفتح.', 'No card request is needed. A RA Prime USD card is issued automatically for every account opened.'),
            L('يصدر GlobXpay البطاقة ويوصلها بغلاف RA Prime الكحلي عبر أرامكس.', 'GlobXpay issues the card and delivers it in the navy RA Prime sleeve by Aramex.'),
            L('عند وصولها يضغط العميل [[Cards › Activate]] ويشحنها من حساب EZ.', 'On arrival, the customer taps [[Cards › Activate]] and tops up from the EZ account.')
        ],
        fees: [
            { what: L('بطاقة RA Prime بالدولار', 'RA Prime USD card'), fee: L('15 دولار', 'USD 15'), payer: 'client' },
            { what: L('التوصيل عبر أرامكس لدول الخليج', 'Delivery by Aramex to GCC'), fee: L('6 دنانير', 'JOD 6'), payer: 'client' },
            { what: L('التوصيل عبر أرامكس لباقي الدول', 'Delivery by Aramex elsewhere abroad'), fee: 'delivAbroad', payer: 'client' }
        ]
    },
    qa: [
        { q: L('كيف أفتح حسابًا؟', 'How do I open an account?'), say: L('يُفتح حسابك من خلال بوابة التداول لدى RA Prime. يرجى استخدام البوابة أو التواصل مع دعم RA Prime. فتح الحساب مجاني.', 'Your account is opened through the RA Prime trading portal. Please use the portal or contact RA Prime support. Opening is free.') },
        { q: L('هل أستطيع استخدام محفظتي في GlobXpay؟', 'Can I use my GlobXpay wallet?'), say: L('لا. RA Prime Cards تطبيق منفصل، لذلك لا تنتقل محفظتك الحالية إليه.', 'No. RA Prime Cards is a separate app, so your existing wallet doesn\'t carry over.') },
        { q: L('هل أستطيع الشحن عبر CliQ أو إي فواتيركم؟', 'Can I top up with CliQ or eFAWATEERcom?'), say: L('لا. حسابك بالدولار فقط، لذلك يمكنك إضافة الأموال ببطاقة خصم أو ائتمان أو Apple Pay أو بحوالة بنكية بالدولار.', 'No. Your account is in USD only, so you can add money by debit or credit card, Apple Pay or a USD bank transfer.') },
        { q: L('هل يحقق رصيدي أي عائد؟', 'Does my balance earn anything?'), say: L('نعم. يُحسب العائد يوميًا ويُضاف شهريًا. إذا سأل عن النسبة: 1% سنويًا. {tbc}', 'Yes. Returns are calculated daily and credited every month. If they ask for the rate: 1% a year. {tbc}') },
        { q: L('عملية السحب قيد الانتظار.', 'My withdrawal is pending.'), say: L('هذا طبيعي حتى توافق RA Prime على العملية.', 'That\'s normal until RA Prime approves it.') },
        { q: L('هل توجد رسوم على الإيداع أو السحب؟', 'Is there a fee to deposit or withdraw?'), say: L('الرسوم 1.5 دولار وتدفعها RA Prime. لا يوجد عليك أي مبلغ.', 'It\'s USD 1.5, and RA Prime pays it. Nothing is charged to you.') },
        { q: L('هل يوجد كاش باك على البطاقة؟', 'Do I get cashback on the card?'), say: L('لا، لا يوجد استرداد نقدي على مشتريات البطاقة.', 'No, there\'s no cashback on card spending.') },
        { q: L('هل أدفع ثمن البطاقة؟', 'Do I pay for the card?'), say: L('لا. تدفع RA Prime ثمن البطاقة (15 دولار) والتوصيل.', 'No. RA Prime pays for the card (USD 15) and the delivery.') },
        { q: L('كيف أحصل على بطاقة؟', 'How do I get a card?'), say: L('تصدر تلقائيًا مع حسابك وتصلك عبر أرامكس بغلاف RA Prime الكحلي. عند وصولها اضغط [[Cards › Activate]] واشحنها من حساب EZ.', 'It\'s issued automatically with your account and delivered by Aramex in a navy RA Prime sleeve. When it arrives, tap [[Cards › Activate]] and top it up from your EZ account.') },
        'late'
    ],
    glance: {
        currency: L('دولار فقط (حساب EZ)', 'USD only (EZ account)'),
        opens: L('بوابة التداول لدى RA Prime عبر API', 'RA Prime trading portal, by API'),
        ifCall: L('بوابة أو دعم RA Prime', 'RA Prime portal or support'),
        deposit: L('تطبيق RA Prime Cards › رقم حساب التداول + المبلغ', 'RA Prime Cards app › trading account no. + amount'),
        withdrawal: L('بوابة RA Prime؛ بموافقة RA Prime', 'RA Prime portal; RA Prime approves'),
        fee: L('**1.5 دولار · تدفعها RA Prime**', '**USD 1.5 · RA Prime pays**'),
        cardIssue: L('تلقائيًا مع الحساب', 'Automatic with the account'),
        cardCost: L('15 دولار · RA Prime', 'USD 15 · RA Prime'),
        delivery: L('أرامكس: الخليج 6 دنانير، وغيرها 5–9 · RA Prime', 'Aramex: GCC JOD 6, elsewhere 5–9 · RA Prime')
    }
},

/* ------------------------------- 7 Trading Road --------------------------- */
{
    id: 'tradingroad',
    name: L('Trading Road', 'Trading Road'),
    short: L('Trading Road', 'Trading Road'),
    tagline: L('إيداع وسحب فوري لمتداولي Trading Road، مع بطاقة لكل حساب.', 'Instant deposits and withdrawals for Trading Road traders, with a card for every account.'),
    card1: { opens: L('Trading Road برفع جماعي، ثم [[First Time Login]]', 'Trading Road, bulk upload, then [[First Time Login]]'), fee: L('1.5 دولار · تدفعها Trading Road', 'USD 1.5 · Trading Road pays') },
    facts: [
        { k: L('الشركة · العملة', 'Client · currency'), v: L('Trading Road · دولار', 'Trading Road · USD') },
        { k: L('من يفتح الحساب', 'Account opened by'), v: L('مدراء الحسابات في Trading Road، برفع جماعي', 'Trading Road Account Managers, by bulk upload') },
        { k: L('رسوم الإيداع / السحب', 'Deposit / withdrawal fee'), v: L('1.5 دولار تدفعها Trading Road', 'USD 1.5, paid by Trading Road') },
        { k: L('البطاقة', 'Card'), v: L('بطاقة Mastercard مسبقة الدفع، تلقائيًا · 15 دولار تدفعها Trading Road', 'Prepaid Mastercard, automatic · USD 15 paid by Trading Road') }
    ],
    referTo: { who: L('Trading Road', 'Trading Road'), items: [
        L('**فتح حساب:** مدير حساب العميل في Trading Road.', '**Opening an account:** the customer\'s Trading Road Account Manager.'),
        L('**جميع عمليات السحب.** تنفّذها Trading Road من بوابتها، وليس العميل من التطبيق.', '**All withdrawals.** Trading Road makes them from its portal, not the customer in the app.'),
        L('**طلبات البطاقات**، وأي رسوم تفرضها Trading Road من طرفها.', '**Card requests**, and any charge Trading Road applies on its side.')
    ]},
    opening: {
        title: L('يُفتح الحساب برفع جماعي من Trading Road', 'Opened in bulk by Trading Road'),
        text: [
            L('يفتح مدراء الحسابات في Trading Road الحسابات برفع جماعي على [[Trading Road GlobXpay Portal]].', 'Trading Road Account Managers open accounts by bulk upload on the [[Trading Road GlobXpay Portal]].'),
            L('العميل لا يسجّل بنفسه.', 'The customer does not register on their own.'),
            L('بعد الرفع يفتح العميل التطبيق ويستخدم [[First Time Login]] لإعداد الدخول.', 'Once uploaded, the customer opens the app and uses [[First Time Login]] to set up access.'),
            L('فتح الحساب مجاني.', 'Opening the account is free.')
        ],
        ifCall: L('حوّله إلى مدير حسابه في Trading Road.', 'Refer them to their Trading Road Account Manager.'),
        callout: 'noCarryOver'
    },
    deposit: {
        title: L('الإيداع (المحفظة ← Trading Road)', 'Deposit (wallet › Trading Road)'),
        flow: [L('التطبيق', 'App'), L('[[Feed My Trading Account]]', '[[Feed My Trading Account]]'), L('رقم حساب التداول + المبلغ', 'Trading account no. + amount'), L('تأكيد', 'Confirm'), L('إشعار Trading Road', 'Trading Road notified')],
        notes: [
            L('يودع العميل من التطبيق عبر [[Feed My Trading Account]].', 'The customer deposits in the app with [[Feed My Trading Account]].'),
            L('يصل إشعار بالبريد الإلكتروني لموظفي Trading Road، وهم يضيفون المبلغ إلى حساب التداول.', 'An email notification goes to Trading Road staff, who credit the trading account.'),
            L('**الرسوم: 1.5 دولار تدفعها Trading Road.** لا شيء على العميل.', '**Fee: USD 1.5, paid by Trading Road.** Nothing is charged to the customer.')
        ]
    },
    withdrawal: {
        title: L('السحب (Trading Road ← المحفظة)', 'Withdrawal (Trading Road › wallet)'),
        flow: [L('موظفو Trading Road', 'Trading Road staff'), L('[[Trading Road GlobXpay Portal]]', '[[Trading Road GlobXpay Portal]]'), L('سحب لصالح العميل', 'Withdrawal to customer'), L('في المحفظة', 'In wallet')],
        notes: [
            L('عمليات السحب تنفّذها Trading Road من البوابة، وليس من التطبيق.', 'Withdrawals are made by Trading Road from the portal, not in the app.'),
            L('العميل الذي يسأل عن السحب يتواصل مع Trading Road.', 'A customer asking about a withdrawal should contact Trading Road.'),
            L('**الرسوم: 1.5 دولار تدفعها Trading Road.** لا شيء على العميل.', '**Fee: USD 1.5, paid by Trading Road.** Nothing is charged to the customer.')
        ]
    },
    tradeFees: [
        { what: L('إيداع: [[Feed My Trading Account]] (التطبيق)', 'Deposit: [[Feed My Trading Account]] (app)'), fee: L('1.5 دولار', 'USD 1.5'), payer: 'client' },
        { what: L('سحب: من بوابة Trading Road GlobXpay', 'Withdrawal: from the Trading Road GlobXpay Portal'), fee: L('1.5 دولار', 'USD 1.5'), payer: 'client' }
    ],
    card: {
        type: L('بطاقة Mastercard مسبقة الدفع.', 'Prepaid Mastercard.'),
        steps: [
            L('**تلقائيًا:** تصدر بطاقة لكل حساب يُفتح، بدون الحاجة لطلب.', '**Automatic:** a card is issued for every account opened. No request is needed.'),
            L('**عند الطلب:** يمكن لـ Trading Road أيضًا طلب بطاقة لعميل. العميل لا يطلب البطاقة من GlobXpay مباشرة؛ حوّله إلى Trading Road.', '**On request:** Trading Road can also request a card for a customer. Customers do not request cards from GlobXpay directly; refer them to Trading Road.'),
            L('يصدر GlobXpay البطاقة ويوصلها عبر أرامكس. عند وصولها يضغط العميل [[Cards › Activate]].', 'GlobXpay issues the card and delivers it by Aramex. On arrival, the customer taps [[Cards › Activate]].')
        ],
        fees: [
            { what: L('بطاقة Mastercard مسبقة الدفع', 'Prepaid Mastercard'), fee: L('15 دولار', 'USD 15'), payer: 'client' },
            { what: L('التوصيل عبر أرامكس داخل الأردن', 'Delivery by Aramex in Jordan'), fee: 'delivJo', payer: 'client' },
            { what: L('التوصيل عبر أرامكس خارج الأردن', 'Delivery by Aramex abroad'), fee: 'delivAbroad', payer: 'client' }
        ]
    },
    qa: [
        { q: L('كيف أفتح حسابًا؟', 'How do I open an account?'), say: L('مدير حسابك في Trading Road هو من يفتحه لك. يرجى التواصل معه.', 'Your Trading Road Account Manager opens it for you. Please contact them.') },
        { q: L('حسابي جاهز. كيف أسجّل الدخول؟', 'My account is ready. How do I log in?'), say: L('افتح التطبيق واستخدم [[First Time Login]] لإعداد الدخول.', 'Open the app and use [[First Time Login]] to set up your access.') },
        { q: L('كيف أسحب من حساب التداول؟', 'How do I withdraw from my trading account?'), say: L('عمليات السحب تنفّذها Trading Road وليس التطبيق. يرجى التواصل مع Trading Road.', 'Withdrawals are made by Trading Road, not in the app. Please contact Trading Road.') },
        { q: L('أودعت مبلغًا. متى يصل إلى حساب التداول؟', 'I deposited. When does it reach my trading account?'), say: L('يصل إشعار بإيداعك إلى Trading Road، وفريقهم يضيف المبلغ إلى حساب التداول. للاستفسار عن رصيد التداول يرجى مراجعة Trading Road.', 'Trading Road gets a notification of your deposit, and their team credits your trading account. For your trading balance, please check with Trading Road.') },
        { q: L('هل توجد رسوم على الإيداع أو السحب؟', 'Is there a fee to deposit or withdraw?'), say: L('الرسوم 1.5 دولار وتدفعها Trading Road. لا يوجد عليك أي مبلغ.', 'It\'s USD 1.5, and Trading Road pays it. Nothing is charged to you.') },
        { q: L('كيف أحصل على بطاقة؟', 'How do I get a card?'), say: L('تصدر بطاقة تلقائيًا لكل حساب، فلا حاجة لطلبها. لأي استفسار آخر عن البطاقة يرجى التواصل مع Trading Road.', 'A card is issued automatically for every account, so you don\'t need to request one. For anything else about the card, please contact Trading Road.') },
        { q: L('كم تكلفة البطاقة؟', 'How much does the card cost?'), say: L('لا شيء عليك. تدفع Trading Road ثمن البطاقة (15 دولار) والتوصيل.', 'Nothing for you. Trading Road pays for the card (USD 15) and the delivery.') },
        'late'
    ],
    glance: {
        currency: L('دولار', 'USD'),
        opens: L('Trading Road برفع جماعي، ثم [[First Time Login]]', 'Trading Road, bulk upload, then [[First Time Login]]'),
        ifCall: L('مدير الحساب في Trading Road', 'Trading Road Account Manager'),
        deposit: L('التطبيق › [[Feed My Trading Account]]', 'App › [[Feed My Trading Account]]'),
        withdrawal: L('ينفّذه موظفو Trading Road، وليس من التطبيق', 'Done by Trading Road staff, not in the app'),
        fee: L('**1.5 دولار · تدفعها Trading Road**', '**USD 1.5 · Trading Road pays**'),
        cardIssue: L('تلقائيًا، أو بطلب من Trading Road', 'Automatic, or on Trading Road\'s request'),
        cardCost: L('15 دولار · Trading Road', 'USD 15 · Trading Road'),
        delivery: L('أرامكس 2 / 3 / 5–9 دنانير · Trading Road', 'Aramex JOD 2 / 3 / 5–9 · Trading Road')
    }
},

/* --------------------------------- 8 Valetax ------------------------------ */
{
    id: 'valetax',
    name: L('Valetax', 'Valetax'),
    short: L('Valetax', 'Valetax'),
    tagline: L('تطبيق GlobXpay بعلامة Valetax: تُفتح الحسابات من بوابة التداول لدى Valetax.', 'Valetax-branded GlobXpay app: accounts opened from the Valetax trading portal.'),
    card1: { opens: L('بوابة التداول لدى Valetax عبر API', 'Valetax trading portal, by API'), fee: L('1.5 دولار / 1 دينار · تدفعها Valetax', 'USD 1.5 / JOD 1 · Valetax pays') },
    facts: [
        { k: L('من يفتح الحساب', 'Account opened by'), v: L('بوابة التداول لدى Valetax عبر API', 'Valetax trading portal, by API') },
        { k: L('العملة', 'Currency'), v: L('دينار ودولار · الدفع إلى Valetax من التطبيق بالدولار فقط', 'JOD & USD · paying to Valetax in the app: USD only') },
        { k: L('رسوم الإيداع / السحب', 'Deposit / withdrawal fee'), v: L('1.5 دولار / 1 دينار، تدفعها Valetax', 'USD 1.5 / JOD 1, paid by Valetax') },
        { k: L('البطاقة', 'Card'), v: L('أي نوع، تُطلب من التطبيق · يدفعها العميل', 'Any type, requested in the app · customer pays') }
    ],
    referTo: { who: L('Valetax', 'Valetax'), items: [
        L('**فتح حساب:** بوابة التداول لدى Valetax أو دعم Valetax.', '**Opening an account:** the Valetax trading portal or Valetax support.'),
        L('أي رسوم تفرضها Valetax من طرفها خاصة بها.', 'Any charge Valetax applies on its side is Valetax\'s own.')
    ]},
    opening: {
        title: L('يُفتح الحساب من بوابة التداول لدى Valetax', 'Opened from the Valetax trading portal'),
        text: [
            L('ترسل بوابة التداول لدى Valetax بيانات العميل إلى GlobXpay عبر API.', 'The Valetax trading portal sends the customer\'s details to GlobXpay by API.'),
            L('العميل لا يسجّل بشكل منفصل.', 'The customer does not register separately.')
        ],
        ifCall: L('حوّله إلى بوابة التداول لدى Valetax أو دعم Valetax.', 'Refer them to the Valetax trading portal or Valetax support.'),
        callout: L('**العملة:** بوابة Valetax تعمل بالدينار والدولار، لكن الدفع إلى Valetax من تطبيق GlobXpay يكون بالدولار فقط.', '**Currency:** the Valetax portal works in JOD and USD, but paying to Valetax from the GlobXpay app is in USD only.')
    },
    deposit: {
        title: L('الإيداع (المحفظة ← Valetax)', 'Deposit (wallet › Valetax)'),
        flow: [L('التطبيق', 'App'), L('[[Feed My Trade Account]]', '[[Feed My Trade Account]]'), L('رقم حساب التداول + المبلغ', 'Trading account no. + amount'), L('تأكيد', 'Confirm'), L('تمت الإضافة', 'Credited')],
        notes: [
            L('الدفع إلى Valetax من التطبيق بالدولار فقط.', 'Paying to Valetax from the app is in USD only.'),
            L('**الرسوم: 1.5 دولار / 1 دينار تدفعها Valetax.** لا شيء على العميل.', '**Fee: USD 1.5 / JOD 1, paid by Valetax.** Nothing is charged to the customer.')
        ]
    },
    withdrawal: {
        title: L('السحب (Valetax ← المحفظة)', 'Withdrawal (Valetax › wallet)'),
        flow: [L('التطبيق', 'App'), L('[[Withdrawal Request]]', '[[Withdrawal Request]]'), L('رقم حساب التداول + المبلغ', 'Trading account no. + amount'), L('تأكيد', 'Confirm'), L('في المحفظة', 'In wallet')],
        notes: [
            L('يُطلب من التطبيق: رقم حساب التداول والمبلغ ثم التأكيد.', 'Requested in the app: trading account number and amount, then confirm.'),
            L('**الرسوم: 1.5 دولار / 1 دينار تدفعها Valetax.** لا شيء على العميل.', '**Fee: USD 1.5 / JOD 1, paid by Valetax.** Nothing is charged to the customer.')
        ]
    },
    tradeFees: [
        { what: L('إيداع: [[Feed My Trade Account]]', 'Deposit: [[Feed My Trade Account]]'), fee: L('1.5 دولار / 1 دينار', 'USD 1.5 / JOD 1'), payer: 'client' },
        { what: L('سحب: [[Withdrawal Request]]', 'Withdrawal: [[Withdrawal Request]]'), fee: L('1.5 دولار / 1 دينار', 'USD 1.5 / JOD 1'), payer: 'client' }
    ],
    walletOverride: {
        add: { card: { fee: L('3%، تغطيها Valetax', '3%, covered by Valetax'), tbc: true, payer: 'client' } }
    },
    card: {
        type: L('أنواع البطاقات: جميع أنواع بطاقات GlobXpay.', 'Card types: all GlobXpay card types.'),
        steps: [
            L('يطلب العميل البطاقة من تطبيق GlobXpay.', 'The customer requests the card in the GlobXpay app.'),
            L('تنطبق رسوم بطاقات GlobXpay المعتادة، ما عدا البطاقة الذهبية بالدولار: 15 دولار. العميل يدفع ثمن البطاقة والتوصيل.', 'Standard GlobXpay card fees apply, except the Gold USD card: USD 15. The customer pays the card and delivery.'),
            L('عند وصولها يضغط العميل [[Cards › Activate]].', 'On arrival, the customer taps [[Cards › Activate]].')
        ],
        fees: [
            { what: L('أي نوع بطاقة', 'Any card type'), fee: 'stdCardFees', payer: 'customer' },
            { what: L('البطاقة الذهبية بالدولار', 'Gold USD card'), fee: L('15 دولار', 'USD 15'), payer: 'customer' },
            { what: L('التوصيل داخل الأردن', 'Delivery in Jordan'), fee: 'delivJo', payer: 'customer' },
            { what: L('التوصيل خارج الأردن', 'Delivery abroad'), fee: 'delivAbroad', payer: 'customer' }
        ]
    },
    qa: [
        { q: L('كيف أفتح حسابًا؟', 'How do I open an account?'), say: L('يُفتح حسابك من بوابة التداول لدى Valetax. يرجى استخدام البوابة أو التواصل مع دعم Valetax.', 'Your account is opened from the Valetax trading portal. Please use the portal or contact Valetax support.') },
        { q: L('هل أستطيع الدفع إلى Valetax بالدينار؟', 'Can I pay to Valetax in JOD?'), say: L('من التطبيق، الدفع إلى Valetax بالدولار فقط. أما بوابة Valetax فتعمل بالدينار والدولار.', 'From the app, paying to Valetax is in USD only. The Valetax portal works in both JOD and USD.') },
        { q: L('كيف أحوّل أموالًا إلى حساب التداول؟', 'How do I move money to my trading account?'), say: L('من التطبيق اضغط [[Feed My Trade Account]]، وأدخل رقم حساب التداول والمبلغ، ثم أكّد.', 'In the app, tap [[Feed My Trade Account]], enter your trading account number and the amount, then confirm.') },
        { q: L('كيف أسحب من حساب التداول؟', 'How do I withdraw from my trading account?'), say: L('من التطبيق اضغط [[Withdrawal Request]]، وأدخل رقم حساب التداول والمبلغ، ثم أكّد.', 'In the app, tap [[Withdrawal Request]], enter your trading account number and the amount, then confirm.') },
        { q: L('هل توجد رسوم على الإيداع أو السحب؟', 'Is there a fee to deposit or withdraw?'), say: L('الرسوم 1.5 دولار (أو 1 دينار) وتدفعها Valetax. لا يوجد عليك أي مبلغ.', 'It\'s USD 1.5 (or JOD 1), and Valetax pays it. Nothing is charged to you.') },
        { q: L('هل توجد رسوم على الشحن بالبطاقة أو Apple Pay؟', 'Is there a fee to top up by card or Apple Pay?'), say: L('تغطي Valetax هذه الرسوم عنك.', 'Valetax covers that fee for you.') },
        { q: L('كيف أحصل على بطاقة وكم تكلفتها؟', 'How do I get a card, and what does it cost?'), say: L('اطلبها من التطبيق، وجميع الأنواع متاحة. تنطبق رسوم بطاقات GlobXpay المعتادة، والبطاقة الذهبية بالدولار بـ 15 دولار. التوصيل 2 دينار في عمّان، 3 دنانير في باقي المحافظات، ومن 5 إلى 9 دنانير خارج الأردن.', 'Request it in the app; any card type is available. The standard GlobXpay card fees apply, and the Gold USD card is USD 15. Delivery is JOD 2 in Amman, JOD 3 in other governorates and JOD 5 to 9 abroad.') },
        'late'
    ],
    glance: {
        currency: L('دينار ودولار · الدفع إلى Valetax من التطبيق: دولار فقط', 'JOD & USD · paying to Valetax in the app: USD only'),
        opens: L('بوابة التداول لدى Valetax عبر API', 'Valetax trading portal, by API'),
        ifCall: L('بوابة أو دعم Valetax', 'Valetax portal or support'),
        deposit: L('التطبيق › [[Feed My Trade Account]] (دولار)', 'App › [[Feed My Trade Account]] (USD)'),
        withdrawal: L('التطبيق › [[Withdrawal Request]]', 'App › [[Withdrawal Request]]'),
        fee: L('**1.5 دولار / 1 دينار · تدفعها Valetax**', '**USD 1.5 / JOD 1 · Valetax pays**'),
        cardIssue: L('يطلبها العميل من التطبيق (أي نوع)', 'Customer requests it in the app (any type)'),
        cardCost: L('الرسوم المعتادة، الذهبية 15 دولار · العميل', 'Standard fees, Gold USD 15 · customer'),
        delivery: L('2 / 3 / 5–9 دنانير للخارج · العميل', 'JOD 2 / 3 / 5–9 abroad · customer')
    }
}
];

/* أسماء شركات أخرى قد يذكرها العميل */
const PARTNER_OTHER_NAMES = [
    { name: 'AT Securities', note: L('نفس إعدادات ATFX. استخدم قسم ATFX.', 'Same setup as ATFX. Use the ATFX section.'), link: 'atfx' },
    { name: 'Traze', note: L('متوقفة حاليًا وغير مفعّلة: سجّل التفاصيل وصعّد الحالة.', 'On hold. Not live yet: take the details and escalate.') },
    { name: 'NCM · Al Salam Invest · RiverPrime', note: L('لا توجد تفاصيل تسليم بعد: سجّل التفاصيل وصعّد الحالة.', 'No handover details yet: take the details and escalate.') }
];

/* صفوف جدول المقارنة السريعة */
const PARTNER_GLANCE_ROWS = [
    { key: 'currency',   label: L('العملة', 'Currency') },
    { key: 'opens',      label: L('من يفتح الحساب', 'Who opens the account') },
    { key: 'ifCall',     label: L('إذا اتصل لفتح حساب', 'If they call to open one') },
    { key: 'deposit',    label: L('الإيداع', 'Deposit') },
    { key: 'withdrawal', label: L('السحب', 'Withdrawal') },
    { key: 'fee',        label: L('رسوم الإيداع / السحب', 'Deposit / withdrawal fee') },
    { key: 'cardIssue',  label: L('طريقة إصدار البطاقة', 'How the card is issued') },
    { key: 'cardCost',   label: L('تكلفة البطاقة · من يدفع', 'Card cost · who pays') },
    { key: 'delivery',   label: L('التوصيل · من يدفع', 'Delivery · who pays') }
];

/* قواعد عامة — تنطبق على الشركات الثماني إلا إذا ذُكر غير ذلك */
const PARTNER_RULES = {
    intro: L('تنطبق على الشركات الثماني جميعها، إلا إذا ذُكر غير ذلك في قسم الشركة.', 'These apply to all eight clients unless the client\'s section says otherwise.'),
    never: { t: L('لا تطلب أبدًا', 'Never ask for'), d: L('رقم البطاقة كاملًا، كلمات المرور، الرقم السري، رمز CVV أو الرموز لمرة واحدة.', 'Full card numbers, passwords, PINs, CVV or one-time codes.') },
    record: { t: L('سجّل دائمًا', 'Always record'), d: L('رقم العميل أو رقم حساب التداول، رقم الهاتف المسجّل، رقم مرجع العملية، التاريخ والوقت، المبلغ، طريقة الدفع، ورسالة الخطأ الظاهرة.', 'Client ID or trading account number, registered mobile, transaction reference, date and time, amount, method and the error shown.') },
    items: [
        { t: L('الأهلية', 'Eligibility'), d: L('من عمر 18 سنة فأكثر مع هوية سارية. الأردني يستخدم الهوية الشخصية، وغير الأردني جواز السفر وبطاقة الإقامة.', '18 or over with a valid ID. Jordanians use the national ID; non-Jordanians use passport and residency card.') },
        { t: L('الحد الأعلى للرصيد', 'Balance cap'), d: L('حتى **20,000 دينار** للشخص (أو ما يعادلها بالدولار).', 'Up to **JOD 20,000** per person (or the USD equivalent).') },
        { t: L('حسابات منفصلة', 'Separate accounts'), d: L('تطبيق الشركة منفصل عن تطبيق GlobXpay. خاصية الملف الموحّد غير مفعّلة بعد، لذلك **محفظة GlobXpay الحالية لا تنتقل**.', 'A client\'s app is separate from the GlobXpay app. One profile across all clients is not live yet, so **an existing GlobXpay wallet does not carry over**.') },
        { t: L('الرسوم على الشاشة', 'Fees on screen'), d: L('التطبيق **يعرض دائمًا الرسوم والمبلغ الإجمالي** قبل أن يؤكد العميل.', 'The app **always shows the fee and total** before the customer confirms.') },
        { t: L('رسوم الشركة', 'Client-side charges'), d: L('أي رسوم تفرضها الشركة من طرفها خاصة بها. **حوّل هذه الأسئلة إلى الشركة.**', 'Any charge a client applies on its own side is that client\'s. **Refer those questions to the client.**') },
        { t: L('باسم العميل فقط', 'Own name only'), d: L('الحوالات البنكية الصادرة تكون إلى IBAN **باسم العميل نفسه فقط**.', 'Bank transfers out go to an IBAN **in the customer\'s own name only**.') },
        { t: L('السحب من الصراف', 'ATM withdrawals'), d: L('4% بحد أدنى 4 دولار، مضافًا إليها 1.5 دولار على أي صراف داخل الأردن. خارج الأردن يحدد مالك الصراف الرسوم الإضافية.', '4%, min USD 4, plus USD 1.5 at any ATM in Jordan. Abroad, the ATM owner sets the extra charge.') },
        { t: L('البطاقات', 'Cards'), d: L('البطاقة شخصية. لا يستلم بطاقة شخص آخر إلا قريب من الدرجة الأولى يحمل وكالة قانونية. التفعيل من [[Cards › Activate]]؛ والرقم السري والتجميد والحدود من [[Card Settings]].', 'Cards are personal. Only a first-degree relative with a legal power of attorney may collect someone else\'s card. Activate in [[Cards › Activate]]; PIN, freeze and limits in [[Card Settings]].') },
        { t: L('تأخر البطاقة', 'Late card'), d: L('لم تصل بعد **4 أيام عمل**: تحقّق من العنوان ثم صعّد إلى GlobXpay. (أجياد: تأكد أن النموذج أُرسل.)', 'Not arrived after **4 working days**: check the address, then escalate to GlobXpay. (Ajiad: check the form was sent.)') }
    ],
    callTitle: L('كل مكالمة في خمس خطوات', 'Every call in five steps'),
    call: [
        { t: L('حدّد الشركة', 'Identify the client'), d: L('اسأل العميل مع أي شركة يتداول، ثم افتح صفحة تلك الشركة.', 'Ask which company the customer trades with, then open that client\'s page.') },
        { t: L('اعرف من يتولى الطلب', 'Check who handles it'), d: L('اقرأ المربع أعلى صفحة الشركة: ما نجيب عنه نحن وما يُحوَّل إلى الشركة.', 'Read the box at the top of the client\'s page: what we answer and what goes to the client.') },
        { t: L('أجب', 'Answer'), d: L('استخدم عبارات "قل" في القسم 5. اذكر الرسوم من القسم 3 فقط، ولا تذكر أي رقم قيد التأكيد.', 'Use the Say lines in section 5. Quote fees only from section 3, and never quote a TBC figure.') },
        { t: L('حوّل ما يخص الشركة', 'Refer when it\'s theirs'), d: L('فتح الحساب عن طريق مدير الحساب، وموافقات الشركة، ورسومها الخاصة تُحوَّل إلى الشركة.', 'Opening by an Account Manager, client approvals and the client\'s own charges go back to the client.') },
        { t: L('سجّل وصعّد', 'Record and escalate'), d: L('سجّل التفاصيل المذكورة أعلاه، وصعّد أي حالة تحتاج إجراءً، مثل تأخر البطاقة.', 'Log the details listed above. Escalate anything that needs action, such as a late card.') }
    ]
};
