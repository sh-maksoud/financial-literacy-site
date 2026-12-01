// الوحدة الأولى: أساسيات النقود والتمويل
// صيغة النص: سطر فارغ = فقرة جديدة، "- " = نقطة، **عريض**، {{English}} = كلمة إنجليزية

export const unit1 = {
  id: 1,
  en: 'Basics of Money and Finance',
  ar: 'أساسيات النقود والتمويل',
  icon: '💵',
  lessons: [
    // ───────────────────────── Lesson 1
    {
      id: 1,
      en: 'Role of Money',
      ar: 'دور النقود',
      page: 3,
      overview:
        'الدرس ده بيجاوب على 3 أسئلة: ليه الناس اخترعت النقود؟ وإيه وظايفها؟ وإزاي بندفع النهارده (نقود إلكترونية، محافظ، بنك مركزي، عملات رقمية)؟ خلي بالك: أهم كلمة في الدرس كله هي **الثقة {{Trust}}**.',
      objectives: [
        'أشرح مشاكل المقايضة وليه ظهرت النقود',
        'أفرق بين البنكنوت القابل للتحويل والنقود الإلزامية (Fiat)',
        'أحدد وظيفة النقود في أي موقف (وحدة حساب / وسيط تبادل / مخزن قيمة)',
        'أفرق بين النقود الإلكترونية وCBDC والأصول المشفرة',
      ],
      sections: [
        {
          en: 'Why Money Developed',
          ar: 'لماذا ظهرت النقود؟',
          enText:
            'Barter: exchanging what people have with one another as a means of obtaining what they need.',
          body: `**المقايضة {{Barter}}** = إنك تبدل حاجة عندك بحاجة عند غيرك من غير فلوس (مثلاً: أدّيك رز وتديني قمح).

**مشاكل المقايضة {{Problems of barter}}** (3 مشاكل لازم تحفظهم):
- صعب تقارن قيمة السلع ببعض: كيلو اللحمة يساوي كام بيضة؟ {{difficult to compare the value}}
- لازم يحصل **توافق مزدوج للرغبات {{double coincidence of wants}}**: يعني A لازم يكون عنده اللي B عايزه، و B يكون عنده اللي A عايزه في نفس الوقت.
- فيه سلع مينفعش تتخزن مدة طويلة (زي الأكل اللي بيبوظ).

علشان كده ظهرت **النقود {{Money}}** كوسيلة دفع مقبولة من الكل علشان تسهّل التبادل.

**تطور شكل النقود:** أصداف وأحجار ← عملات معدنية ← أوراق بنكنوت ← نقود إلكترونية.
- ملحوظة مهمة: التطور ده **ماحصلش بنفس الطريقة ولا بنفس الترتيب في كل المجتمعات**.`,
        },
        {
          en: 'Convertible Banknotes vs Fiat Money',
          ar: 'البنكنوت القابل للتحويل والنقود الإلزامية',
          enText:
            'Fiat money: banknotes that are not guaranteed to be exchangeable for gold or silver.',
          body: `السؤال الذكي: ليه ورقة البنكنوت (مجرد ورقة) ليها قيمة؟

- **بنكنوت قابل للتحويل {{Convertible Banknotes}}**: مضمون إنك تقدر تبدله بكمية معينة من الذهب أو الفضة.
- **النقود الإلزامية {{Fiat Money}}**: مش مضمون تبديلها بذهب أو فضة. **تقريباً كل البنكنوت الحديث Fiat.**

طيب ليه بنقبلها؟ بسبب **الثقة {{Trust}}** في الحكومة والبنك المركزي اللي بيصدروها. الناس شايفاها "حاجة ليها قيمة" و"حاجة أقدر أشتري بيها".

**التضخم الجامح {{Hyperinflation}}**: قيمة النقود بتنهار بسرعة والأسعار بتطلع جامد. بيحصل بالتسلسل ده:
- الثقة في الحكومة/الجهة المُصدِرة للعملة بتقل
- الناس بتبطل تصدق إن البنكنوت هيفضل بنفس قيمته في المستقبل
- البياعين بيرفضوا الأسعار القديمة ← الأسعار تطلع

النتيجة: لازم نحافظ على أنظمة تحمي الثقة اللي بتدعم قيمة البنكنوت.`,
        },
        {
          en: 'The Three Functions of Money',
          ar: 'الوظائف الثلاث للنقود',
          enText: 'Unit of Account – Medium of Exchange – Store of Value',
          body: `**1) وحدة حساب {{Unit of Account}}**: النقود "مسطرة" بنقيس بيها الأسعار ونقارن.
- مثال الكتاب: 10 كيلو رز بـ 250 جنيه والكورة بـ 120 جنيه ← تعرف فوراً إن الرز أغلى.

**2) وسيط للتبادل {{Medium of Exchange}}**: بندفع بيها تمن السلع والخدمات.
- الدفع كاش أو الخصم من حساب البنك = الاتنين أمثلة لوسيط التبادل.

**3) مخزن للقيمة {{Store of Value}}**: بتحتفظ بقيمتها مدة طويلة، مش زي الأكل اللي بيبوظ.
- لكن الوظيفة دي **مش مثالية**: حاجة كانت بـ 100 جنيه من 20 سنة بقت بـ 120 ← قيمة الـ 100 جنيه قلت. ده اسمه **التضخم {{Inflation}}**.`,
        },
        {
          en: 'Money and Payment Methods Today',
          ar: 'النقود وطرق الدفع اليوم',
          enText:
            'Electronic money: monetary value based on funds paid in advance by the user, recorded electronically and used for payment.',
          body: `**النقود الإلكترونية {{Electronic Money}}**: قيمة نقدية **مدفوعة مقدماً** من المستخدم، متسجلة إلكترونياً وبتستخدم في الدفع. بتوصلها بكارت أو محفظة موبايل.

**طرق الدفع الرقمي:** دفع من غير ما تسلم كاش بإيدك. مكان الفلوس وتوقيت الدفع بيختلفوا حسب الطريقة:
- **حساب بنكي {{Bank Account}}**: البنك بيدير الفلوس كودائع، والمبلغ بيتخصم من الرصيد المتاح. الرسوم والشروط بتختلف حسب نوع الحساب والعملية.
- **كارت دفع {{Payment Card}}**: أداة توصلك لفلوسك أو لحد ائتماني {{credit line}}. مصدر الفلوس وتوقيت الدفع بيختلف حسب نوع الكارت.
- **محفظة موبايل {{Mobile Wallet}}**: خدمة تخليك تدفع بالموبايل (من نقود إلكترونية أو حساب بنك أو كارت). حدود الاستخدام والرسوم وطرق التحقق بتختلف حسب الخدمة.

**البنك المركزي {{Central Bank}}**: بنك خاص بيصدر البنكنوت ويظبط كمية الفلوس اللي في الاقتصاد علشان يستقر تدفق النقود. في مصر: **البنك المركزي المصري {{CBE}}**.

**العملة القانونية {{Legal Tender}}**: عملة صادرة من الحكومة أو البنك المركزي ومعترف بيها **بالقانون** كوسيلة لسداد الديون.
- عيوب الكاش: ممكن يضيع أو يتسرق، والتضخم بيقلل اللي تقدر تشتريه بيه.`,
        },
        {
          en: 'CBDC, Crypto-assets & Financial Inclusion',
          ar: 'العملة الرقمية للبنك المركزي والأصول المشفرة والشمول المالي',
          enText:
            'Crypto-assets are not equivalent to legal tender.',
          body: `**{{CBDC}} (العملة الرقمية للبنك المركزي)**: فلوس رقمية **يصدرها البنك المركزي** وبعملة البلد نفسها. موجودة كبيانات رقمية بس (مفيش منها ورق ولا معدن). وضعها القانوني واستخداماتها بيعتمدوا على تصميم البنك المركزي وقانون كل دولة.

**الأصول المشفرة {{Crypto-assets}}**: أصول رقمية **عادة مش صادرة من جهة رسمية** (مش بنك مركزي ولا حكومة). أمثلة: بيتكوين {{Bitcoin}} وإيثيريوم {{Ethereum}}.
- **مش عملة قانونية.**
- أسعارها بتتقلب جامد (عرض وطلب وتوقعات الناس).
- مخاطرها: نصب، ضياع الوصول (تنسى الباسورد/المفتاح)، وحماية ضعيفة للمستخدم.

**الشمول المالي {{Financial Inclusion}}**: إن كل الناس يكون عندها فرصة توصل للخدمات المالية (حسابات، تحويلات). المحافظ والنقود الإلكترونية اللي مش محتاجة حساب بنكي بتسهّل ده، و CBDC ممكن تساعد حسب تصميمها.`,
        },
      ],
      terms: [
        { en: 'Barter', ar: 'المقايضة', def: 'تبادل السلع مباشرة بدون نقود' },
        { en: 'Double coincidence of wants', ar: 'التوافق المزدوج للرغبات', def: 'لازم كل طرف يكون عنده اللي التاني عايزه' },
        { en: 'Money', ar: 'النقود', def: 'وسيلة دفع مقبولة على نطاق واسع لتسهيل التبادل' },
        { en: 'Convertible Banknotes', ar: 'بنكنوت قابل للتحويل', def: 'مضمون استبداله بكمية محددة من الذهب أو الفضة' },
        { en: 'Fiat Money', ar: 'النقود الإلزامية', def: 'بنكنوت غير مضمون استبداله بذهب أو فضة، قيمته من الثقة' },
        { en: 'Trust', ar: 'الثقة', def: 'سبب قبول النقود الإلزامية: الثقة في الحكومة والبنك المركزي' },
        { en: 'Hyperinflation', ar: 'التضخم الجامح', def: 'انهيار سريع في قيمة النقود وارتفاع حاد في الأسعار' },
        { en: 'Unit of Account', ar: 'وحدة حساب', def: 'التعبير عن الأسعار ومقارنتها' },
        { en: 'Medium of Exchange', ar: 'وسيط تبادل', def: 'استخدام النقود في الدفع' },
        { en: 'Store of Value', ar: 'مخزن للقيمة', def: 'الاحتفاظ بالقيمة لاستخدامها مستقبلاً' },
        { en: 'Inflation', ar: 'التضخم', def: 'ارتفاع مستمر في الأسعار يقلل القوة الشرائية للنقود' },
        { en: 'Electronic Money', ar: 'النقود الإلكترونية', def: 'قيمة نقدية مدفوعة مقدماً ومسجلة إلكترونياً للدفع' },
        { en: 'Bank Account', ar: 'حساب بنكي', def: 'نظام يدير فيه البنك الأموال كودائع' },
        { en: 'Payment Card', ar: 'بطاقة دفع', def: 'أداة للوصول للأموال أو لحد ائتماني والدفع' },
        { en: 'Mobile Wallet', ar: 'محفظة الهاتف', def: 'خدمة دفع عبر الهاتف الذكي' },
        { en: 'Central Bank', ar: 'البنك المركزي', def: 'يصدر البنكنوت وينظم كمية النقود ويحقق استقرار الأسعار' },
        { en: 'Legal Tender', ar: 'العملة القانونية', def: 'عملة معترف بها قانوناً لسداد الديون' },
        { en: 'CBDC', ar: 'العملة الرقمية للبنك المركزي', def: 'نقود رقمية يصدرها البنك المركزي بعملة الدولة' },
        { en: 'Crypto-assets', ar: 'الأصول المشفرة', def: 'أصول رقمية غالباً لا تصدرها جهات رسمية (مثل البيتكوين)' },
        { en: 'Financial Inclusion', ar: 'الشمول المالي', def: 'إتاحة الخدمات المالية للجميع' },
      ],
      tricks: [
        'احفظ وظائف النقود بكلمة **"حَوَس"**: **ح**ساب (Unit of Account) – **و**سيط (Medium of Exchange) – **س**تور/مخزن (Store of Value).',
        'في سؤال "حدد الوظيفة": لو فيه **دفع/شراء** ← Medium of Exchange. لو فيه **مقارنة أسعار أو سعر مكتوب** ← Unit of Account. لو فيه **حوّش/احتفظ للمستقبل** ← Store of Value.',
        'أي سؤال فيه "Fiat" أو "why banknotes have value" ← لازم تكتب كلمة **trust** + **government and central bank**.',
        'فرّق بسرعة: CBDC = صادرة من **البنك المركزي** وبعملة البلد. Crypto = **مش** صادرة من جهة رسمية و**مش** legal tender.',
        'سؤال "منشور بيقول الكريبتو مضمون من الحكومة" ← الإجابة دايماً: اتأكد من **مصدر رسمي** (البنك المركزي/الجهة الرقابية)، وافتكر إن الكريبتو مش عملة قانونية وسعره بيتقلب.',
      ],
      examples: [
        {
          title: 'حدد وظيفة النقود',
          problem: '(i) Buying a soccer ball for 120 EGP. (ii) Rice is priced at 25 EGP and a ball at 120 EGP. (iii) Keeping 500 EGP to use next month.',
          steps: [
            '(i) فيه عملية دفع/شراء ← Medium of Exchange',
            '(ii) أسعار مكتوبة بنقارن بيها ← Unit of Account',
            '(iii) بحتفظ بالفلوس لبعدين ← Store of Value',
          ],
          answer: '(i) Medium of exchange (ii) Unit of account (iii) Store of value',
        },
        {
          title: 'المدخرات والتضخم',
          problem: 'If savings stay at 1,000 EGP while prices rise by 20%, what happens to purchasing power?',
          steps: [
            'المبلغ الاسمي ثابت = 1,000 جنيه',
            'الأسعار زادت ← نفس المبلغ يشتري حاجات أقل',
            'الحاجة اللي كانت بـ 100 بقت بـ 120 ← الـ 1000 تشتري 1000 ÷ 1.2 ≈ 833 بالأسعار القديمة',
          ],
          answer: 'Purchasing power decreases, because the same amount of money buys fewer goods when prices rise (inflation).',
        },
      ],
      mistakes: [
        'متقولش إن Fiat money ليها قيمة "علشان مغطاة بالذهب" ❌ — هي **مش** مغطاة؛ قيمتها من الثقة.',
        'متخلطش بين E-money و CBDC: النقود الإلكترونية ممكن تصدرها شركات/مقدمي خدمة، أما CBDC فالبنك المركزي بس.',
        'مخزن القيمة مش وظيفة "مثالية" بسبب التضخم — اكتبها في الإجابة لو السؤال طلب.',
      ],
      tryQs: [
        {
          q: 'Explain what it means that one difficulty of barter is that a "double coincidence of wants" is necessary.',
          qAr: 'اشرح معنى إن من صعوبات المقايضة ضرورة وجود "توافق مزدوج للرغبات".',
          aEn: 'In barter, an exchange can only happen if A has what B wants and, at the same time, B has what A wants. If this does not happen, the exchange cannot take place, which makes trade difficult.',
          a: 'يعني التبادل مش هيتم إلا لو كل طرف عنده الحاجة اللي الطرف التاني عايزها في نفس الوقت، ودي صدفة صعبة.',
        },
        {
          q: 'Fiat banknotes are pieces of paper and are not exchangeable for gold or silver. Using the word "trust," explain why they are accepted as having value.',
          qAr: 'البنكنوت الإلزامي مجرد ورق ومش قابل للتحويل لذهب. باستخدام كلمة "الثقة" اشرح ليه بنقبله.',
          aEn: 'People accept fiat banknotes as having value and as something that can be used to buy goods because they trust the government and the central bank that issue them.',
          a: 'لأن الناس عندها ثقة في الحكومة والبنك المركزي اللي بيصدروه، فبتعتبره حاجة ليها قيمة وتقدر تشتري بيها.',
        },
        {
          q: 'Which function of money is at work: (i) Buying a soccer ball for 120 EGP (ii) Rice priced at 25 EGP and a ball at 120 EGP (iii) Keeping 500 EGP to use next month.',
          qAr: 'أي وظيفة للنقود في كل موقف؟',
          aEn: '(i) Medium of exchange (ii) Unit of account (iii) Store of value',
          a: 'شراء = وسيط تبادل، أسعار للمقارنة = وحدة حساب، حفظ للشهر الجاي = مخزن قيمة.',
        },
        {
          q: 'What is the function of money that allows it to be saved and used in the future called? / used for payment? / allows prices to be expressed and compared?',
          qAr: 'ما اسم وظيفة الادخار للمستقبل؟ والدفع؟ والتعبير عن الأسعار ومقارنتها؟',
          aEn: 'Store of value – Medium of exchange – Unit of account.',
          a: 'مخزن قيمة – وسيط تبادل – وحدة حساب.',
        },
        {
          q: 'Explain what kind of phenomenon inflation is.',
          qAr: 'اشرح ظاهرة التضخم.',
          aEn: 'Inflation is a sustained rise in the prices of goods and services, which means the value (purchasing power) of money decreases.',
          a: 'ارتفاع مستمر في الأسعار، فقيمة الفلوس الشرائية تقل.',
        },
        {
          q: 'If the amount of savings remains unchanged while prices rise, what happens to the purchasing power of those savings? Explain why.',
          qAr: 'لو المدخرات ثابتة والأسعار بتزيد، إيه اللي يحصل لقوتها الشرائية؟',
          aEn: 'The purchasing power decreases, because the same amount of money can buy fewer goods and services when prices are higher.',
          a: 'القوة الشرائية بتقل لأن نفس المبلغ بقى يشتري حاجات أقل.',
        },
        {
          q: 'Explain what electronic money is and how it is used for payment.',
          qAr: 'اشرح النقود الإلكترونية وإزاي بتستخدم في الدفع.',
          aEn: 'Electronic money is monetary value, based on funds paid in advance by the user, that is recorded electronically. It is used for payment through a card or a mobile wallet.',
          a: 'قيمة مدفوعة مقدماً ومتسجلة إلكترونياً، وبندفع بيها عن طريق كارت أو محفظة موبايل.',
        },
        {
          q: 'Explain what CBDC is and what determines its legal status and uses.',
          qAr: 'اشرح CBDC وإيه اللي بيحدد وضعها القانوني واستخداماتها.',
          aEn: 'CBDC is a digital form of money issued by a central bank and denominated in the country\'s currency. Its legal status and uses depend on how the issuing central bank designs the system and on each country\'s legal framework.',
          a: 'نقود رقمية يصدرها البنك المركزي بعملة البلد، ووضعها بيتحدد بتصميم البنك المركزي وقوانين الدولة.',
        },
        {
          q: 'Explain what crypto-assets are and how they differ from legal tender.',
          qAr: 'اشرح الأصول المشفرة واختلافها عن العملة القانونية.',
          aEn: 'Crypto-assets are digital assets that are generally not issued by public authorities (e.g., Bitcoin). Unlike legal tender, they are not officially recognized by law for settling debts, their prices can fluctuate greatly, and they involve risks such as fraud, loss of access, and limited user protection.',
          a: 'أصول رقمية مش صادرة من جهة رسمية، مش معترف بيها قانوناً لسداد الديون، وسعرها متقلب ومخاطرها عالية.',
        },
        {
          q: 'A post claims that a particular crypto-asset is "approved by the government and guaranteed in value." What should you check before believing it or purchasing?',
          qAr: 'منشور بيقول إن عملة مشفرة "معتمدة من الحكومة ومضمونة القيمة". تتأكد من إيه؟',
          aEn: 'Check official sources such as the central bank or the financial regulator to see if the claim is true, check who is behind the post, and remember that crypto-assets are not legal tender and their prices can change greatly, so a "guaranteed value" is a warning sign of fraud.',
          a: 'ارجع لمصدر رسمي (البنك المركزي/الهيئة الرقابية)، اعرف مين صاحب المنشور، وافتكر إن الكريبتو مش عملة قانونية وكلمة "مضمون" علامة نصب.',
        },
      ],
      quiz: [
        { q: 'Which of the following is NOT a problem of barter?', options: ['Difficult to compare values', 'Double coincidence of wants is required', 'Some goods cannot be stored', 'Money loses value due to inflation'], correct: 3, why: 'التضخم مشكلة في النقود نفسها، مش في المقايضة.' },
        { q: 'Almost all modern banknotes are:', options: ['Convertible banknotes', 'Fiat money', 'Backed by silver', 'Crypto-assets'], correct: 1, why: 'تقريباً كل البنكنوت الحديث نقود إلزامية Fiat.' },
        { q: 'Fiat money is accepted mainly because of:', options: ['Gold reserves', 'Trust in the government and central bank', 'Its paper quality', 'Bank fees'], correct: 1, why: 'الكلمة المفتاحية: Trust.' },
        { q: 'Paying for a meal with a mobile wallet shows money as a:', options: ['Unit of account', 'Store of value', 'Medium of exchange', 'Legal tender'], correct: 2, why: 'أي دفع = وسيط تبادل.' },
        { q: '"A ball costs 120 EGP and a book costs 80 EGP, so the ball is more expensive." This is money as a:', options: ['Unit of account', 'Medium of exchange', 'Store of value', 'Credit line'], correct: 0, why: 'مقارنة أسعار = وحدة حساب.' },
        { q: 'Why is money\'s function as a store of value "not perfect"?', options: ['Because of barter', 'Because of inflation', 'Because of CBDC', 'Because of interest'], correct: 1, why: 'التضخم بيقلل قيمة النقود مع الوقت.' },
        { q: 'Who issues a CBDC?', options: ['Commercial banks', 'Private companies', 'The central bank', 'Crypto miners'], correct: 2, why: 'Central Bank Digital Currency.' },
        { q: 'Which statement about crypto-assets is TRUE?', options: ['They are legal tender', 'They are issued by central banks', 'Their prices can fluctuate greatly', 'Their value is guaranteed'], correct: 2, why: 'مش عملة قانونية، ومش من البنك المركزي، وسعرها متقلب.' },
        { q: 'In Egypt, the role of the central bank is played by:', options: ['Egypt Post', 'FRA', 'CBE', 'EGX'], correct: 2, why: 'Central Bank of Egypt.' },
        { q: 'A currency officially recognized by law as a means of settling debts is called:', options: ['Electronic money', 'Legal tender', 'Crypto-asset', 'Bond'], correct: 1, why: 'Legal tender = العملة القانونية.' },
      ],
    },

    // ───────────────────────── Lesson 2
    {
      id: 2,
      en: 'Role of Finance in Society',
      ar: 'دور التمويل في المجتمع',
      page: 6,
      overview:
        'التمويل ببساطة = "كوبري" بيوصل الفلوس من اللي عنده فائض للي محتاج. الدرس بيشرح أنواع التمويل (مباشر وغير مباشر)، المؤسسات المالية، والدورة الاقتصادية الإيجابية، والشمول المالي والجمعية.',
      objectives: [
        'أعرّف التمويل وأفرق بين التمويل المباشر وغير المباشر',
        'أعرف دور كل مؤسسة مالية (بنك تجاري، مركزي، شركات أوراق مالية، تأمين، تمويل متناهي الصغر، البريد)',
        'أشرح الدورة الاقتصادية الإيجابية وإيه اللي يوقفها',
        'أفرق بين الإقصاء المالي والشمول المالي وأعرف مزايا وعيوب الجمعية',
      ],
      sections: [
        {
          en: 'What Finance Is',
          ar: 'ما هو التمويل؟',
          enText: 'Finance: a system that transfers funds from people or organizations with surplus funds to those who need funds.',
          body: `**التمويل {{Finance}}**: نظام بينقل الفلوس من اللي عندهم **فائض {{surplus funds}}** للي **محتاجينها**. نوعين:

**(أ) تمويل مباشر {{Direct Finance}}**: الشركة بتجمع فلوس **مباشرة من المستثمرين** عن طريق إصدار:
- **أسهم {{Stock}}**: وحدة ملكية في الشركة.
- **سندات {{Bond}}**: شهادة بتصدرها حكومة أو شركة علشان **تقترض** من المستثمرين.

**(ب) تمويل غير مباشر {{Indirect Finance}}**: مؤسسة مالية (بنك) بتجمع فلوس من **المودعين** وتسلفها للشركات والأفراد.
- لو البنك اشترى أسهم وسندات بفلوس الودائع، برضه **غير مباشر** لأن المودع ماشتراش بنفسه، الفلوس عدّت على البنك.

**(ج) تكلفة استخدام الأموال:** ممكن تكون **فائدة {{interest}}**، رسوم، إيجار، مبلغ ثابت يتضاف على سعر السلعة، أو **نصيب من الأرباح** لمقدم التمويل. النسبة اللي بتتحسب بيها الفائدة اسمها **سعر الفائدة {{interest rate}}**.

**التمويل الجماعي {{Crowdfunding}}**: ناس كتير كل واحد يدفع مبلغ صغير عن طريق الإنترنت لدعم مشروع. في مصر لازم يتم طبقاً للقوانين واللوائح.`,
        },
        {
          en: 'Types and Roles of Financial Institutions',
          ar: 'أنواع المؤسسات المالية وأدوارها',
          enText: 'Financial institutions support the flow of funds in society by supplying, managing, and transferring funds.',
          body: `**المؤسسات المالية {{Financial Institutions}}**: بتدعم حركة الفلوس في المجتمع (توفير – إدارة – تحويل). وتشمل: بنوك، مؤسسات مالية غير مصرفية، ومقدمي خدمات البريد.

**(أ) القطاع المصرفي {{Banking Sector}}**
- **البنوك التجارية {{Commercial Banks}}**: إيداع وسحب ودفع، بتجمع من المودعين وتسلّف الشركات والأفراد ← بتنقل الفلوس من الفائض للعجز.
- **البنك المركزي {{Central Bank}}**: بيصدر البنكنوت، يحافظ على **استقرار الأسعار** واستقرار النظام المالي. **الناس العادية مش بتودع فيه**؛ بيتعامل مع الحكومة والبنوك التجارية. في مصر: CBE وبيراقب البنوك وأنشطة الدفع.

**(ب) مؤسسات مالية غير مصرفية {{Non-bank Financial Institutions}}**: بتقدم خدمات مالية من غير ما تكون بنوك (تحت ترخيص وإشراف). في مصر بيراقبها **الهيئة العامة للرقابة المالية {{FRA}}**.
- **شركات الأوراق المالية {{Securities Companies}}**: بتسهل شراء وبيع الأسهم والسندات وتساعد الشركات تجمع فلوس.
- **شركات التأمين {{Insurance Companies}}**: تجمع **أقساط {{premiums}}** من ناس كتير وتعوّض اللي حصله خسارة من خطر محدد (حادثة/مرض). ⚠️ التأمين **مش بيلغي الخطر**، هو بيجهزك لخسارته المادية.
- **مؤسسات التمويل متناهي الصغر {{Microfinance Institutions}}**: قروض صغيرة وخدمات لمحدودي الدخل واللي صعب يتعاملوا مع البنوك ← تقليل الفقر.

**(ج) مقدمو الخدمات البريدية {{Postal Service Providers}}**: في بعض الدول بيقدموا ادخار ودفع وتحويل وتأمين. في مصر: **البريد المصري {{Egypt Post}}**.`,
        },
        {
          en: 'Finance Moves Society',
          ar: 'التمويل يحرك المجتمع',
          enText: 'Business investment: spending by companies on factories, machinery, equipment, technology… to increase future production and profits.',
          body: `**الاستثمار التجاري {{Business Investment}}**: الشركات بتصرف على مصانع ومكن وتكنولوجيا علشان تزود الإنتاج والأرباح في المستقبل.

**الدورة الاقتصادية الإيجابية {{Virtuous Cycle}}** (احفظ الترتيب):
1. زيادة **الاستثمار والتوظيف** {{investment and employment}}
2. زيادة **الأجور** {{wages}}
3. توسع **الاستهلاك** {{consumption}}
4. زيادة **أرباح الشركات** و**الإيرادات الضريبية** {{profits & tax revenue}} ← ترجع تمول استثمار تاني ← وهكذا.

التمويل بيدّي فلوس للي محتاج يستثمر، فبيحافظ على دوران الفلوس ويساهم في **النمو الاقتصادي**.

⚠️ الدورة دي **مش أوتوماتيك**؛ بتعتمد على الطلب، تحسن الإنتاجية، شروط التمويل، التكاليف، وتخطيط الاستثمار. مثلاً: لو **الطلب ضعيف أو التكاليف زادت** ← الأرباح مش هتزيد ← استثمار وتوظيف أقل.`,
        },
        {
          en: 'Financial Exclusion, Inclusion & Gam\'eya',
          ar: 'الإقصاء المالي والشمول المالي والجمعية',
          enText: 'Financial exclusion: people are unable to access financial services due to economic, geographical, social, digital, or other factors.',
          body: `- **الإقصاء المالي {{Financial Exclusion}}**: ناس مش قادرة توصل للخدمات المالية لأسباب اقتصادية، جغرافية، اجتماعية، رقمية...
- **الشمول المالي {{Financial Inclusion}}**: الفكرة إن **الكل** يوصل للخدمات المالية. (عكس الإقصاء)

**التكنولوجيا المالية {{FinTech}}**: استخدام التكنولوجيا الرقمية علشان الخدمات المالية (الدفع بالموبايل والتحويلات) تبقى أسهل وأكفأ.
- ✅ بتوسع الوصول للخدمات وبتقصر وقت المعاملات.
- ❌ مشاكل: رسوم، نصب، مخاطر أمن البيانات، توقف الخدمة، ومحتاجة **ثقافة رقمية {{digital literacy}}**.

**الجمعية {{Gam'eya}}**: نوع **غير رسمي** من "جمعيات الادخار والائتمان الدوارة {{ROSCA}}" قائمة على **الثقة**. كل واحد يدفع مبلغ ثابت بانتظام وياخد المبلغ المجمّع بالدور.
- ✅ فايدة: بتساعد اللي مش عارف يوصل للبنوك إنه يحوّش ويجيب فلوس.
- ❌ خطر: لأنها غير رسمية ومعتمدة على الثقة، ممكن حد ميدفعش وتحصل خلافات.`,
        },
      ],
      terms: [
        { en: 'Finance', ar: 'التمويل', def: 'نقل الأموال من أصحاب الفائض لمن يحتاجها' },
        { en: 'Direct Finance', ar: 'التمويل المباشر', def: 'الشركة تجمع الأموال مباشرة من المستثمرين بالأسهم أو السندات' },
        { en: 'Indirect Finance', ar: 'التمويل غير المباشر', def: 'مؤسسة مالية تجمع الودائع وتقرضها' },
        { en: 'Stock', ar: 'سهم', def: 'وحدة ملكية في شركة' },
        { en: 'Bond', ar: 'سند', def: 'شهادة اقتراض تصدرها حكومة أو شركة' },
        { en: 'Interest', ar: 'الفائدة', def: 'تكلفة استخدام أموال مقترضة' },
        { en: 'Interest rate', ar: 'سعر الفائدة', def: 'النسبة المستخدمة لحساب الفائدة' },
        { en: 'Crowdfunding', ar: 'التمويل الجماعي', def: 'تمويل مشروع بمبالغ صغيرة من أشخاص كثيرين عبر الإنترنت' },
        { en: 'Financial Institutions', ar: 'المؤسسات المالية', def: 'مؤسسات توفر وتدير وتحول الأموال' },
        { en: 'Commercial Banks', ar: 'البنوك التجارية', def: 'بنوك للإيداع والسحب والإقراض' },
        { en: 'Non-bank Financial Institutions', ar: 'مؤسسات مالية غير مصرفية', def: 'تقدم خدمات مالية دون أن تكون بنوكاً' },
        { en: 'FRA', ar: 'الهيئة العامة للرقابة المالية', def: 'تنظم وتراقب الأسواق والخدمات المالية غير المصرفية في مصر' },
        { en: 'Securities Companies', ar: 'شركات الأوراق المالية', def: 'تسهل تداول الأسهم والسندات' },
        { en: 'Insurance Companies', ar: 'شركات التأمين', def: 'تجمع أقساطاً وتعوض الخسائر من مخاطر محددة' },
        { en: 'Premium', ar: 'قسط التأمين', def: 'المبلغ الذي يدفعه المؤمَّن عليه' },
        { en: 'Microfinance Institutions', ar: 'مؤسسات التمويل متناهي الصغر', def: 'قروض صغيرة لمحدودي الدخل' },
        { en: 'Business Investment', ar: 'الاستثمار التجاري', def: 'إنفاق الشركات على المصانع والمعدات لزيادة الإنتاج' },
        { en: 'Virtuous Cycle', ar: 'الدورة الاقتصادية الإيجابية', def: 'استثمار ← أجور ← استهلاك ← أرباح وضرائب ← استثمار' },
        { en: 'Financial Exclusion', ar: 'الإقصاء المالي', def: 'عدم القدرة على الوصول للخدمات المالية' },
        { en: 'FinTech', ar: 'التكنولوجيا المالية', def: 'استخدام التكنولوجيا لجعل الخدمات المالية أسهل وأكفأ' },
        { en: "Gam'eya (ROSCA)", ar: 'الجمعية', def: 'نظام ادخار دوار غير رسمي قائم على الثقة' },
      ],
      tricks: [
        '**مباشر = Direct = Directly from investors** (أسهم وسندات). **غير مباشر = عن طريق بنك في النص**. لو فيه "depositors" ← Indirect.',
        'الدورة الإيجابية احفظها بجملة: **"استثمر ← اشتغل ← اقبض ← اصرف ← الشركة تكسب والدولة تحصّل"**.',
        'سؤال "مين يناسب الاحتياج؟": فتح حساب ← Commercial bank. حماية من حادثة/مرض ← Insurance company. دفع/تحويل بالبريد ← Postal service provider (Egypt Post). خدمات غير بنكية مرخصة ← Non-bank financial institution.',
        'البنك المركزي vs التجاري: المركزي **مبياخدش ودائع من الناس**، بيصدر بنكنوت ويثبت الأسعار ويراقب البنوك.',
        'أي سؤال عن الجمعية: اكتب **فايدة واحدة** (ادخار لمن لا يصل للبنوك) + **خطر واحد** (عدم الدفع/خلافات لأنها غير رسمية).',
        'التأمين **لا يلغي الخطر** — جملة بتيجي صح وغلط كتير!',
      ],
      examples: [
        {
          title: 'مباشر ولا غير مباشر؟',
          problem: 'A company sells bonds to investors. A bank lends depositors\' money to a factory.',
          steps: ['الشركة باعت سندات للمستثمرين مباشرة ← Direct finance', 'البنك سلّف فلوس المودعين ← Indirect finance'],
          answer: 'First = Direct finance, Second = Indirect finance.',
        },
      ],
      mistakes: [
        'قول "التأمين بيمنع الحوادث" ❌ — التأمين بيعوض الخسارة المادية بس.',
        'متقولش إن الناس بتفتح حسابات في البنك المركزي ❌.',
        'الدورة الإيجابية مش بتحصل "تلقائياً" — لو السؤال سأل عن العوامل اذكر: weak demand / rising costs.',
      ],
      tryQs: [
        { q: 'Explain what role finance plays in the economy.', qAr: 'اشرح دور التمويل في الاقتصاد.', aEn: 'Finance transfers funds from people or organizations with surplus funds to those who need funds. It helps companies and individuals make necessary investments, keeps money circulating, and contributes to economic growth.', a: 'بينقل الفلوس من أصحاب الفائض للمحتاجين، فيساعد على الاستثمار ودوران الفلوس والنمو.' },
        { q: 'Explain the difference between direct finance and indirect finance.', qAr: 'الفرق بين التمويل المباشر وغير المباشر.', aEn: 'In direct finance, companies raise funds directly from investors by issuing stocks or bonds. In indirect finance, financial institutions such as banks collect funds from depositors and lend them to companies or individuals.', a: 'المباشر من المستثمرين للشركة بالأسهم/السندات، وغير المباشر عن طريق البنك من المودعين.' },
        { q: 'Explain what kinds of costs or obligations may arise when using funds through financial transactions.', qAr: 'إيه التكاليف أو الالتزامات اللي ممكن تنشأ عند استخدام الأموال؟', aEn: 'Examples include interest, fees, rent, a fixed amount added to the purchase price of goods, and a share of the profits paid to the provider of the funds.', a: 'فائدة، رسوم، إيجار، مبلغ ثابت يضاف على السعر، أو جزء من الأرباح.' },
        { q: 'Explain what role the central bank plays that commercial banks do not.', qAr: 'إيه دور البنك المركزي اللي البنوك التجارية مبتعملوش؟', aEn: 'The central bank issues banknotes, maintains price stability, adjusts the amount of money in circulation, and ensures the stability of the financial system. It deals mainly with the government and commercial banks, not ordinary people.', a: 'إصدار البنكنوت، استقرار الأسعار، التحكم في كمية النقود، واستقرار النظام المالي، ومبيتعاملش مع الأفراد.' },
        { q: 'Explain what role securities companies play.', qAr: 'دور شركات الأوراق المالية.', aEn: 'They facilitate the buying and selling of stocks, bonds, and other securities and support companies in raising funds.', a: 'تسهيل تداول الأسهم والسندات ومساعدة الشركات في جمع التمويل.' },
        { q: 'What are microfinance institutions? What kinds of people do they serve?', qAr: 'ما مؤسسات التمويل متناهي الصغر ومن تخدم؟', aEn: 'They provide small loans and financial services to low-income people and others who have difficulty accessing banks. They support stable living and small businesses and help reduce poverty.', a: 'قروض صغيرة لمحدودي الدخل واللي مش بيوصلوا للبنوك.' },
        { q: 'Identify the most relevant institution: (i) Opening a bank account (ii) Preparing for losses from accidents or illness (iii) Payments/transfers through a postal provider (iv) Authorized non-bank services like securities trading or microfinance.', qAr: 'حدد المؤسسة الأنسب لكل احتياج.', aEn: '(i) Commercial bank (ii) Insurance company (iii) Postal service provider (Egypt Post) (iv) Non-bank financial institution', a: 'بنك تجاري – شركة تأمين – البريد – مؤسسة مالية غير مصرفية.' },
        { q: 'Explain what kind of state a virtuous cycle of the economy is.', qAr: 'اشرح الدورة الاقتصادية الإيجابية.', aEn: 'It is a state in which an increase in investment and employment leads to higher wages, which expands consumption, which increases corporate profits and tax revenue, which then supports more investment.', a: 'استثمار وتوظيف ← أجور ← استهلاك ← أرباح وضرائب ← استثمار تاني.' },
        { q: 'What factors may interrupt a virtuous cycle, and how do they affect it?', qAr: 'إيه العوامل اللي ممكن توقف الدورة؟', aEn: 'Weak demand or rising costs (also poor financing conditions or low productivity). If demand is weak or costs rise, corporate profits may not increase, making further investment and job creation less likely.', a: 'ضعف الطلب أو زيادة التكاليف ← أرباح أقل ← استثمار وتوظيف أقل.' },
        { q: 'Financial exclusion and financial inclusion are opposite terms. Explain the difference by contrasting them.', qAr: 'قارن بين الإقصاء والشمول المالي.', aEn: 'Financial exclusion is a situation in which people cannot access financial services because of economic, geographical, social, or digital factors, while financial inclusion is the idea that everyone should have access to financial services.', a: 'الإقصاء = عدم القدرة على الوصول للخدمات، الشمول = حق الجميع في الوصول.' },
        { q: "What is a Gam'eya? Explain one benefit and one risk.", qAr: 'ما الجمعية؟ اذكر فائدة وخطراً.', aEn: "A Gam'eya is an informal rotating savings and credit association (ROSCA) based on trust; members pay a fixed amount regularly and receive the collected amount in turn. Benefit: helps people who cannot access banks to save and get funds. Risk: some members may fail to pay, causing disputes.", a: 'جمعية دوارة غير رسمية. فايدتها الادخار، وخطرها إن حد ميدفعش.' },
        { q: 'A person has difficulty reaching a branch of a financial institution. Identify one service to improve their access and two risks to consider.', qAr: 'شخص صعب يوصل لفرع بنك: اقترح خدمة واذكر خطرين.', aEn: 'A mobile wallet (FinTech/smartphone payments). Risks: fraud and data security risks; also fees and service disruptions (and the need for digital literacy).', a: 'محفظة موبايل. المخاطر: نصب وأمن البيانات، ورسوم وتعطل الخدمة.' },
      ],
      quiz: [
        { q: 'Issuing stocks to investors is an example of:', options: ['Indirect finance', 'Direct finance', 'Microfinance', 'Insurance'], correct: 1, why: 'الشركة بتاخد من المستثمر مباشرة.' },
        { q: 'A bank lends depositors\' money to a company. This is:', options: ['Direct finance', 'Crowdfunding', 'Indirect finance', 'Speculation'], correct: 2, why: 'فيه بنك في النص.' },
        { q: 'Which institution does NOT accept deposits from ordinary people?', options: ['Commercial bank', 'Central bank', 'Egypt Post', 'Microfinance institution'], correct: 1, why: 'المركزي بيتعامل مع الحكومة والبنوك.' },
        { q: 'Insurance:', options: ['Eliminates risks', 'Prepares for economic losses caused by risks', 'Is a type of stock', 'Is issued by the central bank'], correct: 1, why: 'مش بيلغي الخطر.' },
        { q: 'In Egypt, non-bank financial markets are supervised by:', options: ['CBE', 'FRA', 'EGX', 'Egypt Post'], correct: 1, why: 'Financial Regulatory Authority.' },
        { q: 'In the virtuous cycle, an increase in investment and employment first leads to:', options: ['Higher tax revenue', 'Increase in wages', 'Lower consumption', 'Inflation'], correct: 1, why: 'الترتيب: استثمار ← أجور ← استهلاك ← أرباح وضرائب.' },
        { q: 'A Gam\'eya is:', options: ['A formal bank', 'An informal rotating savings association based on trust', 'A government bond', 'A crypto-asset'], correct: 1, why: 'ROSCA غير رسمية.' },
        { q: 'Many people each provide a small amount of money via the internet to support a project:', options: ['Crowdfunding', 'Microfinance', 'Bond', 'Indirect finance'], correct: 0, why: 'Crowdfunding.' },
        { q: 'Which is a risk of FinTech?', options: ['Shorter transaction times', 'Wider access', 'Data security risks', 'Convenience'], correct: 2, why: 'الباقي مزايا.' },
      ],
    },

    // ───────────────────────── Lesson 3
    {
      id: 3,
      en: 'Basic Structure of the Economy',
      ar: 'البنية الأساسية للاقتصاد',
      page: 9,
      overview:
        'أكتر درس فيه رسومات وحسابات في الوحدة: العرض والطلب ونقطة التوازن، أنواع الأسواق، المرونة، المؤشرات (GDP – CPI – البطالة – الميزان التجاري – سعر الصرف)، والأنظمة الاقتصادية والسياسات.',
      objectives: [
        'أفرق بين الاقتصاد الجزئي والكلي والدولي',
        'أقرأ رسم العرض والطلب وأحدد التوازن والفائض والعجز',
        'أحسب معدل النمو الاقتصادي وأفسر تغير سعر الصرف',
        'أفرق بين السياسة المالية والنقدية والأنظمة الاقتصادية',
      ],
      sections: [
        {
          en: 'Three Areas of Economics',
          ar: 'فروع الاقتصاد الثلاثة',
          enText: 'Microeconomics – Macroeconomics – International Economics',
          body: `- **الاقتصاد الجزئي {{Microeconomics}}**: قرارات الأفراد والشركات (العرض والطلب، المنافسة).
- **الاقتصاد الكلي {{Macroeconomics}}**: الاقتصاد ككل (GDP، التضخم، البطالة، السياسة المالية والنقدية).
- **الاقتصاد الدولي {{International Economics}}**: العلاقات بين الدول (التجارة، سعر الصرف، الميزان التجاري).`,
        },
        {
          en: 'Market Mechanisms and Prices',
          ar: 'آلية السوق والأسعار',
          enText: 'Market: a system in which sellers and buyers meet to exchange goods and services.',
          body: `**السوق {{Market}}**: نظام بيقابل فيه البايع والمشتري. **مش مجرد مكان**، ده نظام بيتحدد فيه السعر والكمية.

**العرض {{Supply (S)}}**: الكمية اللي الناس عايزة **تبيعها**. السعر يقل ← العرض يقل، السعر يزيد ← العرض يزيد ← منحنى العرض **صاعد لفوق** ↗.

**الطلب {{Demand (D)}}**: الكمية اللي الناس عايزة **تشتريها**. السعر يقل ← الطلب يزيد، السعر يزيد ← الطلب يقل ← منحنى الطلب **نازل لتحت** ↘.

**نقطة التوازن {{Equilibrium Point (E)}}**: تقاطع المنحنيين؛ الكمية المطلوبة = المعروضة. عندها **سعر التوازن {{Pe}}** و**كمية التوازن {{Qe}}**.

- **فائض عرض {{Excess Supply}}**: السعر **أعلى** من التوازن ← المعروض أكتر من المطلوب ← بضاعة متبقية ← السعر **ينزل**.
- **فائض طلب {{Excess Demand}}**: السعر **أقل** من التوازن ← المطلوب أكتر ← **نقص** ← السعر **يطلع**.
- القاعدة: السعر دايماً بيتحرك في اتجاه يقلل الفائض ويقرب من سعر التوازن (بشرط ثبات العوامل الأخرى).

**انتقال الطلب لليمين** (المنتج بقى مشهور: D1 ← D2) ← **سعر التوازن يزيد وكمية التوازن تزيد**.`,
        },
        {
          en: 'Market Competition & Price Elasticity',
          ar: 'المنافسة في السوق ومرونة السعر',
          enText: 'Price elasticity: the degree to which demand changes in response to a change in price.',
          body: `- **منافسة كاملة {{Perfect Competition}}**: شركات كتير بتتنافس بحرية؛ الشركات **بتتبع سعر السوق**.
- **احتكار {{Monopoly}}**: شركة **واحدة** مسيطرة؛ ليها تأثير كبير على السعر.
- **احتكار القلة {{Oligopoly}}**: **شركات قليلة** مسيطرة؛ بتحدد السعر وهي بتراعي تصرفات بعض.

**مرونة السعر {{Price Elasticity}}**: قد إيه الطلب بيتغير لما السعر يتغير.
- **منخفضة {{low}}** للضروريات (رز، دوا) ← هتشتريها مهما غليت.
- **عالية {{high}}** للحاجات اللي تقدر تعيش من غيرها (كماليات).`,
        },
        {
          en: 'Economic Indicators',
          ar: 'المؤشرات الاقتصادية',
          enText: 'GDP: the total value added generated through the production of goods and services within a country over a certain period.',
          body: `مفيش مؤشر واحد بيدّي الصورة كاملة؛ لازم نبص على كذا مؤشر مع بعض.

**الناتج المحلي الإجمالي {{GDP}}**: إجمالي **القيمة المضافة** من إنتاج السلع والخدمات **داخل الدولة** في فترة معينة.
- **GDP اسمي {{nominal}}**: بالأسعار الحالية.
- **GDP حقيقي {{real}}**: بعد استبعاد أثر تغير الأسعار.
- GDP لا يوضح **توزيع الدخل** ولا **جودة الحياة**.

**معدل النمو الاقتصادي {{Economic Growth Rate}}** = (GDP الحقيقي الحالي − السابق) ÷ السابق × 100
- مثال: من 100 لـ 105 ← (105−100)÷100×100 = **5%**

**مؤشر أسعار المستهلك {{CPI}}**: بيقيس تغير أسعار السلع والخدمات اللي بتشتريها الأسر. **معدل التضخم** = معدل زيادة الأسعار.
- ارتفاع مستمر = **تضخم {{Inflation}}**، انخفاض مستمر = **انكماش {{Deflation}}**.

**معدل البطالة {{Unemployment Rate}}**: نسبة اللي **عايزين وقادرين** يشتغلوا ومش لاقيين شغل. بيقل لما الاقتصاد يتحسن.

**الميزان التجاري {{Trade Balance}}**: الفرق بين الصادرات والواردات.
- صادرات > واردات ← **فائض {{surplus}}**. واردات > صادرات ← **عجز {{deficit}}**.

**الحساب الجاري {{Current Account}}**: تجارة السلع والخدمات + الدخل من/إلى الخارج + التحويلات الجارية.`,
        },
        {
          en: 'Foreign Exchange Rate',
          ar: 'سعر الصرف',
          enText: 'Foreign exchange rate: the rate at which one currency can be exchanged for another.',
          body: `**سعر الصرف {{Foreign Exchange Rate}}**: السعر اللي بتبدل بيه عملة بعملة.

**الدولار من 50 ← 52 جنيه:** الدولار **غلي** والجنيه **رخص**.
- منتج مستورد بـ 20 دولار: كان 20×50 = 1,000 جنيه ← بقى 20×52 = **1,040 جنيه**.

**الدولار من 50 ← 48 جنيه:** الدولار **رخص** والجنيه **غلي**.
- نفس المنتج: 20×48 = **960 جنيه**.

**مين يستفيد ومين يتضرر لما الدولار يغلى؟**
- ✅ المُصدّر اللي بياخد دولار، والأسرة اللي بتستلم تحويلات بالدولار ← بياخدوا جنيهات أكتر.
- ❌ اللي بيستورد أو بيشتري منتج مسعّر بالدولار ← بيدفع جنيهات أكتر.`,
        },
        {
          en: 'Economic Systems & Policies',
          ar: 'الأنظمة الاقتصادية والسياسات',
          enText: 'Fiscal policy uses government spending and taxation; monetary policy is the central bank\'s tools on money, credit, and interest rates.',
          body: `**سلسلة الإمداد {{Supply Chain}}**: رحلة المنتج من الخامات ← الإنتاج ← النقل ← البيع ← المستهلك. ولأنها **مترابطة عالمياً**، أي تعطيل في حتة بيأثر على العالم كله.

**أنواع الأنظمة الاقتصادية:**
- **اقتصاد السوق {{Market Economy}}**: الأسعار والإنتاج بالعرض والطلب.
- **الاقتصاد المخطط {{Planned Economy}}**: الحكومة بتحدد الإنتاج والأسعار.
- **الاقتصاد المختلط {{Mixed Economy}}**: سوق + تدخل حكومي.
- ملحوظة: دي نماذج مبسطة؛ في الواقع الدول بتخلط بدرجات مختلفة.

**الرواج الاقتصادي {{economic boom}}**: نشاط عالي ونمو عالي، لكن غالباً معاه **تضخم**، فالحكومة والبنك المركزي بيحاولوا يتحكموا في التباطؤ والسخونة الزايدة:
- **السياسة المالية {{Fiscal Policy}}**: **الحكومة** ← أدواتها **الإنفاق والضرائب**.
- **السياسة النقدية {{Monetary Policy}}**: **البنك المركزي** ← أدوات بتأثر على **النقود، وشروط الائتمان، وأسعار الفائدة**.
- تأثيرها مش فوري ومش مضمون.`,
        },
      ],
      terms: [
        { en: 'Microeconomics', ar: 'الاقتصاد الجزئي', def: 'قرارات الأفراد والشركات' },
        { en: 'Macroeconomics', ar: 'الاقتصاد الكلي', def: 'الاقتصاد ككل' },
        { en: 'International Economics', ar: 'الاقتصاد الدولي', def: 'العلاقات الاقتصادية بين الدول' },
        { en: 'Market', ar: 'السوق', def: 'نظام يلتقي فيه البائعون والمشترون' },
        { en: 'Supply', ar: 'العرض', def: 'الكمية التي يرغب الناس في بيعها' },
        { en: 'Demand', ar: 'الطلب', def: 'الكمية التي يرغب الناس في شرائها' },
        { en: 'Equilibrium Point', ar: 'نقطة التوازن', def: 'تقاطع منحنيي العرض والطلب' },
        { en: 'Equilibrium Price', ar: 'سعر التوازن', def: 'السعر عند نقطة التوازن' },
        { en: 'Equilibrium Quantity', ar: 'كمية التوازن', def: 'الكمية المتداولة عند التوازن' },
        { en: 'Excess Supply', ar: 'فائض العرض', def: 'المعروض أكبر من المطلوب (السعر أعلى من التوازن)' },
        { en: 'Excess Demand', ar: 'فائض الطلب', def: 'المطلوب أكبر من المعروض (نقص)' },
        { en: 'Perfect Competition', ar: 'المنافسة الكاملة', def: 'شركات كثيرة تتبع سعر السوق' },
        { en: 'Monopoly', ar: 'الاحتكار', def: 'شركة واحدة تسيطر على السوق' },
        { en: 'Oligopoly', ar: 'احتكار القلة', def: 'عدد قليل من الشركات يسيطر' },
        { en: 'Price Elasticity', ar: 'مرونة السعر', def: 'درجة تغير الطلب بتغير السعر' },
        { en: 'GDP', ar: 'الناتج المحلي الإجمالي', def: 'إجمالي القيمة المضافة داخل الدولة في فترة' },
        { en: 'Nominal GDP', ar: 'الناتج الاسمي', def: 'محسوب بالأسعار الجارية' },
        { en: 'Real GDP', ar: 'الناتج الحقيقي', def: 'بعد استبعاد أثر الأسعار' },
        { en: 'Economic Growth Rate', ar: 'معدل النمو الاقتصادي', def: 'نسبة تغير GDP الحقيقي عن السنة السابقة' },
        { en: 'CPI', ar: 'مؤشر أسعار المستهلك', def: 'يقيس تغير أسعار ما تشتريه الأسر' },
        { en: 'Deflation', ar: 'الانكماش', def: 'انخفاض مستمر في الأسعار' },
        { en: 'Unemployment Rate', ar: 'معدل البطالة', def: 'نسبة الراغبين القادرين على العمل وغير العاملين' },
        { en: 'Trade Balance', ar: 'الميزان التجاري', def: 'الفرق بين الصادرات والواردات' },
        { en: 'Surplus / Deficit', ar: 'فائض / عجز', def: 'صادرات أكبر / واردات أكبر' },
        { en: 'Current Account', ar: 'الحساب الجاري', def: 'تجارة السلع والخدمات والدخل والتحويلات الجارية' },
        { en: 'Foreign Exchange Rate', ar: 'سعر الصرف', def: 'سعر مبادلة عملة بأخرى' },
        { en: 'Supply Chain', ar: 'سلسلة الإمداد', def: 'مراحل المنتج من الخام حتى المستهلك' },
        { en: 'Market Economy', ar: 'اقتصاد السوق', def: 'الأسعار والإنتاج بالعرض والطلب' },
        { en: 'Planned Economy', ar: 'الاقتصاد المخطط', def: 'الحكومة تحدد الإنتاج والأسعار' },
        { en: 'Mixed Economy', ar: 'الاقتصاد المختلط', def: 'سوق مع تدخل حكومي' },
        { en: 'Fiscal Policy', ar: 'السياسة المالية', def: 'الحكومة تستخدم الإنفاق والضرائب' },
        { en: 'Monetary Policy', ar: 'السياسة النقدية', def: 'البنك المركزي يؤثر على النقود والائتمان والفائدة' },
      ],
      tricks: [
        '**S**upply = **S**ellers = منحنى **صاعد**. **D**emand = **D**own = منحنى **نازل**.',
        'السعر **فوق** التوازن ← **فائض عرض** ← السعر **ينزل**. السعر **تحت** التوازن ← **فائض طلب (نقص)** ← السعر **يطلع**. (الفائض دايماً بيرجّع السعر للتوازن)',
        'الطلب زاد (الرسم اتنقل يمين) ← **السعر ↑ والكمية ↑** الاتنين.',
        '**Fiscal = Finance ministry = الحكومة (ضرائب وإنفاق)**. **Monetary = Money = البنك المركزي (فائدة وائتمان)**.',
        'سعر الصرف: الرقم بتاع الجنيه **زاد** (50←55) يعني الجنيه **ضعف**. اللي **بيستلم دولار يكسب**، واللي **بيدفع دولار يخسر**.',
        'نسبة التغير دايماً: **(الجديد − القديم) ÷ القديم × 100**. اقسم على **القديم** مش الجديد!',
        'Real = بعد شيل الأسعار. لو السؤال بيقول "excluding the effects of price changes" ← Real.',
      ],
      examples: [
        {
          title: 'معدل النمو الاقتصادي',
          problem: 'Real GDP increases from 200 to 210 billion EGP. Find the growth rate.',
          steps: ['التغير = 210 − 200 = 10', 'القسمة على القديم: 10 ÷ 200 = 0.05', '× 100 = 5%'],
          answer: 'Growth rate = 5%',
        },
        {
          title: 'سعر الصرف (سؤال الكتاب g)',
          problem: 'Exchange rate changes from 1 USD = 50 EGP to 1 USD = 55 EGP. Who benefits: a household receiving 100 USD, or a person buying a 20 USD product?',
          steps: [
            'الأسرة: 100×50 = 5,000 ← بقت 100×55 = 5,500 جنيه ← **استفادت**',
            'المشتري: 20×50 = 1,000 ← بقى 20×55 = 1,100 جنيه ← **عبء زاد**',
          ],
          answer: 'Answer: A (household benefits; buyer\'s burden increases).',
        },
        {
          title: 'مقارنة السنوات (سؤال الكتاب h)',
          problem: 'Year A: growth 4%, inflation 7%, unemployment 9%. Year B: 2%, 12%, 10%. Year C: 3%, 6%, 8%.',
          steps: [
            'A vs B: A نموها أعلى (4% > 2%) وتضخمها أقل (7% < 12%) ← A أحسن من B',
            'الأكثر توازناً: C ← أقل تضخم (6%) وأقل بطالة (8%) مع نمو معقول (3%)',
            'قصور: المؤشرات دي مش بتوضح توزيع الدخل ولا جودة الحياة',
          ],
          answer: 'Year C is the most balanced: lowest inflation (6%) and lowest unemployment (8%) with moderate growth. Limitation: these indicators do not show income distribution or quality of life.',
        },
      ],
      mistakes: [
        'القسمة على الرقم الجديد في نسبة التغير ❌.',
        'الخلط بين Fiscal و Monetary ❌ — راجع التريك.',
        'قول إن السوق "مكان" بس ❌ — السوق نظام.',
        'قول إن GDP بيقيس جودة الحياة ❌.',
      ],
      tryQs: [
        { q: 'Explain what a market is.', qAr: 'اشرح السوق.', aEn: 'A market is a system or framework in which sellers and buyers meet to exchange goods and services. It is not merely a physical place but a system in which prices and quantities are determined through interactions between buyers and sellers.', a: 'نظام يتقابل فيه البايع والمشتري ويتحدد فيه السعر والكمية، مش مجرد مكان.' },
        { q: 'Price at (i) is above equilibrium (D1, S fixed). How is the price likely to change? Why?', qAr: 'السعر عند (i) أعلى من التوازن، هيتغير إزاي؟', aEn: 'The price is likely to fall, because at a price higher than the equilibrium price there is excess supply (quantity supplied exceeds quantity demanded), so sellers lower the price toward the equilibrium price.', a: 'هينزل بسبب فائض العرض.' },
        { q: 'Price at (ii) is below equilibrium. How is the price likely to change? Why?', qAr: 'السعر عند (ii) أقل من التوازن، هيتغير إزاي؟', aEn: 'The price is likely to rise, because at a price lower than the equilibrium price there is excess demand (a shortage), so the price rises toward the equilibrium price.', a: 'هيطلع بسبب فائض الطلب (نقص).' },
        { q: 'Demand shifts right from D1 to D2. How do equilibrium price and quantity change?', qAr: 'الطلب انتقل يمين، إيه اللي يحصل للتوازن؟', aEn: 'Both the equilibrium price and the equilibrium quantity increase.', a: 'السعر والكمية الاتنين يزيدوا.' },
        { q: 'Explain what kind of situation a monopoly is.', qAr: 'اشرح الاحتكار.', aEn: 'A monopoly is a state in which a single firm dominates the market and has substantial influence over the market price.', a: 'شركة واحدة مسيطرة وبتأثر على السعر.' },
        { q: 'Explain what GDP is and the difference between nominal GDP and real GDP.', qAr: 'اشرح GDP والفرق بين الاسمي والحقيقي.', aEn: 'GDP is the total value added generated through the production of goods and services within a country over a certain period. Nominal GDP is calculated using current prices, while real GDP removes the effects of price changes.', a: 'القيمة المضافة داخل الدولة؛ الاسمي بالأسعار الجارية والحقيقي بعد استبعاد الأسعار.' },
        { q: 'Explain what CPI is.', qAr: 'اشرح CPI.', aEn: 'The Consumer Price Index measures changes in the prices of goods and services purchased by households.', a: 'بيقيس تغير أسعار مشتريات الأسر.' },
        { q: 'Explain what it means for Country A to have a "trade surplus" with Country B, using "value of imports" and "value of exports."', qAr: 'معنى الفائض التجاري.', aEn: 'It means that the value of exports from Country A to Country B is greater than the value of imports from Country B to Country A.', a: 'قيمة صادرات A لـ B أكبر من قيمة وارداتها منها.' },
        { q: '1 USD = 50 EGP → 55 EGP. Choose who benefits and whose burden increases (household receiving 100 USD / person buying a 20 USD product).', qAr: 'مين يستفيد ومين عبئه يزيد؟', aEn: 'A. The household receiving 100 USD benefits (5,000 → 5,500 EGP); the person purchasing the 20 USD product faces a higher burden (1,000 → 1,100 EGP).', a: 'الاختيار A.' },
        { q: 'Compare Year A and Year B using two indicators; choose the most balanced year; state a limitation.', qAr: 'قارن السنوات واذكر قصور المؤشرات.', aEn: 'Year A has a higher growth rate (4% vs 2%) and lower inflation (7% vs 12%) than Year B. Year C seems most balanced: lowest inflation (6%) and lowest unemployment (8%) with moderate growth (3%). Limitation: these indicators do not show income distribution or people\'s quality of life.', a: 'شوف المثال المحلول.' },
        { q: 'Explain what fiscal policy is and identify the main tools used by the government.', qAr: 'اشرح السياسة المالية وأدواتها.', aEn: 'Fiscal policy is when the government uses spending and taxation as tools to influence economic activity.', a: 'الحكومة تستخدم الإنفاق والضرائب.' },
        { q: 'Explain what monetary policy is and identify the areas the central bank seeks to influence.', qAr: 'اشرح السياسة النقدية.', aEn: 'Monetary policy is when the central bank uses tools that influence money, credit conditions, and interest rates.', a: 'البنك المركزي يؤثر على النقود والائتمان والفائدة.' },
        { q: 'Explain, using "supply chain," why disruption in one part of the world can affect the whole world.', qAr: 'ليه تعطل التوزيع في مكان يأثر على العالم؟', aEn: 'A supply chain is the series of processes from raw materials through production, transportation, and sales to consumers. Because supply chains are globally interconnected, a disruption in one area can affect production and distribution everywhere.', a: 'سلاسل الإمداد مترابطة عالمياً.' },
      ],
      quiz: [
        { q: 'The supply curve slopes:', options: ['Downward', 'Upward', 'Horizontally', 'Vertically'], correct: 1, why: 'السعر يزيد ← العرض يزيد.' },
        { q: 'When the price is higher than the equilibrium price, there is:', options: ['Excess demand', 'Excess supply', 'A shortage', 'Equilibrium'], correct: 1, why: 'المعروض أكتر.' },
        { q: 'If excess demand exists, the price tends to:', options: ['Fall', 'Rise', 'Stay the same', 'Become zero'], correct: 1, why: 'النقص يرفع السعر.' },
        { q: 'A few firms dominate the market and consider each other\'s actions:', options: ['Monopoly', 'Perfect competition', 'Oligopoly', 'Planned economy'], correct: 2, why: 'Oligo = قليل.' },
        { q: 'Price elasticity for necessities tends to be:', options: ['High', 'Low', 'Infinite', 'Negative'], correct: 1, why: 'الضروريات بنشتريها مهما غليت.' },
        { q: 'Real GDP grows from 100 to 105. The growth rate is:', options: ['105%', '0.05%', '5%', '50%'], correct: 2, why: '(105−100)/100×100.' },
        { q: 'Sustained price decreases are called:', options: ['Inflation', 'Deflation', 'Hyperinflation', 'Recession'], correct: 1, why: 'Deflation.' },
        { q: 'Imports exceed exports. This is a trade:', options: ['Surplus', 'Deficit', 'Balance', 'Boom'], correct: 1, why: 'واردات أكبر = عجز.' },
        { q: '1 USD = 50 EGP → 48 EGP. A 20 USD product now costs:', options: ['1,040 EGP', '1,000 EGP', '960 EGP', '980 EGP'], correct: 2, why: '20 × 48 = 960.' },
        { q: 'The government uses spending and taxation. This is:', options: ['Monetary policy', 'Fiscal policy', 'Trade policy', 'Planned economy'], correct: 1, why: 'Fiscal = الحكومة.' },
        { q: 'A market economy with government intervention is a:', options: ['Planned economy', 'Mixed economy', 'Market economy', 'Monopoly'], correct: 1, why: 'Mixed.' },
      ],
    },

    // ───────────────────────── Lesson 4
    {
      id: 4,
      en: 'Understanding Zakat',
      ar: 'فهم الزكاة',
      page: 13,
      overview:
        'الدرس ده مراجَع ومعتمد من الأزهر الشريف. بيشرح الزكاة كفريضة دينية ونظام اقتصادي اجتماعي: شروطها، نسبها، مصارفها الثمانية، والفرق بينها وبين الصدقة، ومبادئ التمويل الإسلامي (المرابحة – المضاربة – الصكوك).',
      objectives: [
        'أعرّف الزكاة وأفرق بينها وبين الصدقة',
        'أحفظ شروط وجوب الزكاة ونسبها',
        'أعدد المصارف الثمانية',
        'أشرح الآثار الاقتصادية والاجتماعية للزكاة ومفاهيم التمويل الإسلامي',
      ],
      sections: [
        {
          en: 'What Is Zakat?',
          ar: 'ما هي الزكاة؟',
          enText: 'Zakat: one of the Five Pillars of Islam… It is not merely a donation, but a religious obligation.',
          body: `**الزكاة {{Zakat}}**: ركن من **أركان الإسلام الخمسة**. نظام **إلزامي** فيه المسلم اللي عنده مال فوق حد معين بيدفع جزء منه علشان يتوزع في المجتمع.
- مش مجرد تبرع، دي **فريضة دينية {{religious obligation}}**، وكمان **تطهير للمال** وبتحقق **العدالة الاجتماعية {{social justice}}**.
- بتقلل الفقر، وبتخلي الأغنياء يحسوا بـ**المسؤولية الاجتماعية {{social responsibility}}**.

**آثارها الاقتصادية:**
- **تشجيع استخدام رأس المال**: بتوجه المال مش للادخار بس لكن كمان لـ **الاستثمار {{investment}}** (لأن المال المكنوز بتاكله الزكاة).
- **تنشيط الاقتصاد**: استهلاك المستحقين بيخلق **طلب {{demand}}**.

**الصدقة {{Sadaqah}}**: عمل خيري **تطوعي** مختلف عن الزكاة. المبلغ والوقت والمستفيد **حسب رغبة المتصدق**، وممكن تتدفع لغير المسلمين كمان.`,
        },
        {
          en: 'Who Pays? Conditions & Rates',
          ar: 'من يدفع؟ الشروط والنسب',
          enText: 'Financial assets: 2.5% … Crops: 10% natural irrigation, 5% artificial irrigation.',
          body: `**شروط الوجوب {{Conditions}}:**
- أن يكون **مسلماً {{Muslim}}**
- بلوغ **النصاب {{nisab}}** (تقليدياً ما يعادل حوالي **85 جرام ذهب**)
- مرور **سنة هجرية {{one year}}** (حَوَلان الحول)، **ما عدا الزروع والثمار فيوم الحصاد**
- **الملك التام** وأن يكون **زائداً عن الحاجات الأساسية**
- الشروط دي بتحمي أساسيات المعيشة وبتضمن عبء عادل.

**الأنواع والنسب {{Types and Rates}}:**
- **الأموال {{Financial assets}}**: **2.5%** بعد مرور سنة هجرية وبلوغ النصاب.
- **الذهب والفضة**: **2.5%** عند بلوغ النصاب.
- **الزروع**: **10%** لو بتتسقي **طبيعي** (مطر/أنهار)، و**5%** لو **ري صناعي** (بمجهود وتكلفة).
- **العقارات**: **مفيش زكاة على بيت السكن**، الزكاة على **الإيجار {{rental income}}** أو العقار المعد لـ **التجارة {{trade}}**.
- **السلع والأسهم**: بتتحسب حسب **الغرض** (تجارة أو استثمار) والقيمة.
- الحالات الفردية تُرجع لعالم شرعي مؤهل للفتوى.

**زكاة الفطر {{Zakat al-Fitr}}**: واجبة **قبل صلاة عيد الفطر** لدعم الفقراء. أصلها طعام، وأجاز العلماء إخراج قيمتها نقداً.`,
        },
        {
          en: 'Who Receives Zakat? (8 Categories)',
          ar: 'مصارف الزكاة الثمانية',
          enText: 'Zakat is distributed to specific categories defined by Islamic law and the Quran.',
          body: `﴿إنما الصدقات للفقراء والمساكين والعاملين عليها والمؤلفة قلوبهم وفي الرقاب والغارمين وفي سبيل الله وابن السبيل﴾ [التوبة: 60]

1. **الفقراء {{The poor}}**: مش قادرين يوفروا احتياجاتهم الأساسية.
2. **المساكين {{The needy}}**: عندهم حاجة بس مش كفاية.
3. **العاملون عليها {{Zakat administrators}}**: المسؤولين عن جمعها وتوزيعها.
4. **المؤلفة قلوبهم {{Those whose hearts are to be reconciled}}**: لتأليف قلوبهم أو تقوية إيمانهم.
5. **في الرقاب {{The freeing of those in bondage}}**: تحرير الناس من العبودية.
6. **الغارمون {{The indebted}}**: عليهم ديون مش قادرين يسددوها.
7. **في سبيل الله {{In the cause of Allah}}**.
8. **ابن السبيل {{Stranded travelers}}**: مسافر انقطع ومعهوش يرجع بلده.`,
        },
        {
          en: 'Socioeconomic Functions & Islamic Finance',
          ar: 'الوظائف الاجتماعية والاقتصادية والتمويل الإسلامي',
          enText: 'In Islam, earning profit by charging interest on loans, known as riba, is prohibited.',
          body: `**وظائف الزكاة الاجتماعية والاقتصادية:**
- تقليل **عدم المساواة الاقتصادية {{economic inequality}}**
- دعم **الفئات الضعيفة {{socially vulnerable people}}**
- تقوية **الثقة داخل المجتمع {{trust within the community}}**

**التمويل الإسلامي {{Islamic Finance}}**: **الربا {{riba}}** (الربح من فوائد القروض) **محرم**. التمويل الإسلامي بيربط العائد بأصول وخدمات حقيقية أو **مشاركة في المخاطر**. الاسم لوحده مش كفاية؛ لازم الشروط والتطبيق الفعلي يكونوا متوافقين مع الشريعة.

- **المرابحة {{Murabaha}}**: المؤسسة **تشتري أصل وتبيعه للعميل**؛ سعر الشراء الأصلي + **هامش الربح** + جدول السداد **معلنين ومتفق عليهم مقدماً**.
- **المضاربة {{Mudarabah}}**: طرف بيقدم **رأس المال** وطرف بيدير **الشغل**؛ الأرباح بنسبة متفق عليها، والمخاطر حسب العقد. (مشاركة في المخاطر)
- **الصكوك {{Sukuk}}**: شهادات استثمار متوافقة مع الشريعة **مرتبطة بأصول/أنشطة محددة**؛ المستثمر بياخد **عائد الأصل** مش فائدة قرض.`,
        },
      ],
      terms: [
        { en: 'Zakat', ar: 'الزكاة', def: 'ركن إلزامي يُخرج فيه جزء من المال لإعادة توزيعه' },
        { en: 'Religious obligation', ar: 'فريضة دينية', def: 'واجب ديني وليس تبرعاً' },
        { en: 'Social justice', ar: 'العدالة الاجتماعية', def: 'توزيع عادل للثروة في المجتمع' },
        { en: 'Social responsibility', ar: 'المسؤولية الاجتماعية', def: 'إحساس الأغنياء بواجبهم تجاه المجتمع' },
        { en: 'Sadaqah', ar: 'الصدقة', def: 'عمل خيري تطوعي' },
        { en: 'Nisab', ar: 'النصاب', def: 'الحد الأدنى للمال الواجب فيه الزكاة (≈85 جم ذهب)' },
        { en: 'Zakat al-Fitr', ar: 'زكاة الفطر', def: 'تُخرج قبل صلاة عيد الفطر' },
        { en: 'Natural irrigation', ar: 'الري الطبيعي', def: 'زكاة الزرع 10%' },
        { en: 'Artificial irrigation', ar: 'الري الصناعي', def: 'زكاة الزرع 5%' },
        { en: 'Rental income', ar: 'دخل الإيجار', def: 'تجب فيه الزكاة لا في بيت السكن' },
        { en: 'The poor', ar: 'الفقراء', def: 'لا يستطيعون تلبية احتياجاتهم الأساسية' },
        { en: 'The needy', ar: 'المساكين', def: 'لديهم بعض المال غير الكافي' },
        { en: 'The indebted', ar: 'الغارمون', def: 'مثقلون بديون لا يستطيعون سدادها' },
        { en: 'Stranded travelers', ar: 'ابن السبيل', def: 'مسافر انقطعت به السبل' },
        { en: 'Economic inequality', ar: 'عدم المساواة الاقتصادية', def: 'الفجوة بين الأغنياء والفقراء' },
        { en: 'Riba', ar: 'الربا', def: 'الربح من الفائدة على القروض – محرم' },
        { en: 'Murabaha', ar: 'المرابحة', def: 'شراء أصل وإعادة بيعه بربح معلن' },
        { en: 'Mudarabah', ar: 'المضاربة', def: 'طرف بالمال وطرف بالعمل والربح بنسبة متفق عليها' },
        { en: 'Sukuk', ar: 'الصكوك', def: 'شهادات استثمار مرتبطة بأصول حقيقية' },
      ],
      tricks: [
        'الأرقام: **2.5** للمال والذهب، **10** للري الطبيعي، **5** للري الصناعي. تريك: **"المطر ببلاش ← 10، الري بفلوس ← 5"** (كل ما المجهود أكبر النسبة أقل).',
        'شروط الوجوب بكلمة **"منحـ"**: **م**سلم – **ن**صاب – **حـ**ول (سنة). + ملك تام وزائد عن الحاجة.',
        'المصارف الثمانية احفظ الآية؛ والترتيب في الكتاب نفس ترتيب الآية.',
        'زكاة ولا صدقة؟ لو فيه **إلزام + نسبة + شروط** ← زكاة. لو **حسب رغبتك وممكن لغير المسلم** ← صدقة.',
        '**مرابحة = بيع بربح معلن** (Murabaha → Mark-up). **مضاربة = مال من واحد وشغل من التاني**. **صكوك = عائد أصل مش فائدة**.',
        'الزرع استثناء من الحول: **يوم الحصاد**.',
      ],
      examples: [
        {
          title: 'حساب زكاة المال',
          problem: 'Someone has 200,000 EGP in savings held for one full Hijri year, above the nisab. Calculate the zakat.',
          steps: ['النسبة = 2.5% = 0.025', '200,000 × 0.025 = 5,000'],
          answer: 'Zakat = 5,000 EGP',
        },
        {
          title: 'زكاة الزروع',
          problem: 'A farmer harvests crops worth 40,000 EGP using artificial irrigation. What is the zakat?',
          steps: ['ري صناعي ← 5%', '40,000 × 0.05 = 2,000'],
          answer: 'Zakat = 2,000 EGP (if natural irrigation: 4,000 EGP)',
        },
      ],
      mistakes: [
        'قول إن فيه زكاة على البيت اللي ساكن فيه ❌.',
        'الخلط بين 10% و 5% في الزروع ❌.',
        'اعتبار الزكاة "تبرع" ❌ — هي فريضة.',
      ],
      tryQs: [
        { q: 'Explain why zakat can be said to play a role in achieving social justice.', qAr: 'لماذا تحقق الزكاة العدالة الاجتماعية؟', aEn: 'Because Muslims who possess wealth above a certain level contribute a portion of it, which is redistributed to the poor and needy. This reduces poverty and economic inequality and makes the wealthy aware of their social responsibility.', a: 'لأنها بتعيد توزيع المال من الأغنياء للفقراء وتقلل الفقر وعدم المساواة.' },
        { q: 'Explain why zakat is considered to have a positive effect on the economy.', qAr: 'لماذا للزكاة أثر إيجابي على الاقتصاد؟', aEn: 'It encourages capital use by directing wealth not only to savings but also to investment, and it stimulates economic activity because the consumption of recipients creates demand.', a: 'بتشجع الاستثمار بدل الكنز، واستهلاك المستحقين بيخلق طلب.' },
        { q: 'Explain when the obligation to pay zakat arises, from the perspectives of "faith," "amount of assets," and "period of asset ownership."', qAr: 'متى تجب الزكاة؟', aEn: 'Faith: the person must be a Muslim. Amount: the wealth must reach the nisab (about 85 grams of gold), fully owned and above basic needs. Period: the wealth must be held for one Hijri year (crops are due on the day of harvest).', a: 'مسلم + نصاب + حول هجري (الزرع يوم الحصاد).' },
        { q: 'State the zakat rate: (i) financial assets (ii) gold and silver (iii) crops with natural irrigation (iv) crops with artificial irrigation.', qAr: 'اذكر نسب الزكاة.', aEn: '(i) 2.5% (ii) 2.5% (iii) 10% (iv) 5%', a: '2.5% – 2.5% – 10% – 5%' },
        { q: 'State the eight categories specified in the Quran to which zakat may be distributed.', qAr: 'اذكر مصارف الزكاة الثمانية.', aEn: 'The poor, the needy, zakat administrators, those whose hearts are to be reconciled, the freeing of those in bondage, the indebted, in the cause of Allah, and stranded travelers.', a: 'الفقراء، المساكين، العاملون عليها، المؤلفة قلوبهم، في الرقاب، الغارمون، في سبيل الله، ابن السبيل.' },
        { q: 'Explain what social functions zakat performs through the redistribution of wealth.', qAr: 'ما الوظائف الاجتماعية للزكاة؟', aEn: 'It reduces economic inequality, supports socially vulnerable people, and strengthens trust within the community.', a: 'تقليل عدم المساواة، دعم الضعفاء، تقوية الثقة في المجتمع.' },
      ],
      quiz: [
        { q: 'Zakat on financial assets is:', options: ['10%', '5%', '2.5%', '20%'], correct: 2, why: '2.5%.' },
        { q: 'Zakat on crops grown with artificial irrigation is:', options: ['2.5%', '5%', '10%', '0%'], correct: 1, why: 'ري صناعي = 5%.' },
        { q: 'The nisab is traditionally equivalent to about:', options: ['50 g of gold', '85 g of gold', '100 g of silver', '1 kg of gold'], correct: 1, why: '85 جرام ذهب.' },
        { q: 'Zakat on crops becomes due:', options: ['After one Hijri year', 'On the day of harvest', 'At Eid al-Fitr', 'Monthly'], correct: 1, why: 'استثناء: يوم الحصاد.' },
        { q: 'Which is TRUE about sadaqah?', options: ['It is mandatory at 2.5%', 'It may be given to non-Muslims', 'It requires the nisab', 'It is paid before Eid prayer only'], correct: 1, why: 'تطوعية وممكن لغير المسلمين.' },
        { q: 'Zakat is NOT imposed on:', options: ['Rental income', 'Property for trade', 'Residential property', 'Gold'], correct: 2, why: 'بيت السكن لا زكاة عليه.' },
        { q: 'A financial institution buys an asset and resells it to a customer with a disclosed profit margin:', options: ['Mudarabah', 'Murabaha', 'Sukuk', 'Riba'], correct: 1, why: 'Murabaha.' },
        { q: 'One party provides capital and another manages the business; profits are shared by an agreed ratio:', options: ['Murabaha', 'Takaful', 'Mudarabah', 'Bond'], correct: 2, why: 'Mudarabah.' },
        { q: '"The indebted" refers to:', options: ['Zakat collectors', 'Those burdened with debts they cannot repay', 'Stranded travelers', 'The needy'], correct: 1, why: 'الغارمون.' },
      ],
    },
  ],
}
