/* ============================================================================
   GlobXpay Knowledge Base — الترجمة الإنجليزية للمحتوى
   ----------------------------------------------------------------------------
   English translations of the knowledge base content.

   ملاحظة للمسؤول: جميع الأرقام والنسب والرسوم وأسماء المنتجات والروابط
   منقولة حرفياً من النسخة العربية دون أي تغيير. عند تعديل المحتوى العربي
   يجب تحديث النص المقابل هنا. أي مقال غير مترجم هنا يُعرض بالعربية تلقائياً.

   Admin note: all figures, percentages, fees, product names and links are
   copied verbatim from the Arabic source. Any article missing here falls
   back to Arabic automatically.
   ============================================================================ */

const CATEGORIES_EN = {
    company:         { title: 'About GlobXpay',        description: 'Company information, services and licensing' },
    appDownload:     { title: 'App Download Links',      description: 'Download links for all three app stores' },
    accounts:        { title: 'Account Types',          description: 'Available account types and their benefits' },
    accountCreation: { title: 'Opening Accounts',       description: 'Steps to open main and supplementary accounts' },
    cashIn:          { title: 'Cash In',                description: 'All available top-up methods' },
    cashOut:         { title: 'Cash Out',               description: 'All available withdrawal methods' },
    cards:           { title: 'Prepaid Cards',          description: 'Issuing, managing and card limits' },
    transfers:       { title: 'Transfers',              description: 'Internal and external transfers' },
    braceletLink:    { title: 'Linking a Bracelet to a Supplementary Account', description: 'Steps to link a bracelet to a supplementary account' },
    saudiExchange:   { title: 'Deleting an Al Saudi Exchange Remittance', description: 'Steps to delete a remittance from the Al Saudi Exchange system' },
    accountClosure:  { title: 'How to Close an Account', description: 'Steps for a customer to close (delete) their account in the app' },
    fees:            { title: 'Fees & Limits',          description: 'Fees, commissions and transaction limits' },
    policies:        { title: 'Policies & Compliance',  description: 'Policies, compliance and regulatory procedures' },
    troubleshooting: { title: 'Troubleshooting',        description: 'Solutions to common customer issues' },
    contact:         { title: 'Contact Information',    description: 'How to reach the support team' },
    valetaxGuide:    { title: 'Valetax Guide',          description: 'Guidance specific to the Valetax service' },
    front:           { title: 'Front', description: 'Front system guides' },
    back:            { title: 'Back', description: 'Back system guides' },
    portal:          { title: 'Portal', description: 'Portal system guides' },
    media:           { title: 'Images',                 description: 'Ready-to-send images you can copy for customers' },
    forms:           { title: 'Forms & Files',          description: 'Forms and files ready to download' },
    customerInfo:    { title: 'Edit Customer Information (Undertaking / Number Change / IDWise / Dormant)', description: 'Forms and procedures for updating customer details and documents' },
    sopBasics: { title: "Customer handling basics", description: "Our role, identity verification, the steps of every contact, service requests, extra care and data protection" },
    sopCases: { title: "Problems, complaints & escalation", description: "Money not arrived, stuck withdrawals, disputes, complaints, escalation, fraud and money laundering" }
};

/* English copy of BRACELET_PRICES_TABLE — used by 'fees.braceletPrices' and
   'media.braceletColours'. Keep in sync with the Arabic table.
   أسماء المدارس تبقى بالعربية — أسماء أعلام لمؤسسات حقيقية،
   وترجمتها تخميناً قد تجعل الموظف يقتبس سعر مدرسة أخرى. */
const BRACELET_PRICES_TABLE_EN = `| School | Selling price per student | Discount |
| مدارس العالمية | 10 JOD | None |
| مدارس الاتفاق الدولية | 10 JOD | 50% discount for 3 weeks, bringing the price to 5 JOD |
| Mindlab | 10 JOD | None |
| مدارس مدى الدولية | 10 JOD | Sibling discount: first student 10 JOD per card, second student and above 8 JOD per card |
| مدارس السعادة | 10 JOD | None |
| مدارس الجامعة | 10 JOD | No discount |
| مدرسة الحكمة | 8 JOD when buying a single bracelet only | A discount applies when buying more than one bracelet, bringing the bracelet price to 7 JOD after the sibling discount |`;

const ARTICLES_EN = {

/* ----------------------- Customer information forms ---------------------- */
'customerInfo.undertaking': {
    title: 'Undertaking Form',
    content: `1. Use this when the identity card has a broken corner, the text is unclear, the numbers are faded, or the card is damaged or expired (urgent opening).
2. Verify the customer with extra checks, as this is a sensitive request: both sides of the ID and/or a clear selfie.
3. Provide the customer with the undertaking form and ask for a supporting document based on the ID case:
• Expired ID: a valid passport only
• Damaged or unclear ID: a Sanad app copy with the barcode (preferred) or a valid driving licence
4. Email the Compliance Department with the subject: "Document Renewal Undertaking – [Name] – Mobile Number: [Number]". CC Operation/Customer Support.
5. The request is completed within 1 working day of Compliance approval. Remind the customer that a damaged ID must be renewed within 14 days at most.
6. If the documents need to be entered again, email Operations with the subject: "IDWise Deactivation Request – [Name] – Mobile Number: [Number]".`
},

'customerInfo.phoneNumberChange': {
    title: 'Phone Number Change Request Form',
    content: `1. First, guide the customer to change the number themselves in the app settings.
2. If they cannot do it in the app: verify the customer. A phone change is a sensitive request that needs extra verification: both sides of the ID and/or a clear selfie.
3. Ask the customer to complete the phone number change form.
4. Ask the customer to provide copies of both the front and back of their ID.
5. Email the Compliance Department for approval, with the subject: "Phone Number Change Request – [Name] – Mobile Number: [Number]". CC Operation/Customer Support.
6. Once Compliance approves, Operations makes the change. Tell the customer when it is done.`
},


/* ------------------------------ About GlobXpay ----------------------------- */
'company.whoWeAre': {
    title: 'Who We Are',
    content: `GLOBXPAY (Advanced Technology for Financial Services Co.) is a private shareholding company and a fintech licensed by the Central Bank of Jordan. We are not part of any other financial institution and operate independently under the CBJ licence.

We offer savings, investment and payment services in one app, so customers can manage and grow their money simply and safely.

🌟 GLOBXPAY — innovative, smart financial services in your hands to build your future with confidence.`
},

'company.whatWeDo': {
    title: 'What We Offer',
    content: `We offer a comprehensive range of financial services:

💰 Savings accounts with daily cashback
📈 Easy and compliant investing (coming soon — investing in the Amman Stock Exchange)
💳 Prepaid cards and smart payment services
🏦 Multiple top-up methods (CliQ, eFAWATEERcom, bank transfer, Visa/MasterCard cards)
💵 Flexible withdrawal methods (ATM, IBAN transfer, Al Saudi Exchange)`
},

'company.coreValues': {
    title: 'Our Core Values',
    content: `• Transparency: we explain fees and conditions up front, not afterwards
• Security: the customer's money and data are protected at every step
• Reliability: we do what we say, within the time we promise
• Innovation: simple digital tools that make handling money easier`
},

'company.license': {
    title: 'Licensing',
    content: `We operate as a private shareholding company licensed by the Central Bank of Jordan, and we are not part of any other financial institution.

If the customer asks "Are you a bank?":
No. GlobXpay is a licensed fintech supervised by the Central Bank of Jordan. Customers can check the licence on the CBJ website.`
},

'company.investment': {
    title: 'Investing (Coming Soon)',
    content: `📈 Easy and compliant investing

Coming soon — invest in the Amman Stock Exchange directly through the GLOBXPAY app, in cooperation with a licensed brokerage firm.

Stay tuned for more details!

⚠️ If a customer asks: say the service is coming soon, and do not share dates or details that have not been announced.`
},

'appDownload.links': {
    title: 'App Download Links',
    content: `📲 Download the app now and start your financial journey:

• Huawei AppGallery: https://appgallery.huawei.com/app/C112574885
• Google Play: https://play.google.com/store/apps/details?id=com.GlobXpay.google&hl=en
• iOS App Store: https://apps.apple.com/jo/app/globxpay/id6673909418

👉 Important note:
As soon as you download the app and register your details, a main EZ account is opened for you automatically with no minimum balance.`
},

/* ------------------------------ Account Types ------------------------------ */
'accounts.ezAccount': {
    title: 'EZ Account',
    content: `💰 EZ account - the basic savings account

Everyday saving, with cashback on the daily balance:
• 2% annual cashback on eligible balances
• Calculated daily and credited monthly
• No conditions and no minimum to open
• Starts earning from a balance of 10 JOD
• Can be topped up through different channels

👉 Important note:
As soon as you download the app and register, a main EZ account is opened for you automatically with no minimum balance.`
},

'accounts.xpandAccount': {
    title: 'Xpand Account',
    content: `💰 Xpand account - tiered cashback up to 5%

A higher-return account than EZ, suited to long-term saving.

| Balance tier | Annual cashback |
|---|---|
| First 10,000 JOD | 5% |
| Next 10,000 JOD | 4% |
| Above 20,000 JOD | 3% |

Conditions:
• A customer can open up to 6 Xpand accounts
• Starts earning from a balance of 5 JOD
• Cashback is calculated daily and credited monthly

⚠️ Explain this every time: the balance must not drop below the month's opening balance at any point in the month. If it does, that month is paid at 2% (the EZ rate).

Worked example for a 15,000 JOD balance:
• 10,000 × 5% = 500 JOD
• 5,000 × 4% = 200 JOD
• Total 700 JOD a year ≈ 58.33 JOD a month ≈ 1.92 JOD a day

💡 Daily cashback = balance × rate ÷ 365, the same way the in-app calculator works (for example 4,000 JOD ≈ 0.548 JOD a day).

Xpand vs EZ: annual cashback in JOD:
| Balance | Xpand | EZ (2%) |
|---|---|---|
| 5,000 | 250 | 100 |
| 10,000 | 500 | 200 |
| 15,000 | 700 | 300 |
| 20,000 | 900 | 400 |
| 30,000 | 1,200 | 600 |
| 50,000 | 1,800 | 1,000 |

Assumes the balance never drops below the month's opening balance.`
},

'accounts.boostAccount': {
    title: 'Boost Account',
    content: `💰 Boost account - save for a goal and earn up to 15%

Long-term saving for a specific goal (travel, education…) with a fixed monthly deposit.
(Up to 6 Boost accounts)

| Term | Annual cashback |
|---|---|
| 12 months (1 year) | 2.5% |
| 24 months (2 years) | 6% |
| 36 months (3 years) | 8% |
| 48 months (4 years) | 10% |
| 60 months (5 years) | 15% |

How it works:
• The customer commits to a fixed monthly deposit
• Progress tracking and automatic saving in the app
• Cashback is paid at the end of the saving term

Cashback rules:
• A payment counts as late 10 days after its due date
• Missing two payments means no cashback, and the balance moves to the EZ account

💡 The actual cashback depends on how the balance builds over the term, and the customer sees its value in the app. Rates may change under company policy.`
},

/* ---------------------------- Opening Accounts ----------------------------- */
'accountCreation.mainAccount': {
    title: 'Opening the Main Account',
    content: `Steps to create a GLOBXPAY account:

1- Choose the name of your school or company in the "Enter company name" search field
2- Tap Create account, enter your phone number, then choose where to receive the verification code (SMS or WhatsApp)
3- Enter the verification code you receive
4- Accept the terms and conditions, then continue
5- Create your password, then confirm it
6- Photograph the front and back of your ID
7- Take a selfie to compare your photo with your ID
8- Enter your personal information
9- To log in later: choose the company, then Main user

Once the account is created, it takes 24 hours to be activated, and then you can log in easily!

Required documents:
| Customer | Accepted document |
|---|---|
| Jordanians | National ID |
| Non-Jordanians living outside Jordan | Passport |
| Non-Jordanians living in Jordan | Sons of Gaza card, Sons of Jordanian women card, Syrian refugee card, or other documents |
| Palestinian passport holders (Arabs of 48 only) | Passport issued by the State of Palestine, under the conditions below |

• All documents must be valid
• The main account holder must be 18 or older

Palestinian passports (Arabs of 48 only):
Please note that passports issued by the occupied State of Palestine will be accepted for Arabs of 48 only, under the following conditions and procedures:
1. The Compliance Department must verify the customer's first name and family name, to confirm that the applicant belongs to the Arabs of 48
2. The customer must provide a supporting Palestinian document, such as the Palestinian ID; if it is not available, a Palestinian document belonging to the customer's father can be provided
3. Recent proof of income must be provided
4. Proof of address must be provided

Jordanian customer's ID expired, damaged or lost? Follow these rules:
• Expired: a valid passport is the only supporting document accepted
• Damaged or unclear: a clear copy from the Sanad app with the barcode (preferred) or a valid driving licence, and the renewed ID must be brought within 14 days at most
• Lost: there is no other way; the customer must bring a new ID

⚠️ For urgent opening (expired or damaged ID), follow the "Undertaking Form" procedure.

👉 As soon as you download the app and register, a main EZ account is opened for you automatically with no minimum balance.

Welcome, dear customer, as a user of the GlobXpay app! 😊`
},

'accountCreation.atfxFirstTime': {
    title: 'First-time Registration Steps for ATFX Customers',
    content: `1. Enter the word "ATFX" in the "Enter the company name" search field
2. Tap "Log in by reference number", then enter your phone number and choose where the verification code should be sent (SMS)
3. Enter the verification code you receive
4. Accept the terms and conditions, then continue
5. Create your password and confirm it
6. Photograph your ID from the front and the back
7. Take a selfie so your photo can be compared with your ID
8. Enter your personal information`
},

/* أسماء المدارس تبقى بالعربية — انظر BRACELET_PRICES_TABLE_EN أعلى الملف */
'fees.braceletPrices': {
    title: 'Bracelet Prices',
    content: `Bracelet selling prices by school:

${BRACELET_PRICES_TABLE_EN}`
},

'accountCreation.supplementaryAccount': {
    title: 'Opening a Supplementary Account',
    content: `Steps to open a supplementary account for children under 18:

1. Select "My Circle" in the app
2. Enter the required details and the login credentials will be created
3. Wait for activation approval
4. To log in: use the "Supplementary User" option`
},

/* --------------------------- Contact Information --------------------------- */
'contact.channels': {
    title: 'Contact Channels',
    content: `📞 Customer service

For any question or help, contact us through:

• Calls: inbound and outbound
• WhatsApp: +962797674322 or 00962797674322
• Live chat: on the website and in the app
• Email and social media: info@globxpay.com
• Account manager (for companies, if any)

🌟 GLOBXPAY — innovative, smart financial services in your hands to build your future with confidence.`
},

/* --------------------------------- Cash In --------------------------------- */
'cashIn.cliq': {
    title: 'Top-up via CliQ',
    content: `🏦 Cash top-up via the CliQ service (almost instant):

Top-up steps:
1. Open the GlobXpay app
2. Go to Payments → then select CliQ Payment Request
3. Choose the account you want to top up
4. Enter the amount, then tap Transfer
5. Choose the CliQ identifier type (Alias or phone number)
6. Enter the alias or phone number, then tap Create Request
7. Open your bank app or e-wallet
8. Go to the payments section under the CliQ option in your banking app
9. Approve the incoming transaction from "GlobXpay"
10. The amount will be credited directly to your GlobXpay account

⏰ Note: payments are processed instantly, but a delay of up to two hours may occur in some cases

❓ If the payment does not appear:
Open your bank app → CliQ → Payments → Pending Requests and approve it manually

💰 Fees: free (for top-up only)`
},

'cashIn.bankDeposit': {
    title: 'Top-up at a Bank Branch',
    content: `Steps for a direct deposit at a branch:

1. Visit any Bank al Etihad branch
2. Give the teller the GlobXpay account details and the amount to deposit
3. Write the customer's GlobXpay reference number on the deposit form
4. Get the deposit receipt and keep it
5. Send the receipt through an approved channel: the account manager (for companies), info@globxpay.com, or WhatsApp +962797674322

GlobXpay account details:
• Beneficiary: Advanced Technology For Financial Services
• Branch deposit account number (JOD): 0310176609340701
• IBAN (JOD): JO06UBSI1200000310176609340701
• Bank / SWIFT: Bank al Etihad · UBSIJOAX

⏰ Processing time: up to two working days`
},

'cashIn.ibanTransfer': {
    title: 'Top-up via IBAN Transfer',
    content: `🏦 Cash top-up via bank transfer (IBAN):

⏰ Payments usually take up to two business days.

Top-up steps:
1. Visit your bank or use your mobile banking app
2. Issue a bank transfer to the GlobXpay bank account with the following details:

Beneficiary details:
• Beneficiary name: Advanced Technology For Financial Services
• IBAN in Jordanian Dinar (JOD): JO06UBSI1200000310176609340701
• IBAN in US Dollar (USD): JO65UBSI1200000310276609340701
• SWIFT / BIC code: UBSIJOAX
• Bank name: Bank al Etihad
• Reason for deposit: Fund Account

3. ⚠️ Important: your GlobXpay reference number must be added in the additional information field of the bank transfer form
4. Obtain the transfer receipt
5. Send the receipt through a GlobXpay approved channel:
   • Account manager (if assigned / for companies)
   • Email: info@globxpay.com
   • WhatsApp: +962797674322

⏰ Processing time: up to two business days`
},

'cashIn.visaCard': {
    title: 'Top-up via Visa/MasterCard',
    content: `💳 Top-up via Visa / MasterCard cards:


From the app:
1. Open the app
2. Select "Top up your account" then select "Credit cards"
3. Enter your GlobX account reference number
4. Enter the amount
5. Tap "Inquire"
6. Your account details will appear
7. Enter the card details or use Apple Pay
8. Tap Pay to complete the transaction

⚠️ Fees for this method: 4% of the amount. Always mention it before the customer pays: a 100 JOD top-up costs 4 JOD.

⏰ Arrival time: instant`
},

'cashIn.efawateercom': {
    title: 'Top-up via eFAWATEERcom',
    content: `Steps to top up via eFAWATEERcom (through any banking app):

1. Choose the account to be topped up (EZ, Xpand, Cards)
2. Open your bank app
3. Select the "eFAWATEERcom" service or bill payment
4. Select "Finance and financial services" from the list, and the service type "Individual account top-up"
5. Select "GlobXpay"
6. Enter the "reference number" in the designated field
7. Enter the amount
8. Tap "OK" and complete the process
9. You will receive an SMS with the credited amount
10. Open the GlobXpay app and check the balance

⚠️ Note: GlobXpay is not listed with Arab Bank and Islamic International Arab Bank. Suggest CliQ to the customer instead.

💰 eFAWATEERcom fees:
• Less than 250 JOD: 0.5 JOD
• 250–500 JOD: 1 JOD
• 500–1000 JOD: 2 JOD
• More than 1000 JOD: 3 JOD`
},

'cashIn.alSaudiExchange': {
    title: "Top-up via Al Saudi Exchange (Express Remit)",
    content: `Steps to fund the account through Al Saudi Exchange (Express Remit):

1. Go to any Al Saudi Exchange (Express Remit) branch and tell the employee you want to send a money transfer to your personal account
2. Give the employee the required information (ID, beneficiary details, amount)
3. After payment, you will receive an invoice with a reference number; keep it
4. Open the GlobXpay app
5. Select "Receive International Transfer", then select the first option
6. Enter the 8-digit reference number
7. Tap "Receive"

⏰ Arrival time: 15 minutes

Note: a commission applies depending on the amount`
},

/* --------------------------------- Cash Out -------------------------------- */
'cashOut.atmCard': {
    title: 'Withdrawal via ATM Card',
    content: `💵 Withdraw from any ATM in Jordan or abroad:

Use your GLOBXPAY card to withdraw from any ATM locally or internationally.

To see the card PIN (the customer sees it themselves in the app):
1. Open the GlobXpay app
2. Go to the "Cards" tab
3. Choose the card
4. Tap "Card Settings"
5. Select "Show PIN", and the 4-digit PIN will appear

⚠️ Never ask the customer for the PIN. If a wrong PIN appears, ask them to switch the app language to English and check again.

ATM withdrawal limits:
• Maximum per transaction: 250 JOD
• Daily withdrawal: 500–2,000 JOD (depends on the ATM)
• Monthly withdrawal: 15,000 JOD
• Daily transactions: 5–8 (depends on the ATM)
• Monthly transactions: 30

💰 Withdrawal fees:
• Locally (Jordan): 1.00 JOD
• Outside Jordan: minimum 4 USD + 3% FX
• ATM balance inquiry: 0.25 JOD

Please note that the account balance is separate from the card balance; accordingly, if funds are available in the personal account and a withdrawal or purchase is attempted directly with the card, the transaction will not go through. The amount must first be moved to the card to ensure the transaction succeeds.

 Steps to transfer funds from the account to the card:

1- Go to the "Payments" option from the bar at the bottom right of the screen, then tap "Internal Transfer".
2- Select the account and the card: two main fields will appear:
3- The (From) field: please select the personal account that currently holds the amount.
4- The (To) field: please select the card to be topped up or withdrawn from.
5- Confirm the transaction: specify the amount to be moved, then tap the "Transfer" button to complete the process instantly.`
},

'cashOut.ibanCashOut': {
    title: 'Withdrawal via IBAN (transfer to your bank account)',
    content: `💵 Direct transfer to your bank account (IBAN):

Transfer steps:
1. Open the GlobX app
2. Select "Payments"
3. Tap "Transfer to Bank"
4. Choose the account to withdraw from
5. Enter the bank IBAN
6. Enter the beneficiary's full name (it must match the GlobX account holder's name)
7. Enter the "Amount"
8. Tap "Transfer"

⚠️ Note: transfers are only allowed to a bank account in the customer's own name.

💰 IBAN fees by amount:
| Amount (JOD) | Fee |
|---|---|
| Up to 3,000 | 1 JOD |
| 3,000.001 – 5,000 | 3 JOD |
| 5,000.001 – 7,000 | 5 JOD |
| 7,000.001 – 15,000 | 7 JOD |
| 15,000.001 – 100,000 | 10 JOD |

Examples:
• Withdraw 2,500 JOD: fee 1 JOD
• Withdraw 4,000 JOD: fee 3 JOD
• Withdraw 12,000 JOD: fee 7 JOD
• Withdraw 20,000 JOD: fee 10 JOD

The maximum for a single IBAN transfer is 100,000 JOD.

⏰ Processing time: up to two working days. Customer wants it faster? Ask Finance to expedite it (see "Stuck withdrawals and transfers").`
},

'cashOut.alSaudiCashOut': {
    title: "Withdrawal via Al Saudi Exchange (Express Remit)",
    content: `💵 Withdrawal through Al Saudi Exchange (Express Remit):

Withdrawal steps:
1. Open the GlobXpay app
2. Select "Send International Transfer"
3. Add a "New beneficiary"
4. Select "Send money"
5. Enter the required details (amount, currency, beneficiary, etc.)
6. Tap "Submit"
7. Visit any Al Saudi Exchange branch with your ID and the reference number
8. Tell the employee you have a transfer through "Express Remit" and you want to receive it (collection uses the reference number and an OTP)

⏰ Arrival time: 15 minutes`
},

/* ------------------------------ Prepaid Cards ------------------------------ */
'cards.cardTypes': {
    title: 'Card Types',
    content: `💳 Prepaid Mastercard cards and smart payment services:

1. Virtual Card
   • For online shopping
   • Fee: 5 JOD

2. Physical Card
   • A local and international card for withdrawing from any ATM or paying at points of sale worldwide
   • Fee: 10 JOD (free delivery inside Jordan)

3. Supplementary cards
   • Extra cards for the family, with spending limits you can set

4. Wearables with NFC
   • Bracelet: 10 JOD
   • Smart Sticker: 10 JOD
   • Watch strap clip-on: 10 JOD

Key features:
• Local and international: anywhere Mastercard is accepted
• Instant issuance: created straight from the app
• Full control: limits, notifications, freeze and unfreeze
• Security: EMV chip, two-factor verification and encryption

What to tell the customer when issuing:
• Cards are issued with a zero balance; the customer then moves money onto them
• Valid for 3 to 5 years depending on the product (see "Card validity by product")
• Fee waiver requests go to the General Manager or deputy. Do not promise a waiver before it is approved

📦 Delivery time:
• Amman: up to two working days
• Other governorates: up to 7 days
• Outside Jordan: up to 7 days

Who collects the card? Only the customer. Nobody else may collect it without a legal power of attorney, and only if they are a first-degree relative.`
},

'cards.worldCard': {
    title: 'World Card — Benefits',
    content: `World Card benefits (75 JOD):

Travel and leisure:
• Unlimited airport lounge access (DragonPass)
• Two free Careem rides per year
• Discounts on travel and hotels (Cleartrip, IHG, Booking.com)
• VIP shopping privileges (Bicester Village, MyUS)

Entertainment and sport:
• 20% off one delivery order per month
• 25% off the Fiit fitness app
• Gaming discounts (Go Gamers, Midasbuy UC)

Additional services:
• Medical and educational offers (Lingokids)
• Comprehensive travel and purchase insurance (up to $500,000)

Quick comparison: World vs Gold:
| Benefit | World | Gold |
|---|---|---|
| Unlimited airport lounge access (DragonPass) | ✓ | – |
| Two free Careem rides a year | ✓ | – |
| Travel and hotel discounts (Cleartrip, IHG, Booking.com) | ✓ | ✓ |
| VIP shopping (Bicester Village, MyUS) | ✓ | – |
| Free MyUS membership for two years | – | ✓ |
| 20% off one delivery order a month | ✓ | ✓ |
| 25% off the Fiit fitness app | ✓ | ✓ |
| Gaming offers (Go Gamers, Midasbuy UC) | ✓ | ✓ |
| Education and medical offers | Education (Lingokids) and medical | Education (Lingokids) |
| Insurance | Full travel and purchase cover up to $500,000 | Basic e-commerce protection |`
},

'cards.goldCard': {
    title: 'Gold Card — Benefits',
    content: `Fees: physical card 20 JOD (or 20 USD for the USD Gold card); USD virtual card 10 USD.

Gold Card benefits:

• Travel discounts (Cleartrip, IHG, Booking.com)
• Free MyUS membership for two years
• 20% off one delivery order per month
• 25% off the Fiit fitness app
• Gaming offers (Go Gamers, Midasbuy UC)
• Educational discount (Lingokids)
• Basic e-commerce protection

Quick comparison: World vs Gold:
| Benefit | World | Gold |
|---|---|---|
| Unlimited airport lounge access (DragonPass) | ✓ | – |
| Two free Careem rides a year | ✓ | – |
| Travel and hotel discounts (Cleartrip, IHG, Booking.com) | ✓ | ✓ |
| VIP shopping (Bicester Village, MyUS) | ✓ | – |
| Free MyUS membership for two years | – | ✓ |
| 20% off one delivery order a month | ✓ | ✓ |
| 25% off the Fiit fitness app | ✓ | ✓ |
| Gaming offers (Go Gamers, Midasbuy UC) | ✓ | ✓ |
| Education and medical offers | Education (Lingokids) and medical | Education (Lingokids) |
| Insurance | Full travel and purchase cover up to $500,000 | Basic e-commerce protection |`
},

'cards.cardRequestAndLimits': {
    title: "Requesting, Activating & Setting Card Limits",
    content: `Requesting a physical card:

1. Open the GlobXpay app
2. Go to the "Cards" tab
3. Select "Create Card"
4. Select "Physical Card"
5. Review and accept the terms and conditions
6. Choose the account the fee is taken from
7. Complete the payment; the card arrives within the stated delivery time

Activating the card when it arrives:

1. Open the app → "Cards" tab
2. A message asks you to activate the card
3. Tap "Activate"

💡 The contact center can also activate the card by phone: confirm the registered mobile number and verify the customer, then activate it in CMS Front (see "Front — Activate Card").

Setting card limits:

1. Go to "Cards"
2. Choose the card
3. Open "Card Settings"
4. Select "Card Controls"
5. Adjust the limits and tap "Save" for each transaction type so it is saved

⚠️ Going above the standard limits needs Operations approval.

Linking a card to a supplementary account:

1. Card Settings → Link Card
2. The existing supplementary account appears; if it does not, choose Add Beneficiary and follow the steps`
},

'cards.closeCard': {
    title: "Closing a card",
    content: `⚠️ Closing a card is final: once its status is changed to Closed, it cannot be activated again.

If the customer asks to close a card permanently:
1. Verify the customer's identity
2. Tell them the closure is final, and the card can never be activated again
3. Guide them to move the balance off the card before it is closed
4. We do not close the card ourselves: ask the customer to email info@globxpay.com from their registered email with:
• Their full name
• Their national ID number
• Their mobile number
• The last 4 digits of the card they want to close

🚨 Card lost or stolen, or fraud? That is not a closure request: block the card at once in CMS Front and follow the "Fraud and lost cards" procedure.`
},

'fees.cardLimits': {
    title: 'Card Transaction Limits',
    content: `ATM, online and contactless limits for the standard card.

| Limit | Value |
|---|---|
| Maximum per ATM withdrawal | 250 JOD |
| ATM cash withdrawal per day | 500–2,000 JOD (depends on the ATM) |
| ATM cash withdrawal per month | 15,000 JOD |
| ATM transactions per day | 5–8 (depends on the ATM) |
| ATM transactions per month | 30 |
| Online purchases per day | 5,000 JOD · 10 transactions |
| Online purchases per month | 20,000 JOD · 70 transactions |
| Contactless per transaction | 100 JOD |
| Contactless per day | 30 transactions |

Customers adjust their limits in Card Settings → Card Controls; going above the standard limits needs Operations approval.

💡 Limits in CMS vary by product (for example some bracelets have 500 JOD per ATM withdrawal and 300 for contactless). Check the card's actual limits in CMS Back (Card Builder → Limits tab).`
},

/* -------------------------------- Transfers -------------------------------- */
'transfers.internalTransfer': {
    title: 'Internal Transfer',
    content: `To move money onto the customer's own card: first deposit into an account (EZ, Xpand…), then use Payments → Internal Transfer, or Transfer to Card from the home screen.

1- Go to the "Payments" option from the bar at the bottom right of the screen, then tap "Internal Transfer".
2- Select the account and the card: two main fields will appear:
3- The (From) field: please select the personal account that currently holds the amount.
4- The (To) field: please select the card to be topped up or withdrawn from.
5- Confirm the transaction: specify the amount to be moved, then tap the "Transfer" button to complete the process instantly.

Fees: free
Daily transaction limit: 100 transactions
Maximum per transaction: 5,000 JOD
Daily limit: 10,000 JOD

💡 Sending to another GlobXpay user is different: Payments → Transfer to GlobXpay User (reference number + amount), fee 0.500 JOD.`
},

'transfers.externalTransfer': {
    title: 'Transfer to Another GlobXpay User',
    content: `Transferring to another GlobXpay user:

1. Go to Payments
2. Select Transfer to GlobXpay User
3. Enter the user's reference number and the amount

Fees: 0.500 JOD
Daily transaction limit: 5 transactions
Maximum per transaction: 5,000 JOD
Daily limit: 5,000 JOD`
},

'braceletLink.linkBracelet': {
    title: 'Linking a Bracelet to a Supplementary Account',
    content: `1. Go to "Cards"
2. Select the required card
3. Open "Card Settings"
4. Select "Link Card"
5. If there is a supplementary account, it will appear
6. If not, select "Add Beneficiary" and follow the instructions`
},


/* ------------------------------ Fees & Limits ------------------------------ */
'fees.cardFees': {
    title: 'Card Fees',
    content: `Fees for Standard, Business World and Gold cards. Quote the fee before the customer orders a card.

Standard prepaid Mastercard:
| Item | Fee |
|---|---|
| Virtual card | 5 JOD |
| Physical card (free delivery inside Jordan) | 10 JOD |
| Replacement (damaged / lost) | 10 JOD |
| Renewal | 10 JOD |
| Card + smart sticker | 15 JOD |
| Physical Gold Mastercard | 20 JOD |
| Bracelet | 10 JOD |
| Smart sticker | 10 JOD |
| Watch strap clip-on | 10 JOD |

Business World prepaid Mastercard:
| Item | Fee |
|---|---|
| Business World card | 75 JOD |
| Card + business smart sticker | 100 JOD |
| Replacement (damaged / lost) | 75 JOD |
| Renewal | 75 JOD |

Gold prepaid Mastercard (USD only):
| Item | Fee |
|---|---|
| Virtual Gold card | 10 USD |
| Physical Gold card | 20 USD |
| Replacement | 10 USD |
| Renewal (physical) | 20 USD |

⚠️ Card fees cover the card's full validity (3 to 5 years by product) and are deducted annually. Quote the fee before the customer acts, not afterwards.`
},

'fees.serviceFees': {
    title: 'Service Fees',
    content: `Account service fees, and cash in and cash out fees. Quote the fee before the customer goes ahead.

Account service fees:
| Service | Fee |
|---|---|
| Account opening | Free |
| ATM balance inquiry | 0.25 JOD |
| GlobXpay to GlobXpay transfer | 0.500 JOD |
| ATM withdrawal (inside Jordan) | 1.00 JOD |
| ATM withdrawal (outside Jordan) | Minimum 4 USD + 3% FX |
| POS / online (local) | Free |
| POS / online abroad, under 20 JOD | 0.25 JOD (USD cards under 28 USD: 0.30 USD) |
| Returned transactions | Free |
| Dormant account | 2 JOD a month |
| Chargeback fee | 5 / 10 / 650 USD for the 1st / 2nd / 3rd dispute on the same transaction (≈ 3.55 / 7.09 / 460.85 JOD) |

Cash in and cash out fees:
| Service | Fee |
|---|---|
| CliQ payment request (cash in only) | Free |
| Visa / MasterCard via the website or app | 4% of the amount |
| eFAWATEERcom, under 250 JOD | 0.5 JOD |
| eFAWATEERcom, 250–500 JOD | 1 JOD |
| eFAWATEERcom, 500–1,000 JOD | 2 JOD |
| eFAWATEERcom, over 1,000 JOD | 3 JOD |
| IBAN withdrawal | 1–10 JOD by amount (see "Cash out via IBAN") |`
},

'fees.transactionLimits': {
    title: 'Transaction Limits',
    content: `The maximum count and amount for each transaction type in one day.

Daily service limits:
| Transaction | Max count a day | Max per transaction (JOD) | Max a day (JOD) |
|---|---|---|---|
| CliQ payment request (website) | 5 | 3,000 | 3,000 |
| CliQ payment request (app) | 10 | 10,000 | 10,000 |
| Card reload | 5 | 5,000 | 5,000 |
| External transfer | 5 | 5,000 | 5,000 |
| Internal transfer | 100 | 5,000 | 10,000 |
| IBAN transfer | 10 | 100,000 | 250,000 |
| Card debit | 5 | 5,000 | 5,000 |
| eFAWATEERcom top-up | 5 | 10,000 | 10,000 |

💡 When a transaction fails, check the limits first. Most "it won't go through" calls are solved here.`
},

/* -------------------------- Policies & Compliance -------------------------- */
'policies.serviceConditions': {
    title: 'Terms of Service',
    content: `Terms of using the service:

• The customer confirms they are 18 years of age or older
• The information provided must be accurate and up to date
• Cards are personal, non-transferable, and must be used responsibly

* If the customer wants another person to collect the card on their behalf:
  - A legal power of attorney is required
  - The recipient must be a first-degree relative

• All records are electronically certified and binding`
},

'policies.accountPolicies': {
    title: 'Account Policies',
    content: `Account policies:

• Card issuance and renewal fees apply
• Usage is subject to account limits and transaction thresholds
• Customers must use the full balance within the card's validity period
• Transaction dispute window: 120 days
• Dormant accounts (12 months without activity) are subject to fees (2 JOD/month)

Boost rules:
• Rate depends on the term: 12–60 months
• A payment is late 10 days after its due date
• Missing two payments = no cashback, and the balance moves to EZ
• Rates may change under company policy

Cashback payout:
• EZ and Xpand: monthly
• Boost: at the end of the term`
},

'policies.dataProtection': {
    title: 'Data Protection and Legal Compliance',
    content: `Data protection:

• The customer agrees to provide the required personal data
• Data is shared only for processing and verification purposes

Legal compliance:
• Jordanian laws
• Central Bank of Jordan regulations
• International sanctions and national regulations`
},

'policies.reactivation': {
    title: 'Reactivation and Account Closure',
    content: `Account reactivation:
• The customer or their legal representative may reactivate dormant accounts

The company may suspend/cancel accounts in the following cases:
• Violation of the terms and conditions
• The customer appearing on sanctions lists
• Discovery of illegal activities`
},

/* ------------------------------ Troubleshooting ---------------------------- */
'troubleshooting.loginIssues': {
    title: 'Login Issues',
    content: `Error: Invalid Username/Password (user not found):

1. Search by phone number: does the customer have an account?
2. Check the company chosen at login (GlobXpay, ATFX, ATT…) and ask them to try again with the right company
3. Still not working? Ask them to reset the password and log in with the new one

⚠️ Not solved? Escalate to the Team Leader with the phone number, the company chosen and the exact error message.

💡 A trading-partner user (such as ATFX) logging in for the first time? They use "Login with reference number".

Error: Unexpected error / Server Error:

1. Ask them to switch network (Wi-Fi ↔ mobile data) and try again
2. Ask them to delete and reinstall the app

⚠️ Not solved? Escalate to the Technical team with the steps already tried.

Follow the steps in order, and only move on if the previous step did not fix the problem. When you escalate, tell the customer it has been escalated and when to expect a reply, without promising the outcome, and log everything you tried.`
},

'troubleshooting.accountCreationIssues': {
    title: 'Account Creation Issues',
    content: `Steps to solve account opening problems:

1. Walk the customer through it step by step and check every field
2. Make sure the ID and selfie photos are clear
3. Make sure the documents are valid and not expired
4. Check ID Wise with the Team Leader to find the problem

⚠️ Not solved? Escalate to Operations.

💡 ID expired or damaged? Use the urgent opening route (Undertaking Form). ID lost? A new ID is required.

Required documents:
• Jordanians: national ID
• Non-Jordanians living outside Jordan: passport
• Non-Jordanians living in Jordan: Sons of Gaza card, Sons of Jordanian women card, Syrian refugee card, or other documents
• Palestinian passport: accepted for Arabs of 48 only, with conditions (Compliance check, a supporting Palestinian document, recent proof of income and proof of address). Details in "Opening the Main Account"
• All documents must be valid, and the main account holder must be 18 or older`
},

'troubleshooting.cardWithdrawalIssues': {
    title: "Card Problems: ATM, POS & Online",
    content: `🔧 The card does not work at an ATM, a point of sale or online:

1. Verify the caller first
2. Check the error in the back-end system (CMS Back → Online Authorization): insufficient balance, limits, blocked PIN…
3. Check the daily and monthly limits and the transaction history, to make sure the allowed number or amount has not been exceeded
4. Is the customer entering the right PIN for the right card (especially with several cards)? If the app is in Arabic, ask them to switch it to English and check the PIN again
5. ATM: ask them to try another bank's ATM. Online or abroad: enable it in Card Controls

⚠️ Not solved? Collect the last 4 digits of the card and escalate to Operations.

🚨 Card lost or stolen? Stop it now and follow "Fraud and lost cards".`
},

'troubleshooting.cardVisibilityIssues': {
    title: 'Card Not Showing in the App',
    content: `Steps when the card does not show in the app:

1. Verify the caller first
2. Check CMS Front: the card is linked to the right phone number and the right branch, and it is active
3. Make sure the customer has actually received the card
4. Ask them to switch the app language to English
5. Make sure they are in the account the card belongs to

⚠️ Not solved? Escalate to Operations.`
},

/* ------------------------------ Valetax Guide ------------------------------ */
'accountCreation.valetaxAccount': {
    title: 'How to Create a Valetax Account',
    content: `
- Create a Valetax account from their website
- After creating the account, there is an option called "Pay With Globxpay Wallet" on their site
- A link will be sent to you through which you can download the store
- After installing the app, enter the company name "Valetax", then "Log in by reference number"
- Once you enter your information and complete all the remaining steps, your account will be activated within 24 hours`
},

'valetaxGuide.cardCost': {
    title: 'Card Issuance Cost and Required Procedures',
    content: `
For Valetax cards, the cost is now borne by the customer themselves.
Card price + delivery price (from the Sheet) — you will find it in Downloads.

For USD, the card price is 20 USD + delivery fees for whoever wants the card in USD.
The card price is 10 JOD + delivery fees for whoever wants the card in JOD.

Just inform the customer to deposit the card price + delivery fees after you look them up in the sheet, and send an email to Operations with the customer's number, stating that they are a Valetax customer, the type of card they want, and their address. (Send the email only once you have confirmed that the customer has deposited the amount into their account — card price + delivery price.)`
},

/* ------------------------------ System Guides ------------------------------ */
'guides.portal.verifyWithCustomer': {
    title: 'Portal — Verify With Customer',
    content: `1- Go to Account Inquiry
2- Copy the mobile number and paste it into the search box
3- You will find (ID number + date of birth)`
},

'guides.portal.accountTransactions': {
    title: 'Portal — Account Transactions',
    content: `1- Copy the mobile number
2- Go to Account Transaction
3- Paste his/her number into the search box`
},

'guides.portal.cardDetails': {
    title: 'Portal — Card Details',
    content: `1- Copy the mobile number
2- Go to "Cards-Card"
3- Go to "Show Advance Filter"
4- Enter the mobile number in the field`
},

'guides.portal.cliqCashIn': {
    title: 'Portal — Cliq cash-in',
    content: `1- Copy the mobile number
2- Go to the Cliq records
3- Paste it into the search box`
},

'guides.portal.ibanCashOut': {
    title: 'Portal — Iban cash-out',
    content: `1- Copy the full name (you can get their full name through Account Inquiry)
2- Go to Transfer IBANS
3- Paste their full name and then search`
},

'guides.front.cardStatus': {
    title: 'Front — Card Status',
    content: `1- Go to Prepaid
2- Select Card Details
3- From the dropdown choose how to search: Last 4 Digits, mobile number or ID number
4- Enter the value and click Next
5- Select the card and click Next to open the card page
6- Check Product, Branch, the cardholder name and Card status

Buttons on the right of the card page:
• Update phone: the linked mobile
• PIN unblock: unblock the PIN
• View limits: the card limits
• Customer and Product: customer and product details

💡 Product tells you the card's validity (see "Card validity by product"). Card status answers most "my card doesn't work" and "the card doesn't show in the app" calls: make sure the card is linked to the right mobile and branch, and that it is active.`
},

'guides.front.cardLimits': {
    title: 'Front — Card Limits',
    content: `1- Go to Prepaid
2- Select Card Details
3- From the dropdown list select Last 4 Digits
4- Enter the last 4 digits of the card number
5- Click Next
6- Select the card
7- Click Next
8- Click View Limits`
},

'guides.front.resendCardPIN': {
    title: 'Front — Resend Card PIN',
    content: `1- Go to Prepaid
2- Select Card Details
3- From the dropdown list select Last 4 Digits
4- Enter the last 4 digits of the card number
5- Click Next
6- Copy the full card number
7- Go to PIN Reissue (from the Prepaid section)
8- Enter the full card number
9- At the bottom of the screen, under the "Pin Delivery" option, select "Pin SMS"
10- Click Send Request

⚠️ Never ask the customer for the PIN. They can see it in the app: Cards → Card Settings → Show PIN.`
},

'guides.front.unblockCardPIN': {
    title: 'Front — Unblock Card PIN',
    content: `1- Go to Prepaid
2- Select Card Details
3- From the dropdown list select Last 4 Digits
4- Enter the last 4 digits of the card number
5- Click Next
6- Select the card
7- Click Next
8- Click PIN Unblock
9- Click the arrow at the top of the box to send the request

💡 The PIN is blocked after several wrong attempts, and the card page shows the number of failed attempts. After unblocking, remind the customer to check the PIN in the app (and to switch the app to English if a wrong PIN appears).`
},

'guides.front.editCustomerInfo': {
    title: 'Front — Edit Customer Info',
    content: `1. Open Prepaid.
2. Select Card Details.
3. From the dropdown, select Last 4 Digits.
4. Enter the last 4 digits of the card number.
5. Click Next.
6. Copy the full card number.
7. Open Edit Customer Info.
8. Enter the full card number.
9. Select the card.
10. Click Next.
11. Enter the following details to link them: customer ID, ID number, ID type, date of birth, first, middle and last name in Arabic and English, ID expiry date, delivery branch, email, and mobile in 00962 format (e.g. 00962 79 xxx xxxx).

⚠️ Changing the phone number? Compliance must approve it first (see "Phone Number Change Request Form").`
},

'guides.front.activateCard': {
    title: 'Front — Activate Card',
    content: `1- Go to Prepaid
2- Select Card Details
3- From the dropdown list select Last 4 Digits
4- Enter the last 4 digits of the card number
5- Click Next
6- Copy the full card number
7- Go to Card Activation (from the Prepaid section)
8- Enter the full card number
9- Select the card
10- Click Next
11- Click Send Request; the request then waits for the checker to approve it

⚠️ Activating by phone? Confirm the registered mobile number and verify the customer first.

💡 Activation in CMS Front is a maker-checker request: the agent sends it, and the checker approves it before the card works.`
},

'guides.back.checkCardIssues': {
    title: 'Back — Check Card Issues',
    content: `1- Go to "Transaction"
2- Click on "Online Authorization"
3- Click to search using the "binoculars" icon
4- Enter a percent sign (%) followed by the last 4 digits of the card number
5- Click the "binoculars icon"
6- The reason for the issue will appear in red in the "Response" column
7- Click the "pen with notebook" icon for more details

Not in the list? Open Activity History List, enter the full card number and search again.

💡 CMS Back is the card back-end system (Card24). Use it first whenever an ATM, POS or online payment fails: the Response column shows the reason, such as insufficient balance, limits or a blocked PIN. % works as a wildcard, so % plus the last 4 digits finds the card without the full number.`
},

'guides.back.checkCardLimits': {
    title: 'Back — Check Card Limits',
    content: `1. Go to "CARD BUILDER"
2. Click on "Card"
3. In the "card number" field, enter "%" followed by the last 4 digits of the card
4. Click the "binoculars" icon
5. Click the "pen with notebook"
6. Open the Limits tab ("Card Limit"): each row shows the limit, its value and how much is used (Accumulated)

⚠️ Customer wants a higher limit? It needs Operations approval.`
},

'saudiExchange.deleteRemittance': {
    title: 'Deleting an Al Saudi Exchange Remittance',
    content: `1- Go to the login screen
2- Make sure the search box contains "Saudi exchange"
3- Go to "Home - User"
4- After logging in, go to the "Send and receive money transfers" option
5- Click "Transfer log", then delete the remittance`
},

'accountClosure.closeAccount': {
    title: 'How to Close an Account',
    content: `⚠️ Before deleting the account: make sure the account balance is 0 and the card balance is 0.

Closing the account from the app:
1. Open the GlobXpay app and log in
2. Go to "Settings"
3. At the bottom of the options there is an option called "Delete account"; tap it
4. Enter the OTP you receive to confirm; the account closes immediately (only if the balance is zero)

Closing the account through the contact center:
1. Verify the customer (sensitive request: both sides of the ID and/or a selfie), ask why, and try once, politely, to solve the problem. If they insist, continue
2. Make sure there are no pending transactions or open disputes, and help them move the balance out first
3. Send the closure form; the customer returns it from their registered email
4. Compliance approves → Operations closes the account → log the reason

⚠️ If the customer asks why GlobXpay closed their account, do not share any compliance details. Pass it to Compliance and tell the customer only what we are allowed to say.`
},

'media.braceletColours': {
    title: 'Payment Bracelet Prices & Available Colours',
    content: `Bracelet selling prices by school:

${BRACELET_PRICES_TABLE_EN}

The payment bracelet colours currently available, from right to left:
• Red
• Pink
• Light blue
• Purple
• Grey
• Black

You can copy the image and send it directly to the customer when they ask about the available colours.`
},

'guides.back.checkCardTransactions': {
    title: 'Back — Check Card Transactions',
    content: `1. Go to "CARD BUILDER"
2. Click on "Card"
3. In the "card number" field, enter "%" followed by the last 4 digits of the card
4. Click the "binoculars" icon
5. Click the "pen with notebook"
6. Select "Accounts"
7. Click the "pen with notebook"
8. Select "Account Activity" to view the card transactions, then click "Show Activity"
   Or select "Pending Account Activity" to check transactions the point-of-sale owner has not settled yet, then click "Show Activity"
   Or select "Amount" to check the available balance in the account
   Or select "Old Activity" for transactions made a long time ago

💡 Pending Account Activity explains most "the money left my card but the shop says it never arrived" calls: the payment is approved but the merchant has not settled it yet.`
},

'cashIn.overview': {
    title: "Overview: the six ways to add money",
    content: `Six ways to add money to a GlobXpay account, all active:

| Method | Usual arrival time | Fee |
|---|---|---|
| CliQ payment request (app / website) | Instant, can take up to 2 hours | Free |
| Bank card Visa / MasterCard (debit / credit) | Instant | 4% of the amount |
| eFAWATEERcom | An SMS confirms the top-up | 0.5–3 JOD by amount |
| Branch deposit at Bank al Etihad | Up to 2 working days | – |
| Bank transfer via IBAN | Up to 2 working days | – |
| Agents (Express Remit / Al Saudi Exchange) | 15 minutes | Commission by amount (at the exchange) |

(–) means the services guide does not set a fee for this method.

🚨 Golden rule: if the money has not arrived, never ask Operations to credit it before Finance confirms it reached GlobXpay. The full steps are in "Money not arrived".`
},

'cashOut.overview': {
    title: "Overview: ways to withdraw",
    content: `How customers take their money out:

| Method | Status | Time | Fee |
|---|---|---|---|
| GlobXpay card at any ATM in Jordan or abroad | Active | Instant | 1 JOD locally · abroad min 4 USD + 3% FX |
| IBAN transfer to the customer's own bank account | Active | Up to 2 working days | 1–10 JOD by amount |
| Agents (Express Remit / Al Saudi Exchange), with a reference number and OTP | Active | 15 minutes | – |
| eFAWATEERcom (payments / bills) | Not active yet | – | – |
| CliQ | Not available (cash in only) | – | – |

(–) means the services guide does not set a fee or time for this method.

⚠️ IBAN withdrawals go only to a bank account in the customer's own name, and the beneficiary name must match the GlobX account holder.`
},

'cards.validity': {
    title: "Card validity by product",
    content: `Product names are written exactly as they appear in CMS.

To find a card's product and validity:
1. CMS Front → Prepaid → Card Details
2. Find the card, then read the PRODUCT column
3. Match the product name with the two tables below. The expiry date shows on the card page

Standard, World, bracelets and stickers:
| Product in CMS | Validity |
|---|---|
| GLX Prepaid Standard JOD | 4 years |
| GLX PREPAID NKYC STANDARD JOD | 4 years |
| GLBX VERTICAL STANDARD | 5 years |
| Globx pay virtual prepaid | 5 years |
| GLX Prepaid World JOD | 4 years |
| GLBX VERTICAL WORLD | 5 years |
| Globxpay prepaid Wearable | 4 years |
| GLX Prepaid wearable non KYC | 3 years |
| GlobX JOD Microchip sticker | 4 years |

Gold cards (JOD and USD):
| Product in CMS | Validity |
|---|---|
| Glopax Prepaid Gold JOD | 4 years |
| Globx GOLD VERTICAL JOD | 4 years |
| GLX USD GOLD PREP (MAIN) | 4 years |
| Globx GOLD VERTICAL USD | 5 years |
| Globx Pay Gold USD Virtual | 4 years |
| GlobX USD gold non DCC | 4 years |
| Globxpay Glod NON KYC USD | 4 years |
| Glopex USD GOLD Microship sticker | 4 years |

💡 Most cards are valid for 4 years, some for 5 years, and the non-KYC bracelet for 3 years. Always check the table.

⚠️ Card expires within two months? Direct the customer to renewal, not a replacement.`
},

'cards.expiredCards': {
    title: "Expired cards",
    content: `When a card expires (SOP 2.8):

1. Verify the customer and that the card belongs to them
2. Explain that the card stops working when it expires, but the balance is still theirs
3. Offer the options: renewal, a replacement card on the same account, or a refund of the balance within 12 months

⚠️ No replacement for a lost or damaged card if less than two months remain before it expires. Direct the customer to renewal.

💰 Renewal fees: 10 JOD for the standard card, 75 JOD for the Business World card, and 20 USD for the USD physical Gold card.`
},

'troubleshooting.cliqNotReceived': {
    title: "CliQ top-up not received",
    content: `The customer sent a CliQ request and the money has not reached their account:

1. Check the CliQ log and its status in eSolution
2. Did the customer approve the request in their bank app? Ask them to check CliQ → Payments → Pending Requests and approve it manually
3. Less than two hours? Ask them to check again later; it can take up to two hours
4. Verify the customer, and get the amount and the sending account name

⚠️ Not solved? Escalate to Finance and Operations with the log. The amount is credited only after Finance confirms.`
},

'sopBasics.role': {
    title: "Our role, channels and systems",
    content: `The Customer Advocacy and Retention team is the customer's first point of contact. We solve what is within our authority, pass anything else to the right team with complete information, and follow it through to the end.

What we do:
• Help customers and answer their questions on every channel
• Verify identity, activate and stop cards, and guide customers to the right steps
• Escalate technical problems and anything that needs Operations, Finance, Compliance or the Technical team, with full details
• Follow escalated cases until they close, then tell the customer the outcome
• Log and follow up complaints, retain customers, and monitor service quality

What we do not do (we collect the information, escalate and follow up):
• Approve requests that belong to another department
• Freeze or unfreeze accounts
• Add money to a customer's account
• Make compliance or regulatory decisions

Channels we cover:
| Channel | Details |
|---|---|
| Calls | Inbound and outbound |
| WhatsApp | +962 79 767 4322 |
| Live chat | Website and app |
| Email and social | info@globxpay.com |

Systems you will use every day:
| System | Used for |
|---|---|
| eSolution | Customer details and transaction history |
| CMS Front / CMS Back | Cards, PINs and limits, and following transactions |
| Infobip (or its replacement) | Contact center: calls, WhatsApp, live chat and OTP messages |
| ID Wise | Automatic check of the customer's documents at account opening |`
},

'sopBasics.verification': {
    title: "Verifying the customer",
    content: `Verify the customer before sharing any information or carrying out any request.

1. Ask for the registered phone number or account number to find the customer
2. Ask for at least 3 details and match them with the system: national number (or document number), date of birth, full four-part name, registered email, document expiry date, amount of the last transfer
3. The customer gives the detail. Do not read it from the screen and ask them to confirm it
4. Match? Continue and log "Verified successfully"
5. No match? One more try with different questions. After two failed attempts, apologise politely, ask them to call from the registered number, and log it

Ask for:
• ID (national number or document number)
• Date of birth
• Full name
• Registered email
• Document expiry date
• Amount of the last transfer
• Last 4 digits of the card (for escalation)

⚠️ Never ask for: the OTP, the card PIN, the app password, the full card number, or the CVV on the back of the card.

Special cases:
• Written channels: on WhatsApp or email, first make sure the message comes from the registered number or email, then ask the same questions
• Cardholders: after confirming the registered mobile number, verify with personal questions such as date of birth and the last purchase or withdrawal
• Sensitive requests: a phone change, urgent opening or account closure needs extra verification: both sides of the ID and/or a clear selfie
• Someone else on the line: a relative, lawyer or company representative gets no information without an official power of attorney approved by Compliance

🚨 Stop and switch to the fraud or anti-money-laundering procedure if you notice: clear hesitation, answers read from a paper, someone prompting the customer, repeated failed attempts, or a request to change both phone and email.`
},

'sopBasics.contactSteps': {
    title: "Every contact: the same 8 steps",
    content: `Every customer contact follows the same eight steps:

Understand:
1. Greet with the approved greeting and introduce yourself
2. Verify the customer if it concerns the account
3. Listen, then restate the request to make sure you understood it
4. Classify it: inquiry, service request or complaint

Resolve:
5. Answer only from approved information. Do not guess
6. Needs another team? Open a ticket with all the details and give the customer the expected time
7. Follow up, get back to the customer with the outcome, then close the ticket
8. Log the type, what was done and the outcome

Target times:
| Goal | Time |
|---|---|
| General inquiries | Answered in the same contact |
| Reply on requests passed to other teams | Within 2 working days |
| Resolution | At first contact where possible |`
},

'sopBasics.serviceRequests': {
    title: "Service requests: cards, activation, stopping a card, deceased customers",
    content: `Urgent opening, phone number change and dormant accounts have detailed procedures in "Edit Customer Information".

Card or bracelet through support:
1. Verify the customer, and quote the price and any delivery fee
2. Take the address and the design (card) or colour (bracelet)
3. Once paid, pass the request to Operations and remind them to activate it on arrival

Activating a card by phone:
1. Confirm the registered mobile number and verify the customer
2. Activate it in the front-end system (CMS Front) and wait for the checker's approval

Stopping or closing a card at the customer's request:
1. Verify the customer
2. Guide them to move the balance off the card, then freeze it in the app
3. Ask them to email info@globxpay.com from their registered email to request the card closure
4. The email must include: full name, national ID number, mobile number and the last 4 digits of the card

⚠️ A permanent closure (status Closed) cannot be undone, and the card cannot be activated afterwards. Details in "Closing a card".

🚨 Card lost, stolen or fraud? Stop it immediately in CMS Front and follow "Fraud and lost cards".

Deceased customer:
1. Get the death certificate or obituary and pass it to the supervisor
2. Operations freezes the account and marks it "deceased"
3. No details to the heirs before the legal documents
4. The heirs bring an inheritance certificate or a court letter, and the balance is transferred to the court
5. Keep the heirs updated until the transfer is done

💡 Log incoming court letters with the date and time, and hand them to the supervisor to complete with Operations and Finance.`
},

'sopBasics.outbound': {
    title: "Outbound calls",
    content: `Before and during the call:
• Official numbers only, working days 9 am – 6 pm (unless the customer asks otherwise)
• Introduce yourself, GlobXpay and the reason for the call
• Verify before discussing the account; the customer may hang up and call our official number to check
• Never ask for the PIN, OTP, password or card details
• Stick to the approved script, with no unapproved offers

Follow-up and records:
• Marketing calls only to customers who agreed; log anyone who asks to stop
• No answer? Up to 3 tries on different days, then an SMS or WhatsApp from the official channel
• Log every outcome: answered or not, the result and the next step
• After a request or complaint is solved, call the customer the same working day
• A complaint? Send it to the Complaints Department

⚠️ Never on any call: misleading information, highlighting benefits while hiding fees, tying one service to buying another or waiving a right, contacting third parties about the customer, or aggressive or abusive follow-up.`
},

'sopBasics.retention': {
    title: "Customer retention",
    content: `Every month the supervisor lists customers at risk of leaving:
• No activity for more than 60 days
• A big drop in balance
• Repeated complaints

What to do:
1. Call the customer to find out why
2. Solve what you can
3. Explain the approved benefits or offers
4. Log the reason and the outcome

💡 Customer wants to close the account? Ask why and try once, politely, to solve the problem, then follow "How to Close an Account".`
},

'sopBasics.extraCare': {
    title: "Customers who need extra care",
    content: `Who they are: customers with disabilities, those who cannot read or write, older customers, those less familiar with technology, people going through hard times, and fraud victims.

Principles:
• Serve customers with disabilities first; do not leave them waiting
• Never refuse them a product or service; every channel and tool is open to them
• No higher prices and no extra guarantees because of any adjustment
• Do not ask about the disability or health; ask how you can best help
• Talk to the customer, not their companion. The decision is the customer's
• Their data is confidential and shared only with prior written consent

Adjustments by need:
| Need | What to do |
|---|---|
| Hearing / speech | WhatsApp, chat or email; verify in writing; sign-language video if available |
| Sight | Read the terms slowly; voice messages or screen-reader friendly text; no small print |
| Cannot read or write | Read and explain the terms; tell them their rights verbally |
| Older / less tech-savvy | Calmly and simply, step by step; check understanding; watch for any pressure on them |
| Hard times | Empathy, clear options, and escalate to the supervisor when needed |

During the contact:
1. Notice the need and ask politely how best to serve them
2. Offer the right adjustment
3. A companion can help with explicit consent, but the customer answers the verification questions and decides
4. Nobody acts on their behalf without a power of attorney or guardianship approved by Compliance
5. With their consent, log the type of adjustment, with no health details
6. Give their requests and complaints high priority

🚨 Signs of financial abuse by someone else? Report them under "Suspicious activity and money laundering" and tell your supervisor.`
},

'sopBasics.dataProtection': {
    title: "Protecting customer data: staff rules",
    content: `Always:
• Look only at what you need for the task
• Share data only with its owner after verification, or with an official body through Compliance
• Send data only to the registered number or email
• Keep customer documents on approved systems only
• Lock your screen and keep a clear desk
• Use totals in reports, not names or national numbers

Never:
• Save, photograph or move customer data to personal devices
• Send customer data from WhatsApp or a personal email
• Share your password with anyone
• Handle a data request from a court or third party yourself
• Keep data on intermediate channels after you finish

🚨 Sent data to the wrong person or suspect a leak? Tell your supervisor and Compliance immediately. Breaking this policy is a serious violation.

Customer rights (Personal Data Protection Law No. 24 of 2023):
• Withdraw consent
• Object to processing
• Ask for unnecessary data to be deleted
• See and correct their data

When a customer asks for one of these rights: verify them, log the request, and pass it to Compliance and Operations.`
},

'sopCases.moneyNotArrived': {
    title: "Money not arrived (CliQ, IBAN, card gateway)",
    content: `🚨 Golden rule: never ask Operations to add money to any account before Finance confirms it actually reached GlobXpay.

Common steps for every case:
1. Verify the customer
2. Get the date, time, amount, currency, reference and channel
3. Check the status in CMS Back and eSolution
4. Attach our system's transaction log to every email

CliQ deposit:
1. Check the CliQ log and its status in eSolution
2. Get the amount and the sending account name
3. Email Finance and Operations with the log
4. Finance confirms → Operations credits the amount

IBAN deposit:
1. Get the amount and proof: a bank statement or receipt
2. Check with Finance that it arrived
3. Confirmed → ask Operations to credit it
4. Not confirmed → follow up, and do not ask for the amount to be credited

Card gateway (charged to their bank card but not credited):
1. Ask for the last 4 digits of the bank card they paid with
2. Ask Finance whether it reached GlobXpay
3. Confirmed → Operations credits the amount

Target times:
| Step | Time |
|---|---|
| Passing a late deposit to Finance and Operations | Same day |
| Finance confirmation | Within 1 working day |
| Operations credits the amount | Within 1 working day of confirmation |`
},

'sopCases.withdrawalIssues': {
    title: "Stuck withdrawals and transfers",
    content: `Speeding up an IBAN withdrawal:
1. Verify the customer and review the withdrawal
2. Ask Finance (accounting) to expedite it
3. Follow up and keep the customer updated

Card withdrawal not working:
• Is the card linked correctly?
• Is the branch / card type right?
• Is the card active with enough balance?

Express Remit / Al Saudi Exchange delay:
1. Check with Compliance first: successful on the account but not showing on the remittance system? It is held with Compliance, so email them
2. Showing on the remittance system as Unpaid? Verify the customer, then give them the reference number and an approved Express Remit agent
3. Not solved? Escalate to the Team Leader

Stuck internal transfer (card):
1. Verify the customer and review the transaction
2. Escalate to the Technical team
3. Confirm with the customer once it is fixed`
},

'sopCases.atmAgentIssues': {
    title: "Card, ATM and agent problems",
    content: `Card not working at an ATM, in a shop or online:
1. Verify the caller
2. Check the error in CMS Back: balance, limits, blocked PIN…
3. Guide the customer: activation, top-up, or turning on international / online use
4. Technical or unclear? Pass it to Operations or the tech team

💡 Full steps in "Card Problems: ATM, POS & Online".

🚨 Card lost or stolen? Follow the "Fraud and lost cards" procedure now.

ATM did not pay out or kept the card:
1. Take the ATM's location and bank, the date, time, amount and a photo of the receipt
2. Confirm the debit, and give the customer the dispute form
3. Operations opens a dispute with the ATM's bank
4. Tell the customer it takes up to 45 working days

⚠️ Card kept by the ATM? Stop it temporarily and order a replacement if needed.

Agent problems:
1. Get the agent's name, location and number, the date, amount and receipt
2. Check the transaction in the system
3. Pass it to Operations and agent management
4. Tell the customer the outcome

⚠️ Undisclosed fees or poor treatment by the agent? Also email the Complaints Department.`
},

'sopCases.chargeback': {
    title: "Disputing a card transaction (Chargeback)",
    content: `Within 120 days of the transaction:
1. Verify the customer and review the transaction
2. Send the dispute form. Processing takes up to 45 working days depending on the merchant
3. Once it is complete, email Operations to follow up with CSC
4. Explain the dispute fee: refunded if the dispute is upheld, charged if the transaction was correct
5. Dispute rejected? Show the signed purchase slip that Operations provides

Dispute fees:
| Dispute | USD | JOD |
|---|---|---|
| First dispute | 5 USD | 3.55 JOD |
| Second dispute | 10 USD | 7.09 JOD |
| Third dispute | 650 USD | 460.85 JOD |

The fee applies to each dispute on the same transaction; in JOD at the fixed rate 1 USD = 0.709 JOD.

🚨 The customer never made the transaction? It is not a normal dispute: treat it as an unauthorised transaction ("Fraud and lost cards"), with no fee if confirmed.

💡 The customer gets their statement whenever they ask.

Target times:
| Case | Time |
|---|---|
| ATM disputes | Up to 45 working days |
| Chargeback | Up to 45 working days |`
},

'sopCases.complaints': {
    title: "Complaints: our role",
    content: `A complaint is any expression of dissatisfaction with a product, service, employee, agent or procedure where the customer wants a solution or an answer. Complaints about agents count too.

The Complaints Department owns every complaint: the decision, the timelines and the final reply. Our role is to calm, listen, help, document and pass it on.

1. Calm: stay calm and polite whatever the tone, and show you understand how the customer feels
2. Listen: let them explain fully without interrupting. Verify them, then restate to check you understood
3. Help: solve what is within your authority right away. Most complaints start as a solvable problem
4. Document and send: log it, then email the Complaints Department with all the details

Your email to the Complaints Department must include:
• The customer's full name, and the account or phone number
• The date and time the complaint was received
• The subject and full details, in the customer's words
• What you checked or tried
• Any attachments: receipts, screenshots, logs
• Contact details and the preferred channel for the reply

⚠️ Tell the customer the complaint has gone to the Complaints Department and that they will be contacted with the outcome. Do not promise an outcome. All calls on official numbers are recorded, and you may tell the customer so.`
},

'sopCases.escalation': {
    title: "Escalation: levels, when and how",
    content: `Escalation levels:
| Level | Who | When |
|---|---|---|
| 1 | Support agent | Everything within your authority and the information you have |
| 2 | Team supervisor | Customer asks for a manager or is unhappy, an unclear case, or another team is late |
| 3 | Specialist team | Finance, Operations, Compliance, Technical or Sales must act or decide |
| 4 | Senior management | Delay, a large financial loss, or a reputational or regulatory risk |

Escalate immediately when:
• Fraud or an unauthorised transaction is suspected
• Suspicious activity: straight to the Compliance & Risk Manager
• A vulnerable customer faces financial harm
• A threat to go to social media, the press or a regulator
• An outage affects many customers

How to escalate properly (six steps every time):
1. Make sure you tried everything within your authority
2. Document everything: the customer, the verification done, the request or transaction, steps taken, attachments
3. Send it to the right team by official email or ticket, with the reference number in the subject
4. Tell the customer it has been escalated and when to expect a reply. No promises about the outcome
5. Follow up. Time is up? Escalate to the next level
6. When the reply comes, tell the customer, close the case and log what happened

Times:
| Case | Time |
|---|---|
| Escalating to your supervisor when you see the need | Within 1 hour |
| Fraud and suspicious activity | Immediately |
| Report of escalated cases and how long they stayed open | Weekly |`
},

'sopCases.escalationContacts': {
    title: "Who do I escalate to?",
    content: `| Case | Send to | Channel |
|---|---|---|
| Late deposit (CliQ, IBAN or card gateway) | Finance (cc Operations) | Email with the log |
| Speeding up an IBAN withdrawal | Finance (cc Operations) | Email |
| Express Remit / Al Saudi Exchange transfer held by GlobXpay | Compliance (cc Operations) | Email |
| Transfer held at Express Remit / Al Saudi Exchange | Express Remit / Al Saudi Exchange team | WhatsApp |
| Stuck internal transfer / app fault | Technical team | WhatsApp |
| Phone change, ID Wise | Compliance (cc Operations) | Email |
| Fraud or suspicious activity | Compliance (cc Operations) | Urgent email + call |
| Customer asks for a manager / unhappy | Team supervisor | Internal |
| Any complaint | Complaints Department | Email with full details |

💡 Put the reference number in the subject, and always attach the transaction log.`
},

'sopCases.fraud': {
    title: "Fraud and lost cards",
    content: `Now, during the contact:
1. Verify the customer (lost or stolen card: basic verification, two details)
2. Stop the card immediately in the front-end system (CMS Front). Balance at risk? Ask Operations to freeze app access
3. Log exactly when the report came in and when the card was stopped
4. Collect the transactions they deny, their dates and amounts, any code they shared, and how they were contacted

Within 30 minutes:
5. Email Compliance and Operations urgently, and call them for large cases

Afterwards:
6. Card transactions: open a dispute with no fee if fraud is confirmed
7. Give the customer the expected time. Do not discuss who is liable
8. Advise them: change the app password, never share codes, and report to the Cybercrime Unit if needed
9. After the decision, tell the customer and issue a replacement card if needed`
},

'sopCases.suspiciousActivity': {
    title: "Suspicious activity and money laundering",
    content: `Notice it, report it, and say nothing.

Warning signs:
• Activity that does not fit their known work or income
• Refuses to explain where the money comes from, or contradicts themselves
• Asks how to avoid limits, splits amounts, or avoids reporting
• Many transfers from unrelated people, then a quick withdrawal
• Frequent changes of phone, email or device for no reason
• Someone else directing them, or using another person's account

What to do:
1. Act normally. Do not confront or hint
2. Document what you saw and why you are suspicious
3. Send the internal report to the Compliance & Risk Manager the same working day
4. Tell your supervisor only if they are not involved
5. Take no action on the account unless Compliance directs it

🚨 No tipping off. Do not tell the customer or anyone else that a report has been or will be made. Not reporting, or reporting late, breaks the Anti-Money Laundering Law No. 20 of 2021.`
}


};

/* أسماء النماذج والملفات (المحتوى نفسه خطوات إجرائية) */
const FORMS_EN = {
    'تنزيل ملف ترخيص الشركة ': 'Company licence file',
    'تنزيل ملف Charge Back': 'Chargeback form',
    'تنزيل ملف Globx Agent Networks': 'GlobXpay agent networks',
    'GlobXpay-Aramex Delivery Charges': 'GlobXpay–Aramex delivery charges',
    'أسعار إصدار البطاقات وأسعار التوصيل': 'Card issuance prices & delivery charges',
    'تنزيل ملف Globx Agent Networks للعملاء داخل الأردن': 'GlobXpay agent networks — customers inside Jordan'
};

/* خطوات النماذج بالإنجليزية — مفهرسة باسم الملف (وليس بترتيبه)
   حتى لا تختل المطابقة عند إضافة ملف جديد في منتصف القائمة. */
const FORM_STEPS_EN = {
    'Chargeback form.pdf': [
        "Verify the customer and review the transaction they are talking about. Customers can dispute within 120 days of the transaction",
        "Ask the customer to fill in the chargeback form, and tell them processing takes up to 45 working days depending on the merchant",
        "Once the customer sends the form, email the Operations team to follow up with CSC",
        "Explain the dispute fee: 5 USD for the first dispute, 10 USD for the second and 650 USD for the third on the same transaction (≈ 3.55 / 7.09 / 460.85 JOD). The fee is refunded if the dispute is upheld, and charged if the transaction was correct",
        "Dispute rejected? Show the customer the signed purchase slip that Operations provides",
        "The customer never made the transaction? Treat it as an unauthorised transaction (fraud procedure), with no fee if confirmed"
    ],
    'Card Items Price.xlsx': [
        'The file contains card issuance prices for each entity: Globx, Valetax, Trading Road, Gabbi Digital',
        'Each sheet shows the card name in Arabic and English, the price, and the currency (JOD or USD)',
        'The "Card deliveries" sheet contains delivery prices for all countries',
        'Make sure to select the correct sheet for the entity the customer belongs to before quoting a price'
    ]
};


/* Customer information form notes (shown under the steps) — English */
const CUSTOMER_INFO_NOTES_EN = {
    'customerInfo.undertaking': "Kindly note the following requirements regarding Jordanian customers' identification documents:\n\n1. Expired Identification Documents:\nIn cases where the customer's identification document has expired, the only acceptable supporting document is a valid passport. No other supporting documents will be accepted.\n\n2. Damaged or Unclear Identification Documents:\nIn cases where the identification document is physically damaged or contains information that is difficult to read, the following documents may be accepted:\n• Sanad Application: A clear copy of the identification document obtained through the Sanad application, including the barcode. This is the preferred option.\n• Valid Driving License: May be accepted as an alternative supporting document.\n\n3. ID Renewal Period:\nFor cases involving damaged identification documents, the maximum allowed period for providing a renewed ID is 14 days.\n\n4. Lost ID:\nThere is no other way: the customer must bring a new ID, and no other document is accepted.",
    'customerInfo.phoneNumberChange': "⚠️ A request to change both phone and email is a warning sign: stop and switch to \"Fraud and lost cards\".",
    'customerInfo.dormant': "Always try option 1 first, and suggest a visit only if the customer cannot complete ID Wise and e-KYC. All staff are requested to follow these procedures when handling any call related to Dormant accounts."
};

/* Customer information intros (shown above the steps) — English */
const CUSTOMER_INFO_INTRO_EN = {
    'customerInfo.dormant': "A dormant account is one where the customer has had no activity for the period set by policy (12 months under the terms). Dormancy fee: 2 JOD a month.\n\nWhen a customer whose account is Dormant contacts us, follow these procedures:"
};

/* البحث بالإنجليزية يشمل الملاحظات أيضاً */
Object.entries(CUSTOMER_INFO_NOTES_EN).forEach(([id, notes]) => {
    if (ARTICLES_EN[id]) ARTICLES_EN[id].content += '\n\n' + notes;
});

/* Customer information form steps — English translations */
const CUSTOMER_INFO_STEPS_EN = {
    'customerInfo.undertaking': [
        "Use this when the identity card has a broken corner, the text is unclear, the numbers are faded, or the card is damaged or expired (urgent opening).",
        "Verify the customer with extra checks, as this is a sensitive request: both sides of the ID and/or a clear selfie.",
        "Provide the customer with the undertaking form and ask for a supporting document based on the ID case:\n• Expired ID: a valid passport only\n• Damaged or unclear ID: a Sanad app copy with the barcode (preferred) or a valid driving licence",
        "Email the Compliance Department with the subject: \"Document Renewal Undertaking – [Name] – Mobile Number: [Number]\". CC Operation/Customer Support.",
        "The request is completed within 1 working day of Compliance approval. Remind the customer that a damaged ID must be renewed within 14 days at most.",
        "If the documents need to be entered again, email Operations with the subject: \"IDWise Deactivation Request – [Name] – Mobile Number: [Number]\"."
    ],
    'customerInfo.phoneNumberChange': [
        "First, guide the customer to change the number themselves in the app settings.",
        "If they cannot do it in the app: verify the customer. A phone change is a sensitive request that needs extra verification: both sides of the ID and/or a clear selfie.",
        "Ask the customer to complete the phone number change form.",
        "Ask the customer to provide copies of both the front and back of their ID.",
        "Email the Compliance Department for approval, with the subject: \"Phone Number Change Request – [Name] – Mobile Number: [Number]\". CC Operation/Customer Support.",
        "Once Compliance approves, Operations makes the change. Tell the customer when it is done."
    ],
    'customerInfo.dormant': [
        "Verify the customer, then only tell them the account is dormant, without sharing any details: not the balance, not previous movements and transactions, and no other account information.",
        "Option 1 · remote (try it first): email Operations, cc Compliance, with a subject that includes the Client ID and our team in CC, asking to enable ID Wise and e-KYC for the customer.",
        "Tell the customer once it is enabled (within 1 working day), so they log in and complete the check in the app. If their document is expired or damaged, they renew it first and then log in with the new document.",
        "Option 2 · if the customer cannot complete ID Wise and e-KYC: they come in person to the company office (or a representative with a valid notarised power of attorney) with a valid ID, sign the reactivation letter, and Operations reactivates the account.",
        "ID Wise Turn Off request: sending any ID Wise Turn Off request for Dormant customers is strictly prohibited under any circumstances."
    ]
};

/* مقالات قسم تعديل معلومات العميل التي ليس لها نص إنجليزي مكتوب في ARTICLES_EN:
   العنوان هنا، والنص (للبحث والملخص) يُبنى من الخطوات والمقدمة والملاحظات */
const CUSTOMER_INFO_TITLES_EN = {
    'customerInfo.dormant': 'Handling Dormant Accounts'
};
Object.entries(CUSTOMER_INFO_TITLES_EN).forEach(([id, title]) => {
    const steps = (CUSTOMER_INFO_STEPS_EN[id] || []).map((x, i) => `${i + 1}. ${x}`);
    ARTICLES_EN[id] = {
        title,
        content: [...steps, CUSTOMER_INFO_INTRO_EN[id], CUSTOMER_INFO_NOTES_EN[id]].filter(Boolean).join('\n\n')
    };
});

/* عناوين الفيديوهات بالإنجليزية — مفتاحها اسم الملف حتى لا تتبدّل عند إعادة الترتيب */
const VIDEO_TITLES_EN = {
    'GlobXpay_CashIn_CliQ.mp4':            'How to deposit via CliQ',
    'GlobXpay_CashIn_IBAN.mp4':            'How to deposit via IBAN transfer',
    'GlobXpay_CashIn_Visa_Mastercard.mp4': 'How to deposit via Visa/MasterCard',
    'GlobXpay_CashIn_eFAWATEERcom.mp4':    'How to deposit via eFAWATEERcom',
    'GlobXpay_CashIn_SaudiExchange.mp4':   'How to deposit via Al Saudi Exchange'
};
