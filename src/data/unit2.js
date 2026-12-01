// الوحدة الثانية: أساسيات الأعمال والاقتصاد
export const unit2 = {
  id: 2,
  en: 'Basics of Business and Economics',
  ar: 'أساسيات الأعمال والاقتصاد',
  icon: '🏢',
  lessons: [
    // ───────────────────────── Lesson 5
    {
      id: 5,
      en: 'What Is a Business?',
      ar: 'ما هو النشاط التجاري (الشركة)؟',
      page: 15,
      overview:
        'إيه هي الشركة؟ أنواعها (خاصة وعامة)، أشكالها القانونية، المسؤولية المحدودة وغير المحدودة، هدف الشركات (الربح) ودورها، أصحاب المصلحة، والمسؤولية الاجتماعية CSR والالتزام Compliance ومعايير ESG.',
      objectives: [
        'أفرق بين المشروع الخاص والعام، والمسؤولية المحدودة وغير المحدودة',
        'أعدد أشكال الشركات الأربعة وأفرق بين NPO و NGO',
        'أشرح استخدامات الربح وأحدد أصحاب المصلحة',
        'أفرق بين CSR و Compliance و ESG',
      ],
      sections: [
        {
          en: 'Types and Forms of Businesses',
          ar: 'أنواع وأشكال الشركات',
          enText: 'A business is an organized activity that creates value by providing goods or services.',
          body: `**الشركة/النشاط التجاري {{Business}}**: نشاط منظم بيخلق قيمة بتقديم سلع أو خدمات. بتختلف في: مين المالك، **الأهداف {{purposes}}**، الحجم، إزاي **بتجمع الفلوس {{raise funds}}**، والشكل القانوني.

**(أ) خاص وعام:**
- **مشروع خاص {{Private Enterprise}}**: يملكه أفراد أو منظمات خاصة؛ هدفه الأساسي **الربح {{profit}}**.
- **مشروع عام {{Public Enterprise}}**: تملكه أو تتحكم فيه جهة عامة؛ هدفه **المصلحة العامة {{public interest}}** (زي المواصلات والمياه).

**(ب) شكلين للمشروع الخاص:**
- **منشأة فردية {{Sole Proprietorship}}**: فرد بيدير الشغل لوحده؛ إجراءات البدء **بسيطة**.
- **شركة {{Company}}**: ليها هيكل قانوني محدد، يملكها شخص أو أكتر أو منظمات.

**(ج) المسؤولية:**
- **محدودة {{Limited Liability}}**: المسؤولية **على قد اللي استثمرته** بس. المساهم ميخسرش أكتر من استثماره ← بيسهل إن ناس كتير تستثمر.
- **غير محدودة {{Unlimited Liability}}**: المسؤولية **بلا حدود**؛ ممكن تسدد ديون الشركة من **أملاكك الشخصية**.

**(د) أنواع الشركات:**
- **شركة مساهمة {{Corporation}}**: بتجمع فلوس بإصدار **أسهم**، والمستثمرين اسمهم **مساهمين** ومسؤوليتهم **محدودة**. الأكثر انتشاراً ومناسبة لجمع رأس مال كبير.
- **شركة ذات مسؤولية محدودة {{LLC}}**: كل المستثمرين مسؤوليتهم محدودة، أسهل في التأسيس والإدارة، للمشروعات الصغيرة.
- **شركة توصية {{Limited Partnership}}**: فيها **النوعين** (محدودة وغير محدودة)؛ ناس بتمول وناس بتتحمل مسؤولية الإدارة.
- **شركة تضامن {{General Partnership}}**: **كلهم** مسؤوليتهم غير محدودة، قائمة على ثقة قوية.

**(هـ) منظمات غير ربحية:**
- **{{NPO}}**: مش هدفها الربح؛ بتحل مشاكل اجتماعية وتخدم المجتمع المحلي.
- **{{NGO}}**: منظمة خاصة **مستقلة عن الحكومة**، بتشتغل في البيئة وحقوق الإنسان، وممكن تشتغل **عبر الحدود**.`,
        },
        {
          en: 'Purpose and Role of Businesses',
          ar: 'هدف الشركات ودورها',
          enText: 'Profit: the earnings obtained by subtracting costs from revenue.',
          body: `**الربح {{Profit}}** = الإيرادات − التكاليف.

**استخدامات الربح:**
- توزيعات على المساهمين **{{dividends}}**
- **استثمارات {{investments}}** (معدات، بحث وتطوير)
- زيادة **التوظيف {{employment}}** مع توسع الشركة
- جزء بيتحجز كـ **أرباح محتجزة {{retained earnings}}**
- الأثر: الاستثمار بيخلق طلب لشركات تانية، والتوظيف بيرفع الدخل والاستهلاك ← الاقتصاد بينشط.

**الملكية والإدارة:** في الشركات الكبيرة **الملكية منفصلة عن الإدارة**: المساهمين بيملكوا والمديرين بيديروا. **أعضاء مجلس الإدارة {{Directors}}** بيتنتخبوا في **الجمعية العمومية للمساهمين {{shareholders' meeting}}**.

**أصحاب المصلحة {{Stakeholders}}**: المساهمين، الموظفين، العملاء، الشركاء التجاريين، والمجتمع المحلي — كل اللي بيتأثر بنشاط الشركة. مراعاة الكل (مش فئة واحدة) ← **نمو مستدام**.`,
        },
        {
          en: 'Businesses and Social Responsibility',
          ar: 'الشركات والمسؤولية الاجتماعية',
          enText: 'While CSR refers to business actions, ESG is a standard used by investors and others to evaluate companies.',
          body: `- **المسؤولية الاجتماعية للشركات {{CSR}}**: الشركة مسؤولة مش عن الربح بس، لكن كمان تساهم في المجتمع (رعاية **البيئة {{environment}}** ودعم **المجتمعات المحلية {{local communities}}**) ← بتزود ثقة الناس على المدى الطويل.
- **الالتزام {{Compliance}}**: اتباع **القوانين والقواعد الاجتماعية {{laws and social rules}}**. ده **الأساس**؛ من غيره مفيش CSR. المخالفات بتضرب الثقة، فلازم أنظمة إدارة مناسبة.
- **{{ESG}}**: تقييم الشركات مش بالربح بس، لكن من منظور **البيئة {{Environmental}}** و**المجتمع {{Social}}** و**الحوكمة {{Governance}}**.

الفرق المهم: **CSR = أفعال الشركة** — **ESG = معيار بيستخدمه المستثمرون {{investors}}** لتقييم الشركة.`,
        },
      ],
      terms: [
        { en: 'Business', ar: 'النشاط التجاري/الشركة', def: 'نشاط منظم يخلق قيمة بتقديم سلع أو خدمات' },
        { en: 'Private Enterprise', ar: 'مشروع خاص', def: 'يملكه أفراد وهدفه الربح' },
        { en: 'Public Enterprise', ar: 'مشروع عام', def: 'تملكه جهة عامة وهدفه المصلحة العامة' },
        { en: 'Sole Proprietorship', ar: 'منشأة فردية', def: 'فرد يدير العمل مستقلاً' },
        { en: 'Limited Liability', ar: 'مسؤولية محدودة', def: 'المسؤولية بقدر المبلغ المستثمر' },
        { en: 'Unlimited Liability', ar: 'مسؤولية غير محدودة', def: 'المالك مسؤول عن الديون حتى من أمواله الشخصية' },
        { en: 'Corporation', ar: 'شركة مساهمة', def: 'تجمع الأموال بإصدار أسهم ومساهموها مسؤوليتهم محدودة' },
        { en: 'Shareholders', ar: 'المساهمون', def: 'مالكو أسهم الشركة' },
        { en: 'Limited Liability Company (LLC)', ar: 'شركة ذات مسؤولية محدودة', def: 'كل المستثمرين مسؤوليتهم محدودة' },
        { en: 'Limited Partnership', ar: 'شركة توصية', def: 'شركاء محدودو المسؤولية وآخرون غير محدودين' },
        { en: 'General Partnership', ar: 'شركة تضامن', def: 'كل الشركاء مسؤوليتهم غير محدودة' },
        { en: 'NPO', ar: 'منظمة غير ربحية', def: 'لا تهدف للربح وتحل مشكلات اجتماعية' },
        { en: 'NGO', ar: 'منظمة غير حكومية', def: 'منظمة خاصة مستقلة عن الحكومة' },
        { en: 'Profit', ar: 'الربح', def: 'الإيرادات ناقص التكاليف' },
        { en: 'Dividends', ar: 'توزيعات الأرباح', def: 'جزء من الربح يوزع على المساهمين' },
        { en: 'Retained Earnings', ar: 'الأرباح المحتجزة', def: 'أرباح تحتفظ بها الشركة' },
        { en: 'Directors', ar: 'أعضاء مجلس الإدارة', def: 'يشرفون على الإدارة وينتخبون في الجمعية العمومية' },
        { en: "Shareholders' Meeting", ar: 'الجمعية العمومية', def: 'اجتماع المساهمين لاتخاذ القرارات' },
        { en: 'Stakeholders', ar: 'أصحاب المصلحة', def: 'كل من يتأثر بنشاط الشركة' },
        { en: 'CSR', ar: 'المسؤولية الاجتماعية للشركات', def: 'مساهمة الشركة في المجتمع والبيئة' },
        { en: 'Compliance', ar: 'الالتزام بالقوانين', def: 'اتباع القوانين والقواعد الاجتماعية' },
        { en: 'ESG', ar: 'البيئة والمجتمع والحوكمة', def: 'معيار يقيم به المستثمرون الشركات' },
      ],
      tricks: [
        'أشكال الشركات الأربعة رتبها حسب المسؤولية: **Corporation & LLC = كلها محدودة** — **Limited Partnership = خليط** — **General Partnership = كلها غير محدودة**.',
        '**General = Gamee3 (الجميع) غير محدود**. **Limited Partnership = نص ونص**.',
        '**NGO = Non-Governmental** ← الكلمة المفتاحية "independently of the government" و"across national borders".',
        '**CSR = Company does** (أفعال الشركة). **ESG = Evaluated by investors** (تقييم المستثمر). **Compliance = Comply with laws** وهو أساس CSR.',
        'أصحاب المصلحة احفظهم بـ: **"مساهم – موظف – عميل – شريك – مجتمع"**.',
      ],
      examples: [
        {
          title: 'حالة تغيير المورد (سؤال h)',
          problem: 'A company can cut costs by switching to a supplier that has problems with labor practices and the environment.',
          steps: [
            'مستفيدين: المساهمين (ربح أعلى) وممكن العملاء (سعر أقل)',
            'متضررين: عمال المورد الجديد، المجتمع المحلي والبيئة، والمورد القديم، وسمعة الشركة نفسها',
            'من منظور CSR: لازم تراعي حقوق العمال والبيئة مش التكلفة بس',
            'اقتراح: تطلب من المورد خطة تحسين أو تختار مورد ملتزم، علشان تحافظ على الثقة والنمو المستدام',
          ],
          answer: 'Propose: audit the new supplier and require improvements in labor and environmental practices before signing (or choose a responsible supplier), because long-term trust and sustainable growth matter more than short-term cost savings.',
        },
      ],
      mistakes: [
        'قول إن الـ LLC فيها مسؤولية غير محدودة ❌.',
        'الخلط بين CSR و ESG ❌.',
        'نسيان إن الملكية منفصلة عن الإدارة في الشركات الكبيرة.',
      ],
      tryQs: [
        { q: 'Explain the difference between limited liability and unlimited liability.', qAr: 'الفرق بين المسؤولية المحدودة وغير المحدودة.', aEn: 'With limited liability, responsibility is limited to the amount invested, so investors do not bear losses beyond their investment. With unlimited liability, responsibility has no limit, so owners may have to use their personal assets to repay the company\'s debts.', a: 'المحدودة على قد استثمارك، وغير المحدودة ممكن توصل لأموالك الشخصية.' },
        { q: 'Name four typical forms of business organization.', qAr: 'اذكر أربعة أشكال للشركات.', aEn: 'Corporation, Limited Liability Company (LLC), Limited Partnership, and General Partnership.', a: 'مساهمة، ذات مسؤولية محدودة، توصية، تضامن.' },
        { q: 'Explain what positive effects a company\'s generation of profit has on society.', qAr: 'الآثار الإيجابية لتحقيق الشركة للربح.', aEn: 'Profit is used for dividends and investments (equipment, R&D), which create demand for other businesses, and it can increase employment as businesses expand. Higher employment raises income and consumption, so the economy becomes more active.', a: 'استثمار وتوظيف ← دخل واستهلاك ← الاقتصاد ينشط.' },
        { q: 'Explain what kinds of people and organizations stakeholders are.', qAr: 'من هم أصحاب المصلحة؟', aEn: 'Stakeholders are people and organizations affected by business activities, such as shareholders, employees, customers, business partners, and local communities.', a: 'كل من يتأثر: مساهمين، موظفين، عملاء، شركاء، مجتمع.' },
        { q: 'Explain what kind of idea CSR is.', qAr: 'اشرح CSR.', aEn: 'CSR (Corporate Social Responsibility) is the idea that businesses are responsible not only for making a profit but also for contributing to society, such as caring for the environment and supporting local communities.', a: 'الشركة تساهم في المجتمع والبيئة مش بس تكسب.' },
        { q: 'Compliance is the idea that companies should follow what?', qAr: 'الالتزام يعني الشركة تتبع إيه؟', aEn: 'Laws and social rules.', a: 'القوانين والقواعد الاجتماعية.' },
        { q: 'According to ESG, who evaluates companies from environmental, social, and governance perspectives?', qAr: 'مين بيقيّم الشركات حسب ESG؟', aEn: 'Investors (and others).', a: 'المستثمرون.' },
        { q: 'A company switches to a cheaper supplier with labor and environmental problems. (i) Who benefits/is harmed? (ii) CSR responsibilities? (iii) Propose one action.', qAr: 'حالة المورد الأرخص.', aEn: '(i) Benefit: shareholders (higher profit) and possibly customers (lower prices). Harmed: the supplier\'s workers, the local community and environment, and the company\'s own reputation. (ii) The company should consider workers\' rights and environmental protection in its supply chain, not only cost. (iii) Require the supplier to improve its practices or choose a responsible supplier, because this protects trust and leads to sustainable growth.', a: 'شوف المثال المحلول.' },
      ],
      quiz: [
        { q: 'A company in which ALL investors have unlimited liability:', options: ['Corporation', 'LLC', 'General Partnership', 'Limited Partnership'], correct: 2, why: 'General = الكل غير محدود.' },
        { q: 'Which form raises funds by issuing shares and is best for raising large capital?', options: ['Sole proprietorship', 'Corporation', 'NGO', 'General partnership'], correct: 1, why: 'Corporation.' },
        { q: 'A public enterprise primarily aims at:', options: ['Profit', 'Public interest', 'Dividends', 'Speculation'], correct: 1, why: 'المصلحة العامة.' },
        { q: 'Directors are elected at:', options: ['The central bank', 'The shareholders\' meeting', 'The stock exchange', 'The FRA'], correct: 1, why: 'الجمعية العمومية.' },
        { q: 'ESG is mainly a standard used by:', options: ['Customers to shop', 'Investors to evaluate companies', 'Governments to tax', 'Banks to print money'], correct: 1, why: 'Investors.' },
        { q: 'Without ___, CSR cannot be achieved.', options: ['Dividends', 'Compliance', 'Advertising', 'Monopoly'], correct: 1, why: 'Compliance هو الأساس.' },
        { q: 'An organization independent of the government, often working across borders on human rights:', options: ['NPO', 'NGO', 'LLC', 'Public enterprise'], correct: 1, why: 'NGO.' },
        { q: 'Profit =', options: ['Revenue + Costs', 'Revenue − Costs', 'Costs − Revenue', 'Sales × Price'], correct: 1, why: 'الإيراد ناقص التكلفة.' },
      ],
    },

    // ───────────────────────── Lesson 6
    {
      id: 6,
      en: 'Business Operations and the Economy',
      ar: 'عمليات الشركات والاقتصاد',
      page: 18,
      overview:
        'إزاي الشركات بتحرك الاقتصاد: الفاعلين الاقتصاديين الثلاثة والدورة الاقتصادية، طرق قياس GDP الثلاثة، أثر المضاعف (فيه حسابات!)، سلسلة الإمداد وسلسلة القيمة، والعلاقة بين الشركات والحكومة والاستثمار الأجنبي والمناطق الاقتصادية الخاصة.',
      objectives: [
        'أشرح الدورة الاقتصادية بين الأسر والشركات والحكومة',
        'أعرف طرق قياس GDP الثلاثة',
        'أحسب أثر المضاعف',
        'أفرق بين سلسلة الإمداد وسلسلة القيمة وأحسب القيمة المضافة',
        'أشرح FDI والمناطق الاقتصادية الخاصة',
      ],
      sections: [
        {
          en: 'Businesses Drive the Economy',
          ar: 'الشركات تحرك الاقتصاد',
          enText: 'Economic circulation: the continuous flow of money, goods, services, and labor among the three economic actors.',
          body: `**الفاعلون الاقتصاديون الثلاثة:**
- **الأسر {{Households}}**: بتقدم **العمل** وتاخد دخل وتستهلك سلع وخدمات.
- **الشركات {{Businesses}}**: بتستخدم العمل والموارد علشان **تنتج** سلع وخدمات.
- **الحكومة {{Government}}**: بتجمع **ضرائب** وتقدم **خدمات عامة**.

**الدورة الاقتصادية {{Economic Circulation}}**: تدفق مستمر للفلوس والسلع والخدمات والعمل بين التلاتة:
- الأسر ← الشركات: عمل + فلوس مقابل السلع. الشركات ← الأسر: سلع + أجور وفوائد وتوزيعات.
- الأسر والشركات ← الحكومة: ضرائب. الحكومة ← الأسر: مرتبات موظفين حكومة + معاشات وتأمينات اجتماعية + خدمات. الحكومة ← الشركات: دعم {{subsidies}} + دفع مقابل سلع.

**طرق قياس GDP الثلاثة** (المجموع واحد في المبدأ):
- **الإنتاج {{production approach}}**
- **الإنفاق {{expenditure approach}}**
- **الدخل {{income approach}}**
- مثال: شركة أنتجت كوتشيات بـ 1,500، الأسر صرفت 1,500 تشتريها، والشركة وزعت الـ 1,500 أجور وأرباح وضرائب ← التلاتة = **1,500 جنيه**.`,
        },
        {
          en: 'The Multiplier Effect',
          ar: 'أثر المضاعف',
          enText: 'An increase in spending leads to a chain reaction of increases in income and spending.',
          body: `**أثر المضاعف {{Multiplier Effect}}**: زيادة في الإنفاق بتعمل **سلسلة** من زيادة الدخل والإنفاق، فالدخل الكلي بيزيد **أكتر** من الزيادة الأولى.

**مثال الكتاب:** كل واحد بيصرف **80%** من الدخل الإضافي ويحوّش **20%**.
- الأسرة A دفعت 1,000 لشركة الاتصالات (جولة 1: **1,000**)
- الشركة صرفت 80% أجور ← **800**
- الموظفين صرفوا 80% في محل تاني ← **640**
- اللي بعده ← **512**
- مجموع أول 4 جولات = 1,000 + 800 + 640 + 512 = **2,952 جنيه** والسلسلة مكملة.

📌 لو السلسلة كملت للآخر: المجموع = الإنفاق الأول ÷ (1 − نسبة الإنفاق) = 1,000 ÷ 0.2 = **5,000** (معلومة إضافية للفهم).

⚠️ ده مثال مبسط؛ الأثر الحقيقي ممكن يكون أقل بسبب: **الضرائب، الواردات، سداد الديون، حدود الطاقة الإنتاجية، وتغير الأسعار**.`,
        },
        {
          en: 'Supply Chain and Value Chain',
          ar: 'سلسلة الإمداد وسلسلة القيمة',
          enText: 'Added value = selling price − purchase cost.',
          body: `**سلسلة الإمداد {{Supply Chain}} = تدفق السلع**: من الخامات ← إنتاج ← نقل ← بيع ← مستهلك.
- **التقسيم الدولي للعمل {{International Division of Labor}}**: كل دولة تتخصص في اللي عندها فيه ميزة علشان تزود الكفاءة.
- **الإسناد الخارجي {{Outsourcing}}**: الشركة بتدّي جزء من شغلها لشركات بره علشان الكفاءة أو تقليل التكاليف.
- النتيجة: سلاسل الإمداد بقت **شبكات دولية معقدة**.

**القيمة المضافة {{Added Value}}** = **سعر البيع − تكلفة الشراء**.

**سلسلة القيمة {{Value Chain}}**: تحليل بيركز **مش على تدفق السلع** لكن على **تراكم القيمة المضافة** في كل مرحلة.
- مثال مصر: مكونات مستوردة ← (قيمة مضافة: تصنيع وتجميع) ← (تغليف وتخزين ونقل) ← (بيع وتوزيع) ← بيع في مصر أو تصدير.`,
        },
        {
          en: 'Businesses, Government, and Society',
          ar: 'التفاعل بين الشركات والحكومة والمجتمع',
          enText: 'Foreign Direct Investment: a business expands overseas and conducts production or operations locally.',
          body: `**علاقة في الاتجاهين:** الشركات بتدفع **ضرائب الشركات {{corporate taxes}}** من أرباحها ← الحكومة بتقدم **خدمات عامة {{public services}}** (طرق، مياه، شرطة، مدارس، مستشفيات) ← ودي أساس شغل الشركات وحياة الناس.

**الاستثمار الأجنبي المباشر {{FDI}}**: شركة بتتوسع بره بلدها وبتنتج أو تشتغل **محلياً** هناك.
- الشركة بتكسب: **توسع في السوق وتقليل تكاليف** {{market expansion and cost reduction}}.
- البلد المضيف بيكسب: **توظيف وتكنولوجيا** {{employment and technology}}.

**المناطق الاقتصادية الخاصة {{Special Economic Zones}}**: مناطق محددة لدعم الصناعة واللوجستيات والاستثمار ببنية تحتية وخدمات إدارية وقواعد تنظيمية خاصة.
- بتجذب الشركات ← **زيادة الاستثمار والتوظيف**.
- نمو الشركات ← **دخل** أعلى للموظفين + **إيرادات ضريبية** أعلى.`,
        },
      ],
      terms: [
        { en: 'Households', ar: 'الأسر', def: 'تقدم العمل وتستهلك' },
        { en: 'Businesses', ar: 'الشركات', def: 'تنتج السلع والخدمات' },
        { en: 'Government', ar: 'الحكومة', def: 'تجمع الضرائب وتقدم الخدمات العامة' },
        { en: 'Economic Circulation', ar: 'الدورة الاقتصادية', def: 'تدفق مستمر للنقود والسلع والعمل بين الفاعلين' },
        { en: 'Subsidies', ar: 'الدعم الحكومي', def: 'مساعدات مالية من الحكومة' },
        { en: 'Production approach', ar: 'طريقة الإنتاج', def: 'قياس GDP بقيمة الإنتاج' },
        { en: 'Expenditure approach', ar: 'طريقة الإنفاق', def: 'قياس GDP بالإنفاق' },
        { en: 'Income approach', ar: 'طريقة الدخل', def: 'قياس GDP بالدخول الموزعة' },
        { en: 'Multiplier Effect', ar: 'أثر المضاعف', def: 'زيادة الإنفاق تولد سلسلة زيادات في الدخل أكبر من الأصل' },
        { en: 'International Division of Labor', ar: 'التقسيم الدولي للعمل', def: 'تخصص الدول فيما تتميز فيه' },
        { en: 'Outsourcing', ar: 'الإسناد الخارجي', def: 'تفويض جزء من العمل لشركات خارجية' },
        { en: 'Added Value', ar: 'القيمة المضافة', def: 'سعر البيع − تكلفة الشراء' },
        { en: 'Value Chain', ar: 'سلسلة القيمة', def: 'تحليل تراكم القيمة المضافة في كل مرحلة' },
        { en: 'Corporate taxes', ar: 'ضرائب الشركات', def: 'ضرائب تدفعها الشركات من أرباحها' },
        { en: 'Public services', ar: 'الخدمات العامة', def: 'طرق ومياه وشرطة ومدارس ومستشفيات' },
        { en: 'Foreign Direct Investment (FDI)', ar: 'الاستثمار الأجنبي المباشر', def: 'شركة تنتج أو تعمل محلياً في دولة أخرى' },
        { en: 'Special Economic Zones', ar: 'المناطق الاقتصادية الخاصة', def: 'مناطق بقواعد وخدمات خاصة لجذب الاستثمار' },
      ],
      tricks: [
        'طرق GDP: **"إنتاج – إنفاق – دخل"** = **P-E-I** والتلاتة **متساوية**.',
        'المضاعف: كل جولة = الجولة اللي قبلها × نسبة الإنفاق (0.8). 1000 → 800 → 640 → 512 → 409.6...',
        '**Supply chain = flow of GOODS** (حركة السلعة). **Value chain = accumulation of VALUE** (تراكم القيمة). الكلمتين دول بيفرقوا الإجابة!',
        'FDI: الشركة تكسب **سوق + تكلفة أقل**، البلد يكسب **وظايف + تكنولوجيا**.',
        'القيمة المضافة = **بعت بكام − اشتريت بكام**.',
      ],
      examples: [
        {
          title: 'حساب المضاعف',
          problem: 'Initial spending is 2,000 EGP and each recipient spends 75%. Find the first four rounds and their total.',
          steps: ['جولة 1 = 2,000', 'جولة 2 = 2,000 × 0.75 = 1,500', 'جولة 3 = 1,500 × 0.75 = 1,125', 'جولة 4 = 1,125 × 0.75 = 843.75', 'المجموع = 5,468.75'],
          answer: 'Partial total of 4 rounds = 5,468.75 EGP (full chain ≈ 2,000 ÷ 0.25 = 8,000 EGP)',
        },
        {
          title: 'القيمة المضافة',
          problem: 'A factory buys components for 300 EGP and sells the assembled product for 500 EGP.',
          steps: ['القيمة المضافة = 500 − 300'],
          answer: 'Added value = 200 EGP',
        },
      ],
      mistakes: [
        'قول إن طرق GDP التلاتة بتدّي أرقام مختلفة ❌ (في المبدأ متساوية).',
        'الخلط بين Supply chain و Value chain ❌.',
        'نسيان إن المضاعف الحقيقي أقل بسبب الضرائب والواردات.',
      ],
      tryQs: [
        { q: 'Explain the three approaches used to measure GDP and the relationship among their totals.', qAr: 'طرق قياس GDP والعلاقة بينها.', aEn: 'GDP can be measured by the production approach, the expenditure approach, and the income approach. In principle, the totals calculated using the three approaches are equal.', a: 'إنتاج وإنفاق ودخل، ومجموعهم متساوي.' },
        { q: 'Explain what kind of effect spending has according to the multiplier effect.', qAr: 'أثر الإنفاق حسب المضاعف.', aEn: 'An increase in spending leads to a chain reaction of increases in income and spending, so total income in the economy rises by more than the initial increase in spending.', a: 'سلسلة زيادات تخلي الدخل يزيد أكتر من الإنفاق الأول.' },
        { q: 'Explain what a supply chain is.', qAr: 'اشرح سلسلة الإمداد.', aEn: 'A supply chain is the series of processes through which goods move from the procurement of raw materials, through production, transportation, and sales, until they reach consumers.', a: 'رحلة السلعة من الخام للمستهلك.' },
        { q: 'Explain what a value chain is.', qAr: 'اشرح سلسلة القيمة.', aEn: 'A value chain is a way of analyzing business activities that focuses not on the flow of goods but on the accumulation of added value at each stage.', a: 'تحليل تراكم القيمة المضافة في كل مرحلة.' },
        { q: 'What is FDI? What effects is it considered to produce?', qAr: 'ما FDI وآثاره؟', aEn: 'FDI is a form of investment in which a business expands overseas and conducts production or operations locally. Businesses can achieve market expansion and cost reduction, while host countries gain employment and technology.', a: 'الشركة: سوق وتكلفة أقل. البلد: وظايف وتكنولوجيا.' },
        { q: 'Explain what effects establishing special economic zones is considered to have.', qAr: 'آثار المناطق الاقتصادية الخاصة.', aEn: 'They attract businesses and promote the expansion of investment and employment. Business growth can increase employees\' income and contribute to society through increased tax revenue.', a: 'جذب شركات ← استثمار وتوظيف ← دخل وضرائب أعلى.' },
      ],
      quiz: [
        { q: 'Which actor collects taxes and provides public services?', options: ['Households', 'Businesses', 'Government', 'Banks'], correct: 2, why: 'الحكومة.' },
        { q: 'In principle, the three approaches to measuring GDP give:', options: ['Different totals', 'Equal totals', 'Only production matters', 'Income is always higher'], correct: 1, why: 'متساوية.' },
        { q: 'Each recipient spends 80%. If initial spending is 1,000 EGP, the third round is:', options: ['800', '640', '512', '600'], correct: 1, why: '1000 → 800 → 640.' },
        { q: 'Which may make the real multiplier effect smaller?', options: ['Taxes and imports', 'Higher spending ratio', 'More rounds', 'Lower savings'], correct: 0, why: 'الضرائب والواردات وسداد الديون...' },
        { q: 'Added value =', options: ['Purchase cost − selling price', 'Selling price − purchase cost', 'Price × quantity', 'Profit + tax'], correct: 1, why: 'بيع − شراء.' },
        { q: 'Analysis focusing on the accumulation of added value at each stage:', options: ['Supply chain', 'Value chain', 'Outsourcing', 'FDI'], correct: 1, why: 'Value chain.' },
        { q: 'Delegating part of operations to external companies:', options: ['Outsourcing', 'FDI', 'Subsidy', 'Listing'], correct: 0, why: 'Outsourcing.' },
        { q: 'Host countries of FDI mainly gain:', options: ['Market expansion', 'Employment and technology', 'Cost reduction', 'Dividends'], correct: 1, why: 'السوق والتكلفة للشركة؛ الوظايف والتكنولوجيا للبلد.' },
      ],
    },

    // ───────────────────────── Lesson 7
    {
      id: 7,
      en: 'Income, Expenses, and Economic Behavior',
      ar: 'الدخل والمصروفات والسلوك الاقتصادي',
      page: 21,
      overview:
        'الأجور الاسمية والحقيقية (وحساب نسبة التغير)، أنواع الدخل، التكاليف الثابتة والمتغيرة، الميل للاستهلاك والادخار، تكلفة الفرصة البديلة، الدخل المتاح، مفارقة الادخار، ودور الحكومة والدعم.',
      objectives: [
        'أفرق بين الأجر الاسمي والحقيقي وأحسب نسبة التغير',
        'أعدد أنواع الدخل الأربعة',
        'أصنف المصروفات لثابتة ومتغيرة',
        'أشرح تكلفة الفرصة البديلة ومفارقة الادخار',
      ],
      sections: [
        {
          en: 'Types and Sources of Income',
          ar: 'أنواع الدخل ومصادره',
          enText: 'Real wages increase when the percentage increase in nominal wages exceeds the percentage increase in prices.',
          body: `**الأجر الاسمي {{Nominal Wages}}**: المبلغ اللي بتقبضه فعلاً (القيمة المكتوبة) من غير ما تحسب تغير الأسعار.
**الأجر الحقيقي {{Real Wages}}**: الأجر بعد تعديله بالتضخم = **القوة الشرائية** (تقدر تشتري بيه إيه فعلاً).

✅ الأجر الحقيقي **يزيد** لما **نسبة زيادة الأجر الاسمي > نسبة زيادة الأسعار**.

**نسبة الزيادة {{Percentage increase}}** = (القيمة الجديدة − الأصلية) ÷ الأصلية × 100

**أنواع الدخل:**
- **دخل العمل {{Earned Income}}**: أجور ومرتبات من الشغل؛ بيتحدد بساعات العمل والمهارات.
- **دخل النشاط التجاري {{Business Income}}**: من إدارة مشروعك الخاص = المبيعات − التكاليف؛ **بيتغير حسب الأداء**.
- **دخل الأصول {{Asset Income}}**: من امتلاك أصول (ودائع، أسهم، عقارات). لازم تراجع الشروط والتوافق مع الشريعة.
- **التحويلات {{Remittances}}**: فلوس بيبعتها اللي شغالين بره لبلدهم؛ بتأثر على الأسر والاقتصاد كله (استهلاك واستثمار).`,
        },
        {
          en: 'Structure of Expenditure',
          ar: 'هيكل الإنفاق',
          enText: 'Opportunity cost: the value of the next best alternative that is given up when a choice is made.',
          body: `**(أ) ثابتة ومتغيرة:**
- **تكاليف ثابتة {{Fixed Costs}}**: ثابتة كل شهر: إيجار، تأمين، اشتراكات شهرية.
- **تكاليف متغيرة {{Variable Costs}}**: بتتغير حسب الاستخدام ونمط الحياة: أكل، ترفيه.

**(ب) الاستهلاك والادخار:**
- **الميل للاستهلاك {{Propensity to Consume}}**: نسبة الدخل اللي بتتصرف.
- **الميل للادخار {{Propensity to Save}}**: نسبة الدخل اللي بتتحوش.
- في النموذج المبسط: **الميل للاستهلاك + الميل للادخار = 100%**؛ لو واحد زاد التاني يقل.

**(ج) تكلفة الفرصة البديلة {{Opportunity Cost}}**: قيمة **أفضل بديل تاني** إنت سبته لما اخترت. مثلاً: لو صرفت 200 على لعبة، تكلفة الفرصة = الكتاب اللي كنت هتشتريه بيهم (لو هو البديل الأفضل). مهمة علشان تاخد قرارات أحسن بموارد محدودة.`,
        },
        {
          en: 'Households and the Economy',
          ar: 'العلاقة بين الأسر والاقتصاد',
          enText: 'Paradox of thrift: if many households reduce consumption at the same time, overall demand may decline.',
          body: `**الدخل المتاح {{Disposable Income}}**: اللي بيفضل بعد خصم **الضرائب والتأمينات الاجتماعية** (اللي بتمول العلاج والمعاشات) وتقدر تتصرف فيه بحرية.
- الأسر بتوزعه على: استهلاك، ادخار، سداد ديون، ومصاريف تانية.
- الدخل المتاح يزيد ← الاستهلاك يزيد ← مبيعات أكتر ← **إنتاج الشركات {{business production}}** ينشط.
- استهلاك كل أسرة صغير، لكن مجموع استهلاك كل الأسر **جزء مهم من GDP**.

**مفارقة الادخار {{Paradox of Thrift}}**: الادخار **كويس للأسرة الواحدة**، لكن لو **أسر كتير** قللت الاستهلاك **في نفس الوقت** ← الطلب الكلي يقل ← الدخل والإنتاج يقلوا. (حاجة كويسة للفرد بقت مشكلة للمجتمع!)

**دور الحكومة:** بتدعم استهلاك الأسر ونشاط الشركات بالإنفاق والدعم المالي علشان تزود **التوظيف والدخل**.
- **الدعم الحكومي {{Government Subsidies}}**: الحكومة بتغطي جزء من تكلفة سلع/خدمات معينة فالناس تشتريها أرخص. بيتمول من **الضرائب + الاقتراض الحكومي + إيرادات عامة تانية**.`,
        },
      ],
      terms: [
        { en: 'Nominal Wages', ar: 'الأجور الاسمية', def: 'المبلغ المقبوض فعلاً دون اعتبار الأسعار' },
        { en: 'Real Wages', ar: 'الأجور الحقيقية', def: 'الأجور بعد تعديلها بالتضخم = القوة الشرائية' },
        { en: 'Purchasing power', ar: 'القوة الشرائية', def: 'ما يمكن شراؤه فعلاً بالمال' },
        { en: 'Earned Income', ar: 'دخل العمل', def: 'أجور ومرتبات من العمل' },
        { en: 'Business Income', ar: 'دخل النشاط التجاري', def: 'ربح المشروع الخاص (مبيعات − تكاليف)' },
        { en: 'Asset Income', ar: 'دخل الأصول', def: 'دخل من امتلاك ودائع وأسهم وعقارات' },
        { en: 'Remittances', ar: 'التحويلات من الخارج', def: 'أموال يرسلها العاملون بالخارج' },
        { en: 'Fixed Costs', ar: 'التكاليف الثابتة', def: 'لا تتغير (إيجار، اشتراكات)' },
        { en: 'Variable Costs', ar: 'التكاليف المتغيرة', def: 'تتغير بالاستخدام (أكل، ترفيه)' },
        { en: 'Propensity to Consume', ar: 'الميل للاستهلاك', def: 'نسبة الدخل المنفقة' },
        { en: 'Propensity to Save', ar: 'الميل للادخار', def: 'نسبة الدخل المدخرة' },
        { en: 'Opportunity Cost', ar: 'تكلفة الفرصة البديلة', def: 'قيمة أفضل بديل تم التخلي عنه' },
        { en: 'Disposable Income', ar: 'الدخل المتاح', def: 'الدخل بعد الضرائب والتأمينات' },
        { en: 'Paradox of Thrift', ar: 'مفارقة الادخار', def: 'ادخار الجميع معاً يقلل الطلب والدخل الكلي' },
        { en: 'Government Subsidies', ar: 'الدعم الحكومي', def: 'تغطية الحكومة لجزء من تكلفة سلع' },
      ],
      tricks: [
        '**مقارنة الاسمي والحقيقي:** احسب نسبة زيادة الدخل ونسبة زيادة الأسعار. **الدخل % > الأسعار %** ← القوة الشرائية **تحسنت**. **الدخل % < الأسعار %** ← **قلت**.',
        '**Propensity to consume + Propensity to save = 100%**. لو الاستهلاك 70% ← الادخار 30%.',
        'مفارقة الادخار = **"كويس لواحد، وحش للكل"**. الكلمة المفتاحية: **at the same time**.',
        'Disposable = **بعد** الضرائب والتأمينات (Dispose = تتصرف فيه بحرية).',
        'الدعم مش من الضرائب بس — كمان **اقتراض حكومي**. (سؤال صح وغلط مشهور)',
      ],
      examples: [
        {
          title: 'سؤال الكتاب (a): هل القوة الشرائية تحسنت؟',
          problem: 'Income rises from 10,000 to 10,800 EGP; essential goods rise from 8,000 to 9,000 EGP.',
          steps: [
            'نسبة تغير الدخل = (10,800 − 10,000) ÷ 10,000 × 100 = **8%**',
            'نسبة تغير السلع = (9,000 − 8,000) ÷ 8,000 × 100 = **12.5%**',
            '8% < 12.5% ← القوة الشرائية **قلت**',
            'كمان: اللي فاضل بعد الضروريات كان 2,000 وبقى 1,800 بس',
            'اقتراح: تقلل المصروفات المتغيرة/الكماليات (wants) علشان تغطي الضروريات',
          ],
          answer: '(i) 8% (ii) 12.5% (iii) Purchasing power declined because prices of essentials rose faster than income. (iv) Reduce discretionary spending on wants (e.g., entertainment) so that essential spending is protected.',
        },
        {
          title: 'الأجر الحقيقي',
          problem: 'Nominal wage rises by 5% while prices rise by 3%.',
          steps: ['5% > 3%', 'الأجر الحقيقي زاد (تقريباً 2%)'],
          answer: 'Real wages increased.',
        },
      ],
      mistakes: [
        'القسمة على الرقم الجديد في نسبة التغير ❌.',
        'افتكار إن زيادة الأجر الاسمي معناها دايماً إنك بقيت أغنى ❌.',
        'الخلط بين الإيجار (ثابت) والأكل (متغير).',
      ],
      tryQs: [
        { q: 'Income 10,000 → 10,800 EGP; essentials 8,000 → 9,000 EGP. (i) % change in income (ii) % change in essentials (iii) Did purchasing power improve? (iv) Propose one way to avoid reducing essential spending.', qAr: 'سؤال الحساب.', aEn: '(i) (10,800−10,000)÷10,000×100 = 8% (ii) (9,000−8,000)÷8,000×100 = 12.5% (iii) It declined, because the cost of essentials rose faster (12.5%) than income (8%). (iv) Reduce spending on wants/variable costs (e.g., entertainment), because this frees money to cover essential goods.', a: 'شوف المثال المحلول.' },
        { q: 'Explain what earned income is.', qAr: 'اشرح دخل العمل.', aEn: 'Earned income is income such as wages and salaries obtained through work. It is determined by working hours, skills, and other factors.', a: 'أجور ومرتبات من الشغل.' },
        { q: 'Explain what business income is.', qAr: 'اشرح دخل النشاط التجاري.', aEn: 'Business income is income obtained by running one\'s own business. It is the profit calculated by subtracting costs from sales and is likely to vary depending on performance.', a: 'ربح مشروعك ويتغير حسب الأداء.' },
        { q: 'Even if nominal wages rise, purchasing power may not rise. Explain why.', qAr: 'ليه زيادة الأجر الاسمي ممكن متزودش القوة الشرائية؟', aEn: 'Because if prices rise by a larger percentage than nominal wages, real wages fall, so the money received buys fewer goods and services.', a: 'لأن الأسعار ممكن تزيد بنسبة أكبر.' },
        { q: 'What kinds of expenses can be considered fixed household expenses? Give examples.', qAr: 'أمثلة لمصروفات ثابتة.', aEn: 'Expenses that remain constant, such as rent, insurance, and monthly subscription fees.', a: 'إيجار، تأمين، اشتراكات.' },
        { q: 'What kinds of expenses can be considered variable household expenses? Give examples.', qAr: 'أمثلة لمصروفات متغيرة.', aEn: 'Expenses that change depending on usage and lifestyle, such as food and entertainment.', a: 'أكل وترفيه.' },
        { q: 'Explain what it means to "consider opportunity cost."', qAr: 'معنى مراعاة تكلفة الفرصة البديلة.', aEn: 'It means considering the value of the next best alternative that is given up when making a choice, in order to make better decisions with limited resources.', a: 'تفكر في أفضل بديل هتتنازل عنه.' },
        { q: 'Many households increase savings and reduce spending at the same time because of price uncertainty. Explain one possible effect on the economy.', qAr: 'أثر تقليل الأسر للإنفاق في نفس الوقت.', aEn: 'Overall demand in the economy may decline, so businesses sell less and reduce production, which can cause income and employment to fall (the paradox of thrift).', a: 'مفارقة الادخار: طلب أقل ← إنتاج ودخل أقل.' },
        { q: 'Explain what the government does to support household consumption and business activities.', qAr: 'دور الحكومة في دعم الاستهلاك.', aEn: 'The government supports them through spending and financial support, such as subsidies that cover part of the cost of certain goods or services, aiming to increase employment and income.', a: 'إنفاق ودعم مالي لزيادة التوظيف والدخل.' },
      ],
      quiz: [
        { q: 'Real wages increase when:', options: ['Nominal wages rise by any amount', 'The % rise in nominal wages exceeds the % rise in prices', 'Prices rise faster than wages', 'Taxes rise'], correct: 1, why: 'لازم الأجر يزيد بنسبة أكبر من الأسعار.' },
        { q: 'Income from owning deposits, stocks, and real estate:', options: ['Earned income', 'Business income', 'Asset income', 'Remittances'], correct: 2, why: 'Asset income.' },
        { q: 'Which is a fixed cost for a household?', options: ['Food', 'Entertainment', 'Rent', 'Snacks'], correct: 2, why: 'الإيجار ثابت.' },
        { q: 'If the propensity to consume is 75%, the propensity to save is:', options: ['75%', '25%', '100%', '50%'], correct: 1, why: '100 − 75.' },
        { q: 'The value of the next best alternative given up:', options: ['Fixed cost', 'Opportunity cost', 'Interest', 'Subsidy'], correct: 1, why: 'Opportunity cost.' },
        { q: 'Income after taxes and social insurance contributions:', options: ['Nominal income', 'Disposable income', 'GDP', 'Gross profit'], correct: 1, why: 'Disposable.' },
        { q: 'If many households cut consumption at the same time, demand may fall. This is:', options: ['Multiplier effect', 'Paradox of thrift', 'Inflation', 'Opportunity cost'], correct: 1, why: 'مفارقة الادخار.' },
        { q: 'Income rises from 4,000 to 4,200 EGP. The percentage increase is:', options: ['2%', '5%', '4.76%', '20%'], correct: 1, why: '200÷4000×100 = 5%.' },
      ],
    },

    // ───────────────────────── Lesson 8
    {
      id: 8,
      en: 'Expand: Research a Company Around You',
      ar: 'نشاط توسعي: ابحث عن شركة حولك',
      page: 23,
      activity: true,
      overview:
        'درس نشاط (مشروع جماعي). الهدف: تختار شركة قريبة منك، تبحث عنها من 3 زوايا، تفرّق بين الحقائق والآراء، وتعرضها قدام زمايلك ويتقيّم بـ Rubric من 20 درجة.',
      objectives: [
        'أحلل شركة من 3 زوايا: بتعمل إيه – بتكسب إزاي – علاقتها بالمجتمع',
        'أجمع معلومات من مصادر موثوقة وأفرق بين الحقيقة والرأي',
        'أعرض النتائج وأقيّم عروض زمايلي بالـ Rubric',
      ],
      sections: [
        {
          en: 'Three Perspectives for Analyzing a Company',
          ar: 'ثلاث زوايا لتحليل الشركة',
          enText: '(i) What does the company do? (ii) How does it make profits? (iii) How does it relate to society?',
          body: `**ليه ندرس شركات قريبة مننا؟** علشان نفهم إن نشاطنا الاقتصادي اليومي قايم عليها، ونعرف القيمة اللي بتقدمها وإزاي بتكسب.

**(1) الشركة بتعمل إيه؟** إيه **منتجاتها أو خدماتها {{products or services}}**؟ مين **عملاؤها المستهدفين {{target customers}}**؟
**(2) بتكسب إزاي؟** بتجيب **إيرادات {{revenue}}** إزاي؟ وإيه **هيكل التكاليف {{cost structure}}**؟ (التسعير؟ تكلفة الخامات؟ العمالة؟)
**(3) علاقتها بالمجتمع؟** مساهمتها في المجتمع المحلي و **CSR** (البيئة؟ توظيف السيدات؟)`,
        },
        {
          en: 'Steps and Tools for Research',
          ar: 'خطوات وأدوات البحث',
          enText: 'Use multiple sources to verify the accuracy and reliability of information.',
          body: `**(1) جمع المعلومات:**
- **الموقع الرسمي للشركة**: النشاط والرؤية والمنتجات.
- **مصادر موثوقة تانية**: جرايد، جهات حكومية، اتحادات صناعية. ابحث بـ "اسم الشركة + business" أو "+ strengths".
- **مقابلات وزيارات**: لو ينفع، بإذن مسبق وبالإجراءات الرسمية. **متجمعش معلومات شخصية أو سرية.**
- لو مفيش زيارة: استخدم معلومات الشركة العامة + **مصدر موثوق واحد على الأقل مش من الشركة**.
- استخدم **أكتر من مصدر** للتأكد من الدقة.

**(2) تحليل المعلومات:** ليه الناس بتختار منتجاتها؟ إيه **نقاط قوتها {{strengths}}** (سعر مناسب، انتشار، خدمة عملاء)؟ إيه **التحديات {{challenges}}** المستقبلية (تقلب العملة، منافسين جدد، نقص الأدوات الرقمية)؟ ← فكر في **"ليه؟"**.

**(3) تنظيم المعلومات:** قسّمها لـ **حقائق {{Facts}}** (معلومات موضوعية) و**آراءك {{opinions}}** (تقييمات وانطباعات).

**(4) العرض:** نظرة عامة + مميزات المنتجات (حقائق) ← نقاط القوة والتحديات (آراء). لخص بوضوح واستخدم سلايدز لو لازم، واسمع زمايلك واسأل.`,
        },
        {
          en: 'The Rubric (20 points)',
          ar: 'معايير التقييم (20 درجة)',
          enText: 'Accuracy (4) – Facts vs opinions (3) – Economic & social analysis (5) – Evidence (4) – Clear presentation & limitations (4)',
          body: `| المعيار | الدرجة |
|---|---|
| دقة المصادر وملاءمتها (رسمي + مصدر موثوق آخر) | 4 |
| التمييز بين الحقائق والآراء | 3 |
| تحليل الجوانب الاقتصادية (الربح والتكاليف) والاجتماعية | **5** |
| استخدام أدلة لدعم الاستنتاج | 4 |
| عرض واضح + ذكر اللي فضل غامض واحتياطات استخدام المعلومات | 4 |
| **المجموع** | **20** |

💡 **نصيحة ذهبية:** أعلى معيار (5 درجات) هو **التحليل الاقتصادي والاجتماعي**. ودايماً اكتب "حدود المعلومات" زي: معلومات الشركة الرسمية ممكن تركز على الإيجابيات بس، أو المعلومات ممكن تكون قديمة.`,
        },
      ],
      terms: [
        { en: 'Target customers', ar: 'العملاء المستهدفون', def: 'الفئة التي تخدمها الشركة' },
        { en: 'Revenue', ar: 'الإيرادات', def: 'الأموال الداخلة من المبيعات' },
        { en: 'Cost structure', ar: 'هيكل التكاليف', def: 'أنواع التكاليف التي تتحملها الشركة' },
        { en: 'Strengths', ar: 'نقاط القوة', def: 'ما يميز الشركة' },
        { en: 'Challenges', ar: 'التحديات', def: 'المشكلات المحتملة مستقبلاً' },
        { en: 'Facts', ar: 'الحقائق', def: 'معلومات موضوعية' },
        { en: 'Opinions', ar: 'الآراء', def: 'تقييمات وانطباعات شخصية' },
        { en: 'Rubric', ar: 'معايير التقييم', def: 'جدول درجات لتقييم العمل' },
        { en: 'Bias', ar: 'التحيز', def: 'ميل المعلومات لجانب معين' },
      ],
      tricks: [
        'الزوايا التلاتة: **"بيعمل إيه؟ – بيكسب إزاي؟ – بيفيد المجتمع إزاي؟"**',
        'أي جملة فيها رقم أو معلومة من مصدر = **حقيقة**. أي جملة فيها "I think / good / best" = **رأي**.',
        'متنساش **مصدر واحد على الأقل مش من الشركة نفسها**.',
      ],
      examples: [
        {
          title: 'نموذج تحليل سريع (شركة مخبوزات محلية - مثال افتراضي)',
          problem: 'Analyze a local bakery using the three perspectives.',
          steps: [
            'بتعمل إيه: عيش وحلويات طازة لسكان الحي والمدارس القريبة',
            'بتكسب إزاي: إيراد من البيع اليومي؛ تكاليف: دقيق وسكر (متغيرة)، إيجار وكهرباء (ثابتة)، عمالة',
            'المجتمع: بتوظف شباب من الحي، وبتتبرع بالعيش الزيادة',
            'قوة (رأي): أسعار مناسبة وقريب من الناس. تحدي: ارتفاع سعر الدقيق ومنافسين جدد',
          ],
          answer: 'Facts: products, customers, costs. Opinions: strengths & challenges. Limitation: information from the owner may focus on positive aspects.',
        },
      ],
      mistakes: ['خلط الحقائق بالآراء في العرض ❌', 'الاعتماد على موقع الشركة بس ❌', 'جمع معلومات شخصية عن الموظفين ❌'],
      tryQs: [
        { q: 'What are the three perspectives for analyzing a company?', qAr: 'ما الزوايا الثلاث لتحليل شركة؟', aEn: '(i) What the company does (products/services and target customers), (ii) How it makes profits (revenue and cost structure), (iii) How it relates to society (community contribution and CSR).', a: 'بتعمل إيه، بتكسب إزاي، علاقتها بالمجتمع.' },
        { q: 'Why should you use multiple sources when researching a company?', qAr: 'ليه نستخدم أكتر من مصدر؟', aEn: 'To verify the accuracy and reliability of information, because official company information may focus on positive aspects or may be outdated.', a: 'للتأكد من الدقة لأن مصدر الشركة ممكن يكون متحيز أو قديم.' },
        { q: 'What should you be careful about when conducting an interview or company visit?', qAr: 'احتياطات المقابلة أو الزيارة.', aEn: 'Obtain permission in advance, follow official procedures, and do not collect personal or confidential information.', a: 'إذن مسبق، إجراءات رسمية، ومفيش معلومات شخصية أو سرية.' },
      ],
      quiz: [
        { q: '"The company sells 500 loaves a day" is a:', options: ['Fact', 'Opinion', 'Challenge', 'Rubric'], correct: 0, why: 'معلومة موضوعية.' },
        { q: '"The company has the friendliest staff in town" is a:', options: ['Fact', 'Opinion', 'Revenue', 'Cost'], correct: 1, why: 'تقييم شخصي.' },
        { q: 'Which rubric criterion has the highest points (5)?', options: ['Accuracy of sources', 'Facts vs opinions', 'Analysis of economic and social aspects', 'Clear presentation'], correct: 2, why: 'التحليل = 5 درجات.' },
        { q: 'If a company visit is not possible, use public information plus:', options: ['Social media rumors', 'At least one reliable source not produced by the company', 'Personal data of employees', 'Nothing else'], correct: 1, why: 'مصدر موثوق خارجي.' },
      ],
    },
  ],
}
