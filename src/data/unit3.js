// الوحدة الثالثة: التمويل الشخصي والائتمان واتخاذ القرار
export const unit3 = {
  id: 3,
  en: 'Personal Finance, Credit, and Decision Making',
  ar: 'التمويل الشخصي والائتمان واتخاذ القرار',
  icon: '👛',
  lessons: [
    // ───────────────────────── Lesson 9
    {
      id: 9,
      en: 'Budgeting and Resource Allocation',
      ar: 'الميزانية وتوزيع الموارد',
      page: 28,
      overview:
        'الميزانية وجدول الإيرادات والمصروفات، قاعدة 50/30/20، الفرق بين الاحتياجات والرغبات، الإنفاق الإلزامي والاختياري، الأهداف المالية، المقايضة (Trade-off) وتكلفة الفرصة، وصندوق الطوارئ.',
      objectives: [
        'أعمل جدول إيرادات ومصروفات وأحدد فائض أو عجز',
        'أطبق قاعدة 50/30/20 وأعرف مميزاتها وحدودها',
        'أفرق بين Needs و Wants والإنفاق الإلزامي والاختياري',
        'أخطط للادخار (أهداف قصيرة/متوسطة/طويلة + طوارئ 3–6 شهور)',
      ],
      sections: [
        {
          en: 'What Is a Budget?',
          ar: 'ما هي الميزانية؟',
          enText: 'Budget: estimating income and expenditure in advance and deciding how to use money.',
          body: `**الميزانية {{Budget}}**: تقدير الدخل والمصروفات **مقدماً** وتحديد هتصرف فلوسك إزاي.

**فوايدها:**
- تفهم التوازن بين **الدخل والمصروفات {{income and expenditure}}** ← تقلل الصرف اللي ملوش لازمة ← يفضل مكان لـ **الادخار والاستثمار**.
- تخطط للمصاريف الكبيرة (أحداث الحياة) وتعرف هل المصاريف المفاجئة في مقدرتك.
- مش بس توفير؛ دي **دليل لتحديد أولويات الصرف**.

**جدول الإيرادات والمصروفات {{Income and Expenditure Statement}}**: جدول فيه الدخل والمصروفات المتوقعة.
- **الرصيد = الدخل − المصروفات**
- موجب ← **فائض {{Surplus}}**، سالب ← **عجز {{Deficit}}**.
- مثال الكتاب: مصروف 500 ـ (أكل 200 + مواصلات 50 + أخرى 150 = 400) ← فائض **100 جنيه**.

**قاعدة 50/30/20 {{50/30/20 Rule}}**:
- **50%** للضروريات **{{necessary items}}**
- **30%** للرغبات **{{desired items}}**
- **20%** للادخار **{{savings}}**
- ميزتها: بتمنع عدم التوازن في الصرف. حدودها: **مجرد إرشاد عام**، لازم تتعدل حسب دخل كل أسرة وظروفها.`,
        },
        {
          en: 'Needs and Wants',
          ar: 'الاحتياجات والرغبات',
          enText: 'The same thing may be either a need or a want depending on the circumstances.',
          body: `- **الاحتياجات {{Needs}}**: مصاريف أساسية للحياة (أكل، سكن).
- **الرغبات {{Wants}}**: مصاريف بتجمّل الحياة (ترفيه، هوايات).
- ⚠️ التفرقة **مش بالسلعة نفسها** لكن **بالظروف**: جزمة محتاجها للحياة اليومية = Need، لكن جزمة ماركة جديدة وعندك واحدة كويسة = Want.

- **إنفاق إلزامي {{Mandatory Spending}}**: مصاريف أساسية بتقابل الـ Needs (بس مش دايماً تقدر تحددها بشكل قاطع).
- **إنفاق اختياري {{Discretionary Spending}}**: تقدر تعدله حسب حكمك، بيقابل الـ Wants.
- **أول خطوة لمراجعة الميزانية = راجع الإنفاق الاختياري.**
- قرارات الناس في Needs و Wants بتخلق **طلب السوق {{market demand}}**؛ فالشركات لازم تفهمها كويس.`,
        },
        {
          en: 'Allocation of Limited Resources',
          ar: 'توزيع الموارد المحدودة',
          enText: 'The target for an emergency fund is to secure 3–6 months of living expenses.',
          body: `**الهدف المالي {{Financial Goal}}**: مبلغ مستهدف وخطة ادخار علشان تحقق حاجة عايزها:
- **قصير المدى**: حوالي 1–3 سنين
- **متوسط المدى**: حوالي 3–10 سنين
- **طويل المدى**: 10 سنين أو أكتر

**المقايضة/الموازنة {{Trade-off}}**: علاقة إنك علشان تاخد حاجة لازم تتنازل عن حاجة تانية. (عايز تحوّش؟ يبقى مش هتشتري حاجة النهارده)
**تكلفة الفرصة البديلة {{Opportunity Cost}}**: قيمة اللي اتنازلت عنه. لما يكون فيه رغبتين في Trade-off، العقلاني إنك تختار الأكثر إشباعاً بعد ما تحسب تكلفة الفرصة.

**صندوق الطوارئ {{Emergency Funds}}**: فلوس متحوشة **من غير غرض محدد** للظروف المفاجئة (مرض، فقدان شغل).

**أولويات الادخار:**
- الـ 20% بتوع الادخار يتقسموا: **ادخار للأهداف + صندوق طوارئ**.
- الأهداف: الأولوية للـ **أقرب موعد {{earliest deadlines}}**.
- صندوق الطوارئ المستهدف: **3–6 شهور من مصاريف المعيشة**.
- (الإرشادات دي للكبار؛ مش لازم تتطبق حرفياً على طلاب الثانوي.)`,
        },
      ],
      terms: [
        { en: 'Budget', ar: 'الميزانية', def: 'تقدير الدخل والمصروفات مقدماً' },
        { en: 'Income and Expenditure Statement', ar: 'جدول الإيرادات والمصروفات', def: 'جدول لمراجعة التوازن المالي' },
        { en: 'Balance', ar: 'الرصيد', def: 'الدخل − المصروفات' },
        { en: 'Surplus', ar: 'فائض', def: 'رصيد موجب' },
        { en: 'Deficit', ar: 'عجز', def: 'رصيد سالب' },
        { en: '50/30/20 Rule', ar: 'قاعدة 50/30/20', def: '50% ضروريات، 30% رغبات، 20% ادخار' },
        { en: 'Needs', ar: 'الاحتياجات', def: 'مصاريف أساسية للحياة' },
        { en: 'Wants', ar: 'الرغبات', def: 'مصاريف تجمّل الحياة' },
        { en: 'Mandatory Spending', ar: 'إنفاق إلزامي', def: 'مصاريف أساسية تقابل الاحتياجات' },
        { en: 'Discretionary Spending', ar: 'إنفاق اختياري', def: 'مصاريف قابلة للتعديل تقابل الرغبات' },
        { en: 'Market demand', ar: 'طلب السوق', def: 'ينشأ من قرارات الاحتياجات والرغبات' },
        { en: 'Financial Goal', ar: 'الهدف المالي', def: 'مبلغ مستهدف وخطة ادخار' },
        { en: 'Trade-off', ar: 'المفاضلة (الموازنة)', def: 'الحصول على شيء يتطلب التخلي عن آخر' },
        { en: 'Opportunity Cost', ar: 'تكلفة الفرصة البديلة', def: 'قيمة ما تم التخلي عنه' },
        { en: 'Emergency Funds', ar: 'صندوق الطوارئ', def: 'أموال للظروف المفاجئة (3–6 شهور)' },
      ],
      tricks: [
        '50/30/20 = **"نص للضروري، تلت تقريباً للمزاج، خُمس للحوش"**.',
        'احسب بسرعة: دخل 3,000 ← 1,500 / 900 / 600.',
        'Needs vs Wants: اسأل نفسك **4 أسئلة الكتاب**: الغرض؟ فيه بديل؟ مستعجل؟ في مقدرتي؟',
        'صندوق الطوارئ = **3–6 شهور**. الأهداف قصيرة = **1–3** سنين، متوسطة = **3–10**، طويلة = **10+**.',
        'أول حاجة تقلصها في الميزانية = **Discretionary (Wants)**.',
      ],
      examples: [
        {
          title: 'تطبيق 50/30/20',
          problem: 'Monthly income = 2,400 EGP. Apply the 50/30/20 rule.',
          steps: ['ضروريات 50% = 1,200', 'رغبات 30% = 720', 'ادخار 20% = 480'],
          answer: 'Needs 1,200 – Wants 720 – Savings 480 EGP',
        },
        {
          title: 'سؤال الكتاب (h): تعديل الميزانية',
          problem: 'Available 1,200 EGP: Transportation 500, Learning materials 250, Mobile data 180, Lunch 220, Savings goal 150.',
          steps: [
            'المجموع = 500+250+180+220+150 = **1,300** > 1,200 ← **عجز 100 جنيه**',
            'قبل التعديل نتأكد: هل المبالغ دقيقة؟ مين فيهم ضروري؟ ينفع نلاقي مواصلات أرخص أو باقة أرخص؟ موعد هدف الادخار؟',
            'تعديل مقترح: مواصلات 500 (ضروري)، كتب 250 (ضروري)، باقة 150 (أرخص)، غدا 200 (أكل من البيت أحياناً)، ادخار 100',
            'المجموع الجديد = 500+250+150+200+100 = **1,200** ✓',
            'المقايضة: هدف الادخار هيتأخر شوية، والباقة أقل',
          ],
          answer: 'Problem: total expenses (1,300) exceed available money (1,200) → deficit of 100 EGP. Revised: Transport 500, Materials 250, Data 150, Lunch 200, Savings 100 = 1,200. Trade-off: less data and a slower savings goal in exchange for covering all essentials.',
        },
      ],
      mistakes: [
        'التعامل مع 50/30/20 كقانون ثابت ❌ — هو إرشاد مرن.',
        'تصنيف السلعة Need أو Want من غير ما تبص على الظروف ❌.',
        'إلغاء الادخار كله بدل ما تقلله ❌ (حافظ على ادخار واقعي).',
      ],
      tryQs: [
        { q: 'Explain what benefits can be gained from making a budget.', qAr: 'فوائد عمل الميزانية.', aEn: 'A budget helps people understand the balance between income and expenditure, reduce unnecessary spending, create room for savings and investment, plan for major future expenses, judge whether unexpected expenses are affordable, and prioritize spending.', a: 'توازن، تقليل الهدر، ادخار، تخطيط، أولويات.' },
        { q: 'Explain what the 50/30/20 rule is.', qAr: 'اشرح قاعدة 50/30/20.', aEn: 'It is a method of allocating income into necessary items (50%), desired items (30%), and savings (20%).', a: '50 ضروري، 30 رغبات، 20 ادخار.' },
        { q: 'Explain the benefits and limitations of the 50/30/20 rule.', qAr: 'مزايا وحدود القاعدة.', aEn: 'Benefit: it is a simple guideline that prevents imbalance in spending and supports sustainable financial management. Limitation: it is only a general guideline, so the allocation must be adjusted flexibly according to each household\'s income and living circumstances.', a: 'إرشاد بسيط بيمنع الخلل، لكن مش مناسب للكل ولازم يتعدل.' },
        { q: 'Explain what needs are.', qAr: 'ما الاحتياجات؟', aEn: 'Needs are essential expenses required to maintain life, such as food and housing.', a: 'مصاريف أساسية للحياة.' },
        { q: 'Explain what wants are.', qAr: 'ما الرغبات؟', aEn: 'Wants are expenses based on desires that enrich life, such as entertainment and hobbies.', a: 'مصاريف بتجمّل الحياة.' },
        { q: 'Need or want, mandatory or discretionary? A: basic mobile data plan for study. B: transport to a medical institution. C: a meal bought outside because there is no food at home.', qAr: 'صنّف المصروفات.', aEn: 'A: Need / mandatory – it is required for study and a basic plan has no cheaper alternative. B: Need / mandatory – health is urgent and essential. C: Need / mostly mandatory – food is essential and urgent since there is no food at home, but choosing an expensive meal would make part of it a want, so a cheap option should be chosen.', a: 'الثلاثة احتياجات أساسية، مع ملاحظة إن الوجبة الغالية تبقى رغبة.' },
        { q: 'Explain what kind of relationship between two things a trade-off refers to.', qAr: 'ما المقايضة Trade-off؟', aEn: 'A trade-off is a relationship in which obtaining one thing requires giving up another.', a: 'علشان تاخد حاجة لازم تسيب حاجة.' },
        { q: 'Budget: available 1,200; transport 500, materials 250, data 180, lunch 220, savings 150. (i) Problem? (ii) What to check? (iii) Revise. (iv) Trade-off?', qAr: 'سؤال الميزانية.', aEn: '(i) Total planned spending is 1,300 EGP, which exceeds 1,200 EGP → deficit of 100 EGP. (ii) Check whether the amounts are accurate, which items are essential, whether cheaper alternatives exist, and the deadline of the savings goal. (iii) Transport 500, materials 250, data 150, lunch 200, savings 100 = 1,200. (iv) Less data and a slower savings goal in exchange for covering essential needs.', a: 'شوف المثال المحلول.' },
      ],
      quiz: [
        { q: 'Income 500 EGP, expenditure 400 EGP. The balance is:', options: ['Deficit of 100', 'Surplus of 100', 'Zero', 'Surplus of 900'], correct: 1, why: '500 − 400 = +100.' },
        { q: 'In the 50/30/20 rule, 30% goes to:', options: ['Savings', 'Necessary items', 'Desired items', 'Taxes'], correct: 2, why: 'Wants = 30%.' },
        { q: 'Income 3,000 EGP. Savings under 50/30/20:', options: ['300', '600', '900', '1,500'], correct: 1, why: '20% × 3000.' },
        { q: 'The first step in reviewing a budget is to examine:', options: ['Mandatory spending', 'Discretionary spending', 'Rent', 'Taxes'], correct: 1, why: 'الاختياري.' },
        { q: 'Target for an emergency fund:', options: ['1 month of expenses', '3–6 months of living expenses', '1 year of income', '10% of salary'], correct: 1, why: '3–6 شهور.' },
        { q: 'A medium-term goal is about:', options: ['1–3 years', '3–10 years', '10+ years', '1 month'], correct: 1, why: 'متوسط = 3–10.' },
        { q: 'Savings for goals should prioritize:', options: ['The biggest goal', 'Goals with the earliest deadlines', 'Wants', 'Random goals'], correct: 1, why: 'الأقرب موعداً.' },
        { q: 'Whether something is a need or a want depends on:', options: ['The item only', 'The price only', 'The circumstances', 'The brand'], correct: 2, why: 'الظروف.' },
      ],
    },

    // ───────────────────────── Lesson 10
    {
      id: 10,
      en: 'Saving, Stability, and Future Planning',
      ar: 'الادخار والاستقرار والتخطيط للمستقبل',
      page: 31,
      overview:
        'أنواع الادخار حسب الغرض، الفرق بين الادخار والاستثمار، الفائدة البسيطة والمركبة (حسابات مهمة!) وقاعدة 72، المخاطر وتوزيعها، التأمين العام والخاص، أنواع مشاركة المخاطر الثلاثة والتكافل.',
      objectives: [
        'أفرق بين أموال الأهداف والطوارئ والتقاعد',
        'أقارن الادخار والاستثمار في الأمان والربحية',
        'أحسب الفائدة البسيطة والمركبة وأستخدم قاعدة 72',
        'أشرح التأمين وأنواع مشاركة المخاطر والتكافل',
      ],
      sections: [
        {
          en: 'Why Do People Save Money?',
          ar: 'ليه الناس بتدخر؟',
          enText: 'Savings: setting aside part of one\'s income for future use according to one\'s goals and needs.',
          body: `**الادخار {{Savings}}**: إنك تجنّب جزء من دخلك لاستخدامه في المستقبل حسب أهدافك بدل ما تصرفه فوراً. أهدافك بتتغير حسب **مرحلة حياتك**.

**أنواع الادخار حسب الغرض:**
- **أموال الأهداف {{Goal Funds}}**: لغرض محدد (بيت، تعليم، سفر)؛ من شهور لأكتر من 10 سنين. تحديد "بتحوش ليه" بيسهل الادخار.
- **أموال الطوارئ {{Emergency Funds}}**: للظروف المفاجئة (مرض، حادثة، فقدان شغل)؛ **توقيتها مش معروف**. بتحافظ على استقرار حياتك.
- **أموال التقاعد {{Retirement Funds}}**: للمعاش لما دخل الشغل يقل؛ بعد **عشرات السنين**. ابدأ **بدري**.

**الادخار مقابل الاستثمار:**
- **الادخار النقدي {{Cash Savings}}**: تحتفظ بالفلوس (كاش أو **ودائع {{deposits}}** في البنك). ✅ **أمان {{safety}}** عالي وسهل تسحب. ❌ صعب **تزود** المبلغ بشكل كبير.
- **الاستثمار {{Investment}}**: تحط فلوس في شركات/مشاريع متوقع أرباح. ✅ ممكن يزود أصولك. ❌ خطر **خسارة {{losses}}** بسبب تغير الأسعار.
- الحل: اجمع بين الطريقتين حسب **خطة حياتك {{life plan}}** مع مراعاة الأمان والربحية والتوقيت.`,
        },
        {
          en: 'How Interest Is Calculated',
          ar: 'كيف تُحسب الفائدة',
          enText: 'Simple interest is calculated only on the principal; compound interest on the principal and previously earned interest.',
          body: `**سعر الفائدة {{Interest Rate}}**: النسبة اللي بتتحسب بيها الفائدة على الفلوس في **سنة**.
⚠️ **الربا محرم في الشريعة**، والتمويل الإسلامي طوّر بدائل بتأدي نفس الوظيفة الاقتصادية من غير قروض بفائدة. (الأمثلة رياضية بس، مش توصية بمنتج.)

**الفائدة البسيطة {{Simple Interest}}**: بتتحسب على **الأصل {{principal}}** بس.
- القانون: **المبلغ النهائي = الأصل × (1 + الفائدة × السنين)**
- 1,000 بفائدة 5%: كل سنة **50 جنيه ثابتة** ← بعد 15 سنة = 1,000 + 750 = **1,750**

**الفائدة المركبة {{Compound Interest}}**: بتتحسب على **الأصل + الفوائد السابقة** (فائدة على الفائدة).
- القانون: **المبلغ النهائي = الأصل × (1 + الفائدة)^السنين**
- 1,000 × 1.05^15 ≈ **2,079**

| | البداية | 5 سنين | 10 سنين | 15 سنة | الزيادة | النسبة |
|---|---|---|---|---|---|---|
| بسيطة | 1,000 | 1,250 | 1,500 | 1,750 | 750 | 75% |
| مركبة | 1,000 | 1,276 | 1,629 | 2,079 | 1,079 | 108% |
| الفرق | 0 | 26 | 129 | 329 | | |

📌 نسبة الزيادة = الزيادة ÷ المبلغ الأصلي × 100 ← البسيطة: 750÷1000×100 = **75%**، المركبة: 1079÷1000×100 ≈ **108%**.

**قاعدة 72 {{Rule of 72}}**: **72 ÷ سعر الفائدة (%)** = عدد السنين اللي فلوسك **تتضاعف** فيها تقريباً.
- مثال: 6% ← 72÷6 = **12 سنة**. 3% ← **24 سنة**.
- مجرد تقدير على افتراض فائدة ثابتة؛ العائد الحقيقي غير مضمون.`,
        },
        {
          en: 'Preparing for Future Risks',
          ar: 'الاستعداد لمخاطر المستقبل',
          enText: 'There are three layers of protection against risk: self-help, mutual help, and public help.',
          body: `**الخطر {{Risk}}**: حدث ممكن يحصل أو ميحصلش، بس لو حصل تأثيره كبير (مرض، حادثة، كوارث، بطالة).
**مشاركة المخاطر {{Risk Sharing}}**: تقسيم المخاطر الكبيرة على ناس كتير علشان عبء كل واحد يقل.

**نظام التأمين:** **أقساط أو اشتراكات {{premiums or contributions}}** بتتجمع من ناس كتير ← وتدفع **تعويض مالي {{financial compensation}}** للي يتضرر من مخاطر محددة مسبقاً.
- **التأمين العام {{Public Insurance}}**: من خلال أنظمة عامة، وممكن يكون **إجباري**. أمثلة: تأمين صحي، معاشات، عجز، إصابة عمل، بطالة.
- **التأمين الخاص {{Private Insurance}}**: من شركات خاصة، والناس **بتختار** تشترك حسب احتياجها.

**الطبقات التلاتة للحماية:**
- **المساعدة الذاتية {{Self-Help}}**: تجهز بنفسك (صندوق طوارئ).
- **المساعدة المتبادلة {{Mutual Help}}**: أعضاء بيدفعوا مبالغ صغيرة ويساعدوا اللي يحصله مكروه ← مثال: **التأمين الخاص**.
- **المساعدة العامة {{Public Help}}**: دعم من الحكومة لكل المجتمع ← مثال: **التأمين العام** (من الضرائب والتأمينات).
- لازم **تجمع بين التلاتة**، والحدود بينهم مش دايماً واضحة.

**التكافل {{Takaful}}**: نظام **تعاون إسلامي**؛ المشاركين بيساهموا في صندوق مشترك لدعم اللي يواجه مخاطر معينة ← مثال على **المساعدة المتبادلة**.`,
        },
      ],
      terms: [
        { en: 'Savings', ar: 'الادخار', def: 'تجنيب جزء من الدخل للمستقبل' },
        { en: 'Goal Funds', ar: 'أموال الأهداف', def: 'مدخرات لغرض محدد' },
        { en: 'Emergency Funds', ar: 'أموال الطوارئ', def: 'للظروف المفاجئة وتوقيتها غير محدد' },
        { en: 'Retirement Funds', ar: 'أموال التقاعد', def: 'للمعاش بعد عقود' },
        { en: 'Cash Savings', ar: 'الادخار النقدي', def: 'الاحتفاظ بالمال نقداً أو كودائع' },
        { en: 'Deposits', ar: 'الودائع', def: 'أموال في البنك' },
        { en: 'Investment', ar: 'الاستثمار', def: 'توظيف المال توقعاً لأرباح مع خطر خسارة' },
        { en: 'Interest Rate', ar: 'سعر الفائدة', def: 'النسبة السنوية لحساب الفائدة' },
        { en: 'Principal', ar: 'الأصل (رأس المال)', def: 'المبلغ الأصلي' },
        { en: 'Simple Interest', ar: 'الفائدة البسيطة', def: 'تُحسب على الأصل فقط' },
        { en: 'Compound Interest', ar: 'الفائدة المركبة', def: 'تُحسب على الأصل والفوائد السابقة' },
        { en: 'Rule of 72', ar: 'قاعدة 72', def: '72 ÷ سعر الفائدة = سنوات مضاعفة المال' },
        { en: 'Risk', ar: 'الخطر', def: 'حدث محتمل ذو أثر كبير' },
        { en: 'Risk Sharing', ar: 'مشاركة المخاطر', def: 'توزيع المخاطر الكبيرة على كثيرين' },
        { en: 'Public Insurance', ar: 'التأمين العام', def: 'من أنظمة عامة وقد يكون إلزامياً' },
        { en: 'Private Insurance', ar: 'التأمين الخاص', def: 'من شركات خاصة باختيار الفرد' },
        { en: 'Self-Help', ar: 'المساعدة الذاتية', def: 'الاستعداد الشخصي (صندوق طوارئ)' },
        { en: 'Mutual Help', ar: 'المساعدة المتبادلة', def: 'أعضاء يساندون بعضهم (التأمين الخاص)' },
        { en: 'Public Help', ar: 'المساعدة العامة', def: 'دعم حكومي (التأمين العام)' },
        { en: 'Takaful', ar: 'التكافل', def: 'نظام تعاون إسلامي بصندوق مشترك' },
      ],
      tricks: [
        '**Simple = Same** (نفس الفائدة كل سنة). **Compound = Snowball** (كرة التلج بتكبر).',
        '**قاعدة 72**: اقسم 72 على **رقم الفائدة نفسه** (مش 0.06): 72÷6 = 12 سنة.',
        'المساعدة التلاتة: **ذاتي = أنا** (طوارئ)، **متبادل = إحنا** (تأمين خاص + تكافل)، **عام = الدولة** (تأمين عام).',
        'مصاريف مفاجئة خلال أيام ← أهم خاصية **السيولة/سهولة السحب والأمان** (ادخار مش استثمار).',
        'Takaful = **Mutual help** (جملة متكررة في الامتحان).',
      ],
      examples: [
        {
          title: 'فائدة بسيطة',
          problem: '2,000 EGP at a simple interest rate of 4% for 3 years. Final amount?',
          steps: ['الفائدة السنوية = 2,000 × 0.04 = 80', 'لمدة 3 سنين = 240', 'المبلغ = 2,000 + 240'],
          answer: '2,240 EGP',
        },
        {
          title: 'فائدة مركبة',
          problem: '2,000 EGP at a compound interest rate of 4% for 3 years. Final amount?',
          steps: ['سنة 1: 2,000 × 1.04 = 2,080', 'سنة 2: 2,080 × 1.04 = 2,163.2', 'سنة 3: 2,163.2 × 1.04 ≈ 2,249.73'],
          answer: '≈ 2,249.73 EGP (more than simple: 2,240)',
        },
        {
          title: 'قاعدة 72 (سؤال الكتاب g)',
          problem: 'Constant annual interest rate of 3%. How many years to double?',
          steps: ['72 ÷ 3 = 24'],
          answer: 'About 24 years',
        },
      ],
      mistakes: [
        'استخدام 0.03 بدل 3 في قاعدة 72 ❌.',
        'افتراض إن المركبة بتبقى أكبر من البسيطة في السنة الأولى ❌ (في أول سنة متساويين).',
        'اعتبار التأمين الخاص "مساعدة عامة" ❌ — هو مساعدة متبادلة.',
      ],
      tryQs: [
        { q: 'Explain what goal funds are.', qAr: 'ما أموال الأهداف؟', aEn: 'Goal funds are money saved for future purposes such as buying a house, education costs, or travel. Their use may be a few months to more than ten years in the future.', a: 'مدخرات لهدف محدد.' },
        { q: 'Explain what emergency funds are.', qAr: 'ما أموال الطوارئ؟', aEn: 'Emergency funds are money prepared for unexpected events such as illness, accidents, or unemployment. The timing of their use is not fixed, and they help people maintain a stable life.', a: 'للظروف المفاجئة.' },
        { q: 'Explain how saving money in a bank and investing in stocks differ in terms of safety and profitability.', qAr: 'الفرق بين الادخار في البنك والاستثمار في الأسهم.', aEn: 'Bank deposits offer a high level of safety and can be withdrawn easily, but it is difficult to greatly increase the money. Stocks may increase assets and offer higher profitability, but there is a risk of losses caused by price changes.', a: 'البنك أمان عالي وربح قليل؛ الأسهم ربح محتمل أعلى وخطر خسارة.' },
        { q: 'If an unexpected school-related expense must be paid within a few days, what characteristic should be given the highest priority when choosing a financial method? Why?', qAr: 'مصروف مدرسي مفاجئ خلال أيام: أهم خاصية؟', aEn: 'Safety and ease of withdrawal (liquidity), because the money is needed very soon and cannot be exposed to the risk of losses or delays.', a: 'الأمان وسهولة السحب (السيولة).' },
        { q: 'Explain why a single financial method cannot meet every financial goal.', qAr: 'ليه طريقة مالية واحدة متنفعش لكل الأهداف؟', aEn: 'Because goals differ in timing and size: short-term or emergency needs require safety and easy access, while long-term goals may benefit from higher returns. Each method has different levels of safety, profitability, and liquidity, so they should be combined according to one\'s life plan.', a: 'الأهداف بتختلف في التوقيت والحجم، وكل طريقة ليها أمان وربحية مختلفة.' },
        { q: 'Explain how interest is calculated differently under simple interest and compound interest.', qAr: 'الفرق بين الفائدة البسيطة والمركبة.', aEn: 'Under simple interest, interest is calculated only on the principal, so the amount gained each year is constant. Under compound interest, interest is calculated on the principal and previously earned interest, so the amount gained each year increases.', a: 'البسيطة على الأصل بس، والمركبة على الأصل والفوائد.' },
        { q: 'Assuming a constant annual interest rate of 3%, use the Rule of 72 to estimate how many years it would take to double.', qAr: 'قاعدة 72 بفائدة 3%.', aEn: '72 ÷ 3 = 24 years.', a: '24 سنة.' },
        { q: 'A household wants to prepare for the financial impact of a specific risk. Which financial method is mainly intended to provide protection?', qAr: 'إيه الوسيلة المخصصة للحماية من خطر محدد؟', aEn: 'Insurance.', a: 'التأمين.' },
        { q: 'Explain the differences among the three types of risk sharing.', qAr: 'الفرق بين أنواع مشاركة المخاطر الثلاثة.', aEn: 'Self-help: preparing resources by yourself, such as an emergency fund. Mutual help: members contribute small amounts to support members who experience misfortunes, such as private insurance. Public help: support from the government or local authorities through society as a whole, such as public insurance funded by taxes and social insurance contributions.', a: 'ذاتية – متبادلة – عامة.' },
        { q: 'Explain what kind of system takaful is.', qAr: 'ما التكافل؟', aEn: 'Takaful is an Islamic mutual-help system in which participants contribute to a common fund to support participants who face specific risks.', a: 'نظام تعاون إسلامي بصندوق مشترك.' },
      ],
      quiz: [
        { q: '1,000 EGP at 5% simple interest for 10 years becomes:', options: ['1,500', '1,629', '1,050', '2,000'], correct: 0, why: '1000 + 50×10.' },
        { q: 'Interest calculated on the principal AND previously earned interest:', options: ['Simple', 'Compound', 'Riba-free', 'Fixed'], correct: 1, why: 'Compound.' },
        { q: 'Using the Rule of 72, at 8% money doubles in about:', options: ['8 years', '9 years', '12 years', '72 years'], correct: 1, why: '72÷8 = 9.' },
        { q: 'Money for unexpected events whose timing is not fixed:', options: ['Goal funds', 'Retirement funds', 'Emergency funds', 'Investment'], correct: 2, why: 'Emergency.' },
        { q: 'Private insurance is an example of:', options: ['Self-help', 'Mutual help', 'Public help', 'Speculation'], correct: 1, why: 'Mutual help.' },
        { q: 'Public insurance funded by taxes is an example of:', options: ['Self-help', 'Mutual help', 'Public help', 'Takaful'], correct: 2, why: 'Public help.' },
        { q: 'Takaful is:', options: ['A government tax', 'An Islamic mutual-help system', 'A type of stock', 'Riba'], correct: 1, why: 'Mutual help إسلامي.' },
        { q: 'Compared with investment, bank deposits generally offer:', options: ['Higher risk and higher return', 'High safety but small growth', 'No safety', 'Guaranteed doubling'], correct: 1, why: 'أمان عالي ونمو محدود.' },
      ],
    },

    // ───────────────────────── Lesson 11
    {
      id: 11,
      en: 'Contracts, Terms, and Financial Responsibility',
      ar: 'العقود والشروط والمسؤولية المالية',
      page: 34,
      overview:
        'العقد (إيجاب وقبول، شفهي ومكتوب، الحق والالتزام، حرية التعاقد)، نظام الائتمان والبطاقات وطرق السداد، الجدارة الائتمانية، النصب والاحتيال (Phishing)، حماية المستهلك، والتعثر والديون المتعددة.',
      objectives: [
        'أشرح تكوين العقد وأنواعه والحقوق والالتزامات',
        'أفرق بين طرق السداد (دفعة واحدة – تقسيط – متجدد)',
        'أعرف الـ Credit Score وأثر التأخير',
        'أكتشف علامات النصب وأعرف أحمي نفسي كمستهلك',
      ],
      sections: [
        {
          en: 'What Is a Contract?',
          ar: 'ما هو العقد؟',
          enText: 'A contract is generally formed when one party makes an offer and the other party gives acceptance.',
          body: `**العقد {{Contract}}**: اتفاق بين أطراف **ملزم قانوناً**. بيحصل لما تشتري منتج أو تستخدم خدمة.
- بيتكوّن لما طرف يقدم **إيجاب {{offer}}** والتاني يدي **قبول {{acceptance}}**.
- شروط صحته (كمبدأ عام): **أهلية قانونية**، **رضا حقيقي**، **غرض مشروع**، و**شروط واضحة**.
- **القُصّر {{Minors}}** أهليتهم محدودة في العقود المالية وممكن يحتاجوا موافقة ولي الأمر.

**شفهي ومكتوب:**
- **عقد شفهي {{Oral Contract}}**: بالكلام. **الشراء اليومي من غير ورق = عقد صحيح**. بس بعض العقود لازم تكون مكتوبة.
- **عقد مكتوب {{Written Contract}}**: ورقة مسجل فيها المحتوى؛ **أسهل في الإثبات** بعدين. العقود المهمة بتتكتب لتجنب المشاكل.

**الحق والالتزام:**
- **الحق {{Claim}}**: إنك **تستلم** حاجة من حد.
- **الالتزام {{Obligation}}**: واجب إنك **تعمل** حاجة لحد.
- في البيع: المشتري ← **التزام** يدفع + **حق** يستلم المنتج. البايع ← **حق** يستلم الفلوس + **التزام** يسلم المنتج.

**مبدأ حرية التعاقد {{Principle of freedom of contract}}**: العقود بتتم بإرادة الأطراف الحرة. بعد ما يتكون **مينفعش طرف واحد يلغيه**، إلا في حالات زي **الاحتيال {{fraud}}** أو **الشروط غير القانونية {{illegal terms}}**. ← **اقرأ كويس قبل ما توافق.**`,
        },
        {
          en: 'The Credit System',
          ar: 'نظام الائتمان',
          enText: 'Credit: being trusted to make payments or repayments properly in the future.',
          body: `(طلاب الثانوي ممكن ميكونوش مؤهلين للكريدت كارد، بس لازم يفهموا النظام للمستقبل.)

- **الائتمان {{Credit}}**: إنك **موثوق** إنك هتدفع أو تسدد صح في المستقبل.
- **معاملة ائتمانية {{Credit Transaction}}**: الدفع **بعدين** بناءً على الثقة دي.
- **ائتمان البيع {{Sales Credit}}**: زي الكريدت كارد؛ **شركة الائتمان بتدفع للبايع** بدل المستهلك، والمستهلك يدفع بعدين.

**طرق السداد:**
- **دفعة واحدة {{Lump-Sum Payment}}**: المبلغ كله مرة واحدة ← **مفيش رسوم إضافية**.
- **تقسيط {{Installment Payment}}**: على كذا دفعة ← **رسوم إضافية حسب المدة**.
- **سداد متجدد {{Revolving Payment}}**: مبلغ **ثابت كل شهر** ← مدة السداد بتطول والرسوم ممكن تبقى **كبيرة جداً**.

**المعلومات الائتمانية:**
- **مكتب الاستعلام الائتماني {{Credit Bureau}}**: بيجمع ويدير معلومات الالتزامات وتاريخ السداد للأفراد.
- **الجدارة/الدرجة الائتمانية {{Credit Score}}**: رقم بيقدّر مخاطر الشخص الائتمانية. البنوك بتستخدمه **مع معلومات تانية** (مش لوحده).
- **التأخير المتكرر** ← الدرجة تقل ← صعب تاخد كارت أو قرض. متسرفش في الائتمان ومتقعش في ديون متعددة.`,
        },
        {
          en: 'Debt, Responsibility, and Consumer Rights',
          ar: 'الديون والمسؤولية وحقوق المستهلك',
          enText: 'Never share your PIN, password, or one-time password (OTP) with anyone.',
          body: `**الاحتيال المالي {{Financial Fraud}}**: نصابين بيخدعوا الناس في استثمارات أو قروض أو تحويلات علشان يسرقوا فلوسهم.
- لو حد قالك **"مكسب مضمون"** أو **"العرض ده دلوقتي بس"** ← **متقررش في ساعتها** وارفض بوضوح، ولو اتورطت استشير حد موثوق فوراً.

**التصيد الاحتيالي {{Phishing Scam}}**: النصاب بيتظاهر إنه بنك أو جهة موثوقة ويستخدم مواقع مزيفة أو رسائل أو مكالمات أو **QR codes** أو تطبيقات علشان يسرق بياناتك أو فلوسك.
**احمي نفسك:**
- **عمرك ما تدي حد الـ PIN أو الباسورد أو الـ OTP.**
- متنزلش تطبيقات ومتعملش مشاركة شاشة لحد مجهول.
- متفتحش لينكات أو QR مشبوهة؛ اتواصل مع الجهة من **تطبيقها/موقعها/رقمها الرسمي** بس.
- لو شكيت: **اقفل الكارت/المحفظة**، بلّغ، واحتفظ بالرسائل والمعاملات كدليل.

**حماية المستهلك {{Consumer Protection}}**: قواعد بتحمي المستهلك من العقود والمعاملات غير العادلة، لأنه **أضعف** من الشركات في المعلومات وقوة التفاوض.
- اعرف قوانين بلدك وقنوات الشكاوى.
- **خدمة مالية**: اشتكي للشركة الأول من قناتها الرسمية، وبعدين **الجهة الرقابية المالية**.
- **منتج غير مالي**: كلم البايع رسمياً أو **جهاز حماية المستهلك**.
- احتفظ بالعقود والإيصالات والإعلانات والمراسلات وأرقام الشكاوى.

**التعثر {{Default}}**: عدم سداد الدين أو أقساطه حسب الاتفاق والمواعيد.
- الدين بيكبر بالفوائد والرسوم ← تستلف علشان تسدد ← **ديون متعددة {{Multiple Debts}}** (حلقة مفرغة) + سمعتك الائتمانية تتضرر.
- الاستلاف **مش غلط في ذاته**، الغلط إنك تستلف **من غير خطة سداد واقعية**. استخدم الدين لغرض واضح، مع مراعاة التوافق مع الشريعة.`,
        },
      ],
      terms: [
        { en: 'Contract', ar: 'العقد', def: 'اتفاق ملزم قانوناً بين أطراف' },
        { en: 'Offer', ar: 'الإيجاب', def: 'عرض من أحد الأطراف' },
        { en: 'Acceptance', ar: 'القبول', def: 'موافقة الطرف الآخر' },
        { en: 'Minors', ar: 'القُصّر', def: 'أهليتهم محدودة للعقود المالية' },
        { en: 'Oral Contract', ar: 'عقد شفهي', def: 'عقد بالاتفاق الشفهي' },
        { en: 'Written Contract', ar: 'عقد مكتوب', def: 'عقد موثق كتابةً وأسهل في الإثبات' },
        { en: 'Claim', ar: 'الحق', def: 'حق استلام شيء من الآخر' },
        { en: 'Obligation', ar: 'الالتزام', def: 'واجب أداء شيء للآخر' },
        { en: 'Freedom of contract', ar: 'حرية التعاقد', def: 'العقود تتم بالإرادة الحرة' },
        { en: 'Fraud', ar: 'الاحتيال', def: 'خداع يبيح إلغاء العقد' },
        { en: 'Credit', ar: 'الائتمان', def: 'الثقة في السداد مستقبلاً' },
        { en: 'Credit Transaction', ar: 'معاملة ائتمانية', def: 'الدفع لاحقاً بناءً على الثقة' },
        { en: 'Sales Credit', ar: 'ائتمان البيع', def: 'شركة الائتمان تدفع للبائع والمستهلك يسدد لاحقاً' },
        { en: 'Lump-Sum Payment', ar: 'السداد دفعة واحدة', def: 'بدون رسوم إضافية' },
        { en: 'Installment Payment', ar: 'السداد بالتقسيط', def: 'دفعات متعددة برسوم حسب المدة' },
        { en: 'Revolving Payment', ar: 'السداد المتجدد', def: 'مبلغ ثابت شهرياً ومدة أطول ورسوم كبيرة' },
        { en: 'Credit Bureau', ar: 'مكتب الاستعلام الائتماني', def: 'يجمع معلومات الالتزامات والسداد' },
        { en: 'Credit Score', ar: 'الدرجة الائتمانية', def: 'تقدير رقمي لمخاطر الفرد الائتمانية' },
        { en: 'Financial Fraud', ar: 'الاحتيال المالي', def: 'خداع الناس لسرقة أموالهم' },
        { en: 'Phishing Scam', ar: 'التصيد الاحتيالي', def: 'انتحال صفة جهة موثوقة لسرقة البيانات' },
        { en: 'OTP', ar: 'كلمة المرور لمرة واحدة', def: 'لا تُشارك أبداً' },
        { en: 'Consumer Protection', ar: 'حماية المستهلك', def: 'قواعد تحمي من العقود غير العادلة' },
        { en: 'Default', ar: 'التعثر', def: 'عدم السداد حسب الشروط والمواعيد' },
        { en: 'Multiple Debts', ar: 'الديون المتعددة', def: 'الاقتراض لسداد ديون سابقة' },
      ],
      tricks: [
        'العقد = **إيجاب + قبول**. الشراء من السوبرماركت **عقد شفهي صحيح**.',
        'Claim = **C**ollect (تستلم) ، Obligation = **O**we (عليك).',
        'طرق السداد من الأرخص للأغلى: **Lump-sum (صفر رسوم) ← Installment ← Revolving (أخطرها)**.',
        '**علامات النصب الثلاثة الكلاسيكية:** (1) طلب **OTP/PIN/باسورد** (2) **استعجال/تهديد** ("حالاً وإلا الحساب هيتقفل") (3) **ضمان ربح/بدون مخاطرة**. + لينك أو جهة غير رسمية.',
        'إعلان "بـ 500 في الشهر بس!" ← دايماً اسأل عن: **السعر الكلي – المدة/عدد الأقساط – الرسوم والفوائد – غرامة التأخير – شروط الإلغاء**.',
        'الـ Credit Score **مش لوحده** بيحدد أهليتك (جملة صح/غلط).',
      ],
      examples: [
        {
          title: 'سؤال الكتاب (f): رسالة OTP',
          problem: '"Send us your one-time password (OTP) now, or your account will be closed."',
          steps: [
            '1) بيطلب OTP ← البنوك مبتطلبوش أبداً',
            '2) استعجال "now" ← ضغط علشان متفكرش',
            '3) تهديد "account will be closed" ← تخويف',
          ],
          answer: 'Warning signs: (1) asks for the OTP, (2) creates urgency ("now"), (3) threatens account closure. Do not reply; contact the bank through its official channel.',
        },
        {
          title: 'سؤال الكتاب (g): إعلان مضلل',
          problem: '"Get this product today—only EGP 500 per month!"',
          steps: [
            'كلمات مضللة: "only" و"today" بيخلوا السعر يبان صغير ويستعجلوك',
            'شروط ناقصة: السعر الكلي، عدد الأقساط/المدة، الرسوم والفوائد (وغرامات التأخير)',
            'أسئلة للبايع: إجمالي المبلغ كام؟ كام قسط؟ فيه رسوم أو غرامات؟ ينفع ألغي؟',
            'لو رفض يدي الشروط ← **متمضيش** واشتري من مكان تاني',
          ],
          answer: '(i) "only" and "today"; missing: total price, number of payments/duration, fees or interest. (ii) What is the total amount payable? How many months? Are there fees or late penalties? (iii) Do not sign the contract.',
        },
      ],
      mistakes: [
        'قول إن الشراء من غير ورق مش عقد ❌.',
        'افتكار إن Revolving أرخص لأن القسط صغير ❌ — المدة أطول والرسوم أكبر.',
        'قول إن العقد ينفع يتلغي من طرف واحد عادي ❌.',
      ],
      tryQs: [
        { q: 'What are the two forms a contract can take based on how it is made?', qAr: 'شكلا العقد.', aEn: 'Oral contracts and written contracts.', a: 'شفهي ومكتوب.' },
        { q: 'Explain the principle of freedom of contract and give one thing to check before entering into a contract.', qAr: 'حرية التعاقد وحاجة تتأكد منها.', aEn: 'Contracts are made based on the free will of the parties, and once formed, one party generally cannot cancel unilaterally. Before agreeing, check the contents carefully, such as the total price and fees.', a: 'إرادة حرة ومفيش إلغاء من طرف واحد؛ راجع الشروط والسعر الكلي.' },
        { q: 'Using a credit card payment, explain how sales credit generally works.', qAr: 'إزاي ائتمان البيع بيشتغل؟', aEn: 'When a consumer pays by credit card, the credit company pays the seller on behalf of the consumer, and the consumer pays the credit company later (lump-sum, installment, or revolving payment).', a: 'شركة الكارت تدفع للبايع وإنت تسدد بعدين.' },
        { q: 'Explain what a credit score is and how repeated late payments may affect it.', qAr: 'ما Credit Score وأثر التأخير؟', aEn: 'A credit score is a numerical estimate of an individual\'s credit risk based on credit information. Repeated late payments may lower it and make it harder to get a credit card or loan.', a: 'رقم لمخاطرك؛ التأخير يقلله.' },
        { q: 'Explain what default is and how it may lead to multiple debts.', qAr: 'ما التعثر وإزاي يؤدي لديون متعددة؟', aEn: 'Default is failure to repay a debt or its installments according to the agreed terms. Interest and fees make the debt grow, and the person may borrow more to repay existing debts, creating a vicious cycle of multiple debts.', a: 'عدم السداد ← الدين يكبر ← تستلف تاني.' },
        { q: '"Send us your OTP now, or your account will be closed." Identify three warning signs.', qAr: 'علامات النصب في رسالة OTP.', aEn: '(1) It asks for the OTP, which should never be shared. (2) It creates urgency ("now"). (3) It threatens to close the account.', a: 'طلب OTP – استعجال – تهديد.' },
        { q: '"Get this product today—only EGP 500 per month!" (i) Misleading wording and three missing terms (ii) Three questions to ask (iii) Safest next step if terms are refused.', qAr: 'الإعلان المضلل.', aEn: '(i) "only" and "today"; missing: total amount payable, number of payments/period, fees or interest. (ii) What is the total price? How many monthly payments? Are there extra fees or penalties for late payment? (iii) Do not enter into the contract.', a: 'شوف المثال المحلول.' },
      ],
      quiz: [
        { q: 'A contract is generally formed by:', options: ['Offer and acceptance', 'Payment only', 'A written document only', 'Credit score'], correct: 0, why: 'إيجاب وقبول.' },
        { q: 'Everyday purchases made orally without documents are:', options: ['Not contracts', 'Valid contracts', 'Illegal', 'Credit transactions'], correct: 1, why: 'عقود شفهية صحيحة.' },
        { q: 'In a sale, the buyer has the obligation to:', options: ['Deliver the product', 'Pay', 'Receive payment', 'Advertise'], correct: 1, why: 'المشتري يلتزم بالدفع.' },
        { q: 'Which payment method incurs NO additional charges?', options: ['Installment', 'Revolving', 'Lump-sum', 'BNPL'], correct: 2, why: 'Lump-sum.' },
        { q: 'Paying a fixed amount each month with a longer repayment period:', options: ['Lump-sum', 'Revolving', 'Cash', 'Murabaha'], correct: 1, why: 'Revolving.' },
        { q: 'Which should you NEVER share?', options: ['Your name', 'Your OTP', 'The bank\'s official number', 'A receipt'], correct: 1, why: 'OTP/PIN/Password.' },
        { q: 'Failure to repay a debt according to agreed terms:', options: ['Default', 'Dividend', 'Compliance', 'Credit'], correct: 0, why: 'Default.' },
        { q: 'For a financial service complaint, you should FIRST:', options: ['Post on social media', 'Use the provider\'s official complaint channel', 'Stop paying', 'Call the police'], correct: 1, why: 'القناة الرسمية أولاً ثم الجهة الرقابية.' },
      ],
    },

    // ───────────────────────── Lesson 12
    {
      id: 12,
      en: 'Expand: Use a Spreadsheet to Manage Your Allowance',
      ar: 'نشاط: استخدم الجداول الإلكترونية لإدارة مصروفك',
      page: 37,
      activity: true,
      overview:
        'درس عملي على Excel/Google Sheets: تعمل جدول إيرادات ومصروفات لمصروفك، تستخدم دالة SUM، تحسب الرصيد، تصنف Needs و Wants، وتراجع آخر الشهر. فيه "ملاحظة خصوصية" مهمة.',
      objectives: [
        'أستخدم دالة SUM وصيغ بسيطة في الجداول',
        'أحسب الرصيد وأحدد فائض أو عجز',
        'أقارن الميزانية بالواقع وأحسن قراراتي',
      ],
      sections: [
        {
          en: 'Budgets and Spreadsheets',
          ar: 'الميزانية والجداول الإلكترونية',
          enText: 'The total income can be calculated automatically by using the SUM function.',
          body: `**جدول الإيرادات والمصروفات** بيساعدك تعرف هل الميزانية **خطة واقعية {{a realistic plan}}**، ولما تقارنه بـ **الرصيد الفعلي {{the actual balance}}** بعدين بيبقى مرجع للشهر الجاي.

**ملاحظة الخصوصية {{Privacy Note}}** (مهمة جداً):
- ممكن تستخدم أرقام **تقريبية أو افتراضية**.
- استخدم معلومات **مصروفك إنت بس**؛ **متدخلش دخل أسرتك**.
- **متكتبش** أرقام حسابات أو كروت أو باسوردات.
- متشاركش الملف إلا للتعلم (المدرس)، وامسحه بعد ما تخلص لو مش محتاجه.

**تنظيم الدخل** (مثال الكتاب):
| | A | B |
|---|---|---|
| 2 | Item | Amount (EGP) |
| 3 | Monthly allowance | 800 |
| 4 | Helping at home | 400 |
| 5 | Gift money | 200 |
| 6 | Total | **=SUM(B3:B5)** ← 1,400 |

**مميزات الجداول الإلكترونية:** بتقلل أخطاء الحساب + لما تغير رقم المجموع **يتحدث تلقائياً**.`,
        },
        {
          en: 'Classifying Expenditure and Balance',
          ar: 'تصنيف المصروفات والرصيد',
          enText: 'The balance can be calculated by (income − expenditure).',
          body: `| | C | D | E |
|---|---|---|---|
| 2 | Item | Type | Amount |
| 3 | Transportation | Needs | 300 |
| 4 | School Supplies | Needs | 220 |
| 5 | Snacks | Wants | 400 |
| 6 | Games | Wants | 250 |
| 7 | Total | | **=SUM(E3:E6)** ← 1,170 |

**الرصيد** = الدخل − المصروفات = 1,400 − 1,170 = **230 فائض**.
- في الجدول: خلية الدخل **=B6**، خلية المصروف **=E7**، والرصيد **=الدخل − المصروف** (زي =C9−C10).

**ضبط الرصيد:**
- **فائض {{Surplus}}** ← صرف إضافي أو **ادخار {{savings}}**.
- **عجز {{Deficit}}** ← راجع الميزانية (التقديرات للدخل والمصروف) واعمل تعديلات.

**مراجعة آخر الشهر:** سجل الفعلي وقارنه بالميزانية:
- فيه بنود كلفت أكتر من المتوقع؟
- فيه Wants كان ممكن تقللها؟
- ممكن تزود الادخار الشهر الجاي؟

**الـ Trade-off**: الفلوس محدودة فمستحيل تحقق كل الرغبات؛ حدد أولوياتك وخد قرارات واعية. المراجعة المستمرة = إدارة أفضل.`,
        },
      ],
      terms: [
        { en: 'Spreadsheet software', ar: 'برنامج الجداول الإلكترونية', def: 'مثل Excel و Google Sheets' },
        { en: 'SUM function', ar: 'دالة الجمع', def: '=SUM(B3:B5) تجمع نطاق خلايا' },
        { en: 'Cell', ar: 'خلية', def: 'تقاطع صف وعمود مثل B3' },
        { en: 'Realistic plan', ar: 'خطة واقعية', def: 'ميزانية يمكن تنفيذها' },
        { en: 'Actual balance', ar: 'الرصيد الفعلي', def: 'الرصيد الحقيقي آخر الشهر' },
        { en: 'Privacy Note', ar: 'ملاحظة الخصوصية', def: 'قواعد حماية بياناتك' },
      ],
      tricks: [
        'أي معادلة في Excel بتبدأ بـ **=**',
        '**SUM(B3:B5)** = اجمع من B3 لحد B5 (النقطتين = "لحد").',
        'الرصيد دايماً **دخل − مصروف**. موجب = فائض، سالب = عجز.',
        'سؤال الخصوصية: **متدخلش دخل أسرتك ولا أرقام كروت/حسابات/باسوردات**.',
      ],
      examples: [
        {
          title: 'احسب الرصيد',
          problem: 'Income: allowance 600, gifts 150. Expenses: transport 250 (need), supplies 120 (need), snacks 300 (want), games 200 (want).',
          steps: ['الدخل = 600 + 150 = 750', 'المصروف = 250+120+300+200 = 870', 'الرصيد = 750 − 870 = −120 ← عجز', 'الحل: نقلل Wants (مثلاً snacks لـ 200 و games لـ 80)'],
          answer: 'Balance = −120 EGP (deficit). Reduce wants by at least 120 EGP while keeping needs covered.',
        },
      ],
      mistakes: ['نسيان علامة = في أول المعادلة ❌', 'تقليل الـ Needs بدل الـ Wants ❌', 'إدخال بيانات الأسرة أو أرقام الكروت ❌'],
      tryQs: [
        { q: 'Which function calculates the total of cells B3 to B5?', qAr: 'أي دالة تجمع B3 لـ B5؟', aEn: '=SUM(B3:B5)', a: '=SUM(B3:B5)' },
        { q: 'What are two advantages of using spreadsheet software?', qAr: 'ميزتان للجداول الإلكترونية.', aEn: 'It reduces calculation mistakes, and totals are updated automatically when numbers are changed.', a: 'أخطاء أقل وتحديث تلقائي.' },
        { q: 'If the balance is negative, what adjustments can be made?', qAr: 'لو الرصيد سالب تعمل إيه؟', aEn: 'Check for errors in amounts or calculations, review whether the estimates are realistic, make sure needs are covered while reducing flexible spending or postponing goals, and consider only legal, safe, and age-appropriate ways to increase income.', a: 'راجع الأخطاء والتقديرات، قلل الرغبات، أجّل أهداف.' },
        { q: 'List three rules from the Privacy Note.', qAr: 'ثلاث قواعد من ملاحظة الخصوصية.', aEn: 'Use only information about your own allowance; do not enter your family\'s income; do not enter bank account numbers, card numbers, or passwords (and delete the file when no longer needed).', a: 'بياناتك بس، مش دخل الأسرة، مفيش أرقام حسابات.' },
      ],
      quiz: [
        { q: 'Income 1,400, expenditure 1,170. The balance is:', options: ['−230', '230 surplus', '2,570', '0'], correct: 1, why: '1400−1170.' },
        { q: '=SUM(E3:E6) adds:', options: ['E3 and E6 only', 'E3, E4, E5 and E6', 'Row 3 to 6 in all columns', 'Nothing'], correct: 1, why: 'النطاق كله.' },
        { q: 'According to the Privacy Note, you should NOT enter:', options: ['Your snacks spending', 'Rounded figures', 'Card numbers or passwords', 'Your allowance'], correct: 2, why: 'بيانات حساسة.' },
        { q: 'If the balance is positive (surplus), money can be used for:', options: ['Savings', 'Borrowing', 'Default', 'Nothing'], correct: 0, why: 'ادخار أو صرف إضافي.' },
      ],
    },
  ],
}
