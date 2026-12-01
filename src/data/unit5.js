// الوحدة الخامسة: أساسيات الاستثمار وإدارة الثروة
export const unit5 = {
  id: 5,
  en: 'Basics of Investing and Wealth Management',
  ar: 'أساسيات الاستثمار وإدارة الثروة',
  icon: '📈',
  lessons: [
    // ───────────────────────── Lesson 17
    {
      id: 17,
      en: 'What Is Investing?',
      ar: 'ما هو الاستثمار؟',
      page: 53,
      overview:
        'تعريف الاستثمار والفرق بينه وبين الادخار والمضاربة، النقط اللي تراجعها قبل ما تستثمر، العلاقة بين العائد والمخاطرة، أنواع المخاطر (سوق – ائتمان – سيولة – سعر صرف)، تحمل المخاطر، وأنواع الأصول (أسهم – سندات – عقارات – صناديق).',
      objectives: [
        'أفرق بين الادخار والاستثمار والمضاربة',
        'أشرح علاقة المخاطرة بالعائد',
        'أميز أنواع المخاطر الأربعة وأفسر أثر سعر الصرف',
        'أقارن الأسهم والسندات والعقارات والصناديق',
      ],
      sections: [
        {
          en: 'What Is Investment?',
          ar: 'ما هو الاستثمار؟',
          enText: 'Investment means committing money or other resources … in expectation of future returns while accepting uncertainty and risk.',
          body: `**الاستثمار {{Investment}}**: إنك تحط فلوس أو موارد في مشاريع أو أغراض **متوقع منها عائد مستقبلي**، مع **قبول عدم اليقين والمخاطرة**.
- ممكن تخسر جزء أو كل **رأس المال {{principal}}**.
- لو العائد **أقل من التضخم** ← مفيش **ربح حقيقي**.

**أنواع إدارة الفلوس:**
- **الادخار {{Savings}}**: إيداع في بنك ← خطر خسارة الأصل **قليل** والعائد **قليل**.
- **الاستثمار {{Investment}}**: في شركات أو أصول ← خطر **أعلى** وعائد ممكن **أعلى**.
- **المضاربة {{Speculation}}**: تداول علشان تكسب من **تقلبات الأسعار قصيرة المدى** ← صعب التنبؤ ← خطر خسارة **عالي جداً**.

**قبل ما تستثمر راجع:**
- **المخاطرة {{risk}}** في حدود تحمّلك؟
- **مدة الاستثمار {{investment period}}**؟
- **الرسوم {{fees}}**؟
- مناسب لأهدافك وظروفك؟
- عامل حساب **مصاريف المعيشة والطوارئ**؟ وعندك **ديون** لازم تسددها الأول؟`,
        },
        {
          en: 'Risk and Return',
          ar: 'المخاطرة والعائد',
          enText: 'There is no investment that offers both low risk and high return.',
          body: `- **المخاطرة {{Risk}}** في الاستثمار = **عدم اليقين** في قد إيه النتيجة ممكن تتغير — **تشمل التغير الإيجابي والسلبي**، مش الخسارة بس!
- **العائد {{Return}}**: النتيجة الكلية للاستثمار (ممكن موجبة أو سالبة).

- **مخاطرة عالية، عائد عالي {{high risk, high return}}**: العائد المتوقع كبير بس النتايج بتتقلب جامد.
- **مخاطرة منخفضة، عائد منخفض {{low risk, low return}}**.
- ⛔ **مفيش استثمار مخاطرته قليلة وعائده عالي.** (أي حد يقولك كده = نصب)

**أنواع المخاطر:**
- **مخاطر السوق {{Market Risk}}**: قيمة أصولك تتغير بسبب الاقتصاد واتجاهات السوق عموماً، بغض النظر عن أداء الاستثمار نفسه.
- **مخاطر الائتمان {{Credit Risk}}**: الجهة اللي استثمرت فيها أو سلفتها **متقدرش ترجع الفلوس** زي ما وعدت.
- **مخاطر السيولة {{Liquidity Risk}}**: **متقدرش تحوّل** الأصل لكاش بسرعة لما تحب تبيع.
- **مخاطر سعر الصرف {{Exchange Rate Risk}}**: قيمة الأصل الأجنبي بالجنيه تتغير بسبب سعر الصرف.
  - عندك أسهم أمريكية وسعرها بالدولار ثابت:
  - **الجنيه قوي (ارتفع) {{EGP appreciates}}** ← قيمتها بالجنيه **تقل** (العائد بالجنيه أصغر).
  - **الجنيه ضعف {{EGP depreciates}}** ← قيمتها بالجنيه **تزيد**.

**تحمّل المخاطر {{Risk Tolerance}}**: قد إيه تقدر تستحمل خسارة أو تقلب. بيختلف حسب **السن، الدخل، الأصول، الغرض** وغيرهم.`,
        },
        {
          en: 'Main Types of Investment Assets',
          ar: 'أنواع الأصول الاستثمارية',
          enText: 'Compared with stocks, bonds tend to have smaller price fluctuations, but they are not risk-free.',
          body: `**(أ) الأسهم {{Stocks}}**: بتدفع فلوس لشركة وتاخد أسهمها.
- عائد: **توزيعات {{dividends}}** حسب الأرباح + **أرباح رأسمالية {{capital gains}}** لو السعر طلع.
- عائد ممكن عالي، بس السعر **بيتقلب جامد** وممكن تخسر.

**(ب) السندات {{Bonds}}**: شهادات بتصدرها حكومات أو شركات علشان **تقترض**.
- بتاخد **فائدة** وإنت ماسكها، والأصل بيرجع **عند الاستحقاق {{at maturity}}** لو المُصدر قدر.
- تقلبها **أقل من الأسهم**، بس **مش خالية من المخاطر**.

**(ج) الاستثمار العقاري {{Real Estate Investment}}**: أرض أو مباني ← عائد من **ارتفاع القيمة + الإيجار**.
- القيمة والإيجار ممكن يقلوا، وبيعه بياخد وقت ← **مخاطر سيولة عالية نسبياً**.

**(د) صناديق الاستثمار {{Investment Fund}}**: فلوس من مستثمرين كتير **يديرها مديرين محترفين** في أصول متعددة.
- سهل تبدأ **بمبلغ صغير** وبيقلل المخاطر بـ **التنويع**.
- بس قيمته بتتقلب والأصل ممكن يقل.

← قارن **المخاطرة والعائد والسيولة** واختار اللي في حدود تحملك.`,
        },
      ],
      terms: [
        { en: 'Investment', ar: 'الاستثمار', def: 'توظيف المال توقعاً لعائد مع قبول المخاطرة' },
        { en: 'Principal', ar: 'رأس المال الأصلي', def: 'المبلغ المستثمر' },
        { en: 'Savings', ar: 'الادخار', def: 'إيداع بمخاطر وعائد منخفضين' },
        { en: 'Speculation', ar: 'المضاربة', def: 'التداول للربح من تقلبات قصيرة المدى' },
        { en: 'Investment period', ar: 'مدة الاستثمار', def: 'المدة المتوقعة للاستثمار' },
        { en: 'Fees', ar: 'الرسوم', def: 'تكاليف الاستثمار' },
        { en: 'Risk', ar: 'المخاطرة', def: 'عدم اليقين في تغير النتيجة (سلباً أو إيجاباً)' },
        { en: 'Return', ar: 'العائد', def: 'النتيجة الكلية للاستثمار' },
        { en: 'High risk, high return', ar: 'مخاطرة عالية عائد عالٍ', def: 'عائد كبير متوقع مع تقلب كبير' },
        { en: 'Market Risk', ar: 'مخاطر السوق', def: 'تغير القيمة بسبب ظروف الاقتصاد والسوق' },
        { en: 'Credit Risk', ar: 'مخاطر الائتمان', def: 'عجز الجهة عن السداد' },
        { en: 'Liquidity Risk', ar: 'مخاطر السيولة', def: 'صعوبة تحويل الأصل إلى نقد بسرعة' },
        { en: 'Exchange Rate Risk', ar: 'مخاطر سعر الصرف', def: 'تغير قيمة الأصل الأجنبي بالعملة المحلية' },
        { en: 'Appreciate / Depreciate', ar: 'ارتفاع / انخفاض قيمة العملة', def: 'الجنيه يقوى / يضعف' },
        { en: 'Risk Tolerance', ar: 'تحمل المخاطر', def: 'قدر الخسارة أو التقلب الذي يمكن قبوله' },
        { en: 'Capital gains', ar: 'الأرباح الرأسمالية', def: 'ربح من بيع الأصل بسعر أعلى' },
        { en: 'Maturity', ar: 'تاريخ الاستحقاق', def: 'موعد رد قيمة السند' },
        { en: 'Real Estate Investment', ar: 'الاستثمار العقاري', def: 'شراء أرض أو مبانٍ للعائد والإيجار' },
        { en: 'Investment Fund', ar: 'صندوق الاستثمار', def: 'أموال مجمعة يديرها محترفون في أصول متعددة' },
      ],
      tricks: [
        'الثلاثي: **Savings (أمان) < Investment (وسط) < Speculation (خطر عالي/قصير المدى)**.',
        'Risk **مش** = خسارة بس؛ هي **تقلب** في الاتجاهين. (سؤال صح/غلط مشهور)',
        'المخاطر الأربعة: **"سوق – ائتمان – سيولة – صرف"**. السيولة = **مش عارف أبيع بسرعة** (العقارات أشهر مثال).',
        'سعر الصرف مع أصل أجنبي: **الجنيه قوي ← خسارة بالجنيه**، **الجنيه ضعيف ← مكسب بالجنيه**.',
        'الاستثمار يحميك من التضخم لأنه ممكن يدّي عائد **أعلى من معدل التضخم** (البنك ممكن عائده يبقى أقل).',
        'الأسهم مخاطرتها أعلى من السندات لأن **سعرها مرتبط بأداء الشركة والاقتصاد**، والسندات بتدّي فائدة ثابتة والأصل بيرجع في الاستحقاق.',
      ],
      examples: [
        {
          title: 'مخاطر سعر الصرف',
          problem: 'You hold US stocks worth 1,000 USD. Rate changes from 50 to 45 EGP per USD; the stock price is unchanged.',
          steps: ['قبل: 1,000 × 50 = 50,000 جنيه', 'بعد: 1,000 × 45 = 45,000 جنيه', 'الجنيه قوي (appreciated) ← القيمة بالجنيه قلت 5,000'],
          answer: 'Value in EGP decreases from 50,000 to 45,000 EGP.',
        },
        {
          title: 'سؤال الكتاب (g): شخصين',
          problem: 'A needs money in 6 months and cannot accept a big loss. B has emergency savings, accepts fluctuation, goal in 10 years.',
          steps: ['A ← أهم حاجة تتأكد منها: **احتياج السيولة والمبلغ المطلوب** (لأن الفلوس لازم تبقى جاهزة وآمنة بعد 6 شهور)', 'B ← تتأكد من **الرسوم وموثوقية المنتج والجهة (مرخصة؟)** وقيمه الشخصية/الشريعة، لأن المدة طويلة والرسوم بتأثر جامد على المدى الطويل'],
          answer: 'A: confirm liquidity needs/amount needed (money must be safe and available in 6 months). B: confirm fees and that the product/provider is reliable and legally authorized (long horizon; fees accumulate).',
        },
      ],
      mistakes: [
        'قول إن المخاطرة = الخسارة فقط ❌.',
        'قول إن السندات مفيهاش مخاطر ❌.',
        'الاعتقاد بوجود استثمار قليل المخاطر عالي العائد ❌.',
      ],
      tryQs: [
        { q: 'Briefly explain what kind of economic activity investment is.', qAr: 'ما الاستثمار؟', aEn: 'Investment means committing money or other resources to businesses or other purposes in expectation of future returns while accepting uncertainty and risk.', a: 'توظيف المال لعائد مستقبلي مع قبول المخاطرة.' },
        { q: 'Explain why investment can be a way to prepare for inflation.', qAr: 'ليه الاستثمار وسيلة لمواجهة التضخم؟', aEn: 'Because inflation reduces the purchasing power of money kept as cash or low-return savings, while investments may produce returns higher than the inflation rate, allowing assets to grow in real terms.', a: 'لأنه ممكن يدّي عائد أعلى من التضخم.' },
        { q: 'Explain what kind of characteristic of financial products is meant by high risk, high return.', qAr: 'ما معنى high risk, high return؟', aEn: 'Investments that are expected to produce high returns tend to have results that fluctuate greatly.', a: 'عائد متوقع عالي مع تقلب كبير.' },
        { q: 'If you hold dollar-denominated US stocks and the EGP appreciates against the dollar, what happens to their value in EGP, even if the stock price does not change?', qAr: 'أسهم أمريكية والجنيه ارتفع.', aEn: 'Their value measured in EGP decreases.', a: 'القيمة بالجنيه تقل.' },
        { q: 'In general, which tends to involve greater risk and potentially higher returns, stocks or bonds? Why?', qAr: 'الأسهم ولا السندات أخطر؟', aEn: 'Stocks. Stock prices can fluctuate greatly depending on company performance and economic conditions, while bonds pay interest and return the principal at maturity if the issuer can meet its obligations, so their price fluctuations tend to be smaller.', a: 'الأسهم.' },
        { q: 'Explain what an investment fund is.', qAr: 'ما صندوق الاستثمار؟', aEn: 'A financial product in which money collected from many investors is invested in multiple assets by professional fund managers. It is easy to start with a small amount and may reduce risk through diversification, but the principal may decrease.', a: 'أموال مجمعة يديرها محترفون.' },
        { q: 'Person A needs funds in six months and cannot accept a large loss; Person B has emergency savings, accepts fluctuations, and has a 10-year goal. Identify the most important additional information for each and explain.', qAr: 'الشخصان A و B.', aEn: 'A: liquidity needs and the exact amount needed, because the money must be safe and available in six months. B: fees and the reliability of the product and provider (legally authorized), because over ten years fees accumulate and an unreliable provider could cause large losses; also personal values/Sharia compliance.', a: 'شوف المثال المحلول.' },
      ],
      quiz: [
        { q: 'Trading to earn from short-term price fluctuations:', options: ['Savings', 'Investment', 'Speculation', 'Insurance'], correct: 2, why: 'Speculation.' },
        { q: 'In investing, risk refers to:', options: ['Only losses', 'Uncertainty of how much results may change (positive or negative)', 'Guaranteed returns', 'Fees'], correct: 1, why: 'تقلب في الاتجاهين.' },
        { q: 'Which statement is TRUE?', options: ['Low risk, high return investments are common', 'There is no investment with both low risk and high return', 'Bonds are risk-free', 'Stocks never lose value'], correct: 1, why: 'مفيش قليل مخاطرة عالي عائد.' },
        { q: 'Not being able to convert an asset into cash quickly:', options: ['Market risk', 'Credit risk', 'Liquidity risk', 'Exchange rate risk'], correct: 2, why: 'Liquidity.' },
        { q: 'The issuer of a bond cannot repay as promised:', options: ['Credit risk', 'Liquidity risk', 'Market risk', 'Inflation'], correct: 0, why: 'Credit.' },
        { q: 'Holding US stocks, the EGP depreciates. Value in EGP tends to:', options: ['Decrease', 'Increase', 'Stay the same', 'Become zero'], correct: 1, why: 'الجنيه ضعف ← القيمة بالجنيه تزيد.' },
        { q: 'Which asset has relatively high liquidity risk?', options: ['Real estate', 'Cash', 'Bank deposit', 'ETF'], correct: 0, why: 'العقار بياخد وقت يتباع.' },
        { q: 'Money pooled from many investors and managed by professionals:', options: ['Bond', 'Investment fund', 'Stock', 'Deposit'], correct: 1, why: 'Fund.' },
      ],
    },

    // ───────────────────────── Lesson 18
    {
      id: 18,
      en: 'What Are Stocks?',
      ar: 'ما هي الأسهم؟',
      page: 55,
      overview:
        'السهم والمساهم (الحقوق والمسؤولية المحدودة)، العائد (Income gain و Capital gain)، ليه أسعار الأسهم بتتحرك (عرض وطلب، أداء الشركة، البيئة الخارجية، المؤشرات، معنويات السوق والفقاعات)، والبورصة (EGX، القيد، الطرح العام، المؤشرات، قراءة الشموع اليابانية).',
      objectives: [
        'أشرح حقوق المساهم ومسؤوليته المحدودة',
        'أفرق بين Income gain و Capital gain',
        'أشرح عوامل تحرك سعر السهم والفقاعة',
        'أعرف IPO و Listing و EGX وأقرأ الشموع',
      ],
      sections: [
        {
          en: 'Basics of Stocks',
          ar: 'أساسيات الأسهم',
          enText: 'Shareholders have the right to receive part of the company\'s profits as dividends and voting rights at shareholders\' meetings.',
          body: `**السهم {{Stock}}**: وحدة ملكية في الشركة. اللي بيشتري بيمول الشركة ويبقى **مالك جزئي**.
**المساهمون {{Shareholders}}**: كل ما تملك أسهم أكتر ← حصة ملكية أكبر.

**حقوق المساهم:**
- ياخد جزء من الأرباح كـ **توزيعات {{Dividends}}**.
- **حق التصويت** حسب عدد أسهمه في **الجمعية العمومية {{Shareholders' Meetings}}** (اختيار مجلس الإدارة وقرارات السياسة).

**مسؤولية المساهم:** ممكن يخسر جزء أو كل اللي استثمره. بس **حتى لو الشركة أفلست**، مش مسؤول عن ديونها **أكتر من اللي استثمره** = **مسؤولية محدودة {{Limited Liability}}**.

**عائد الأسهم:**
- **عائد الدخل {{Income Gain}}**: دخل من **الاحتفاظ** بالأصل ← في الأسهم = **التوزيعات**.
- **ربح رأسمالي {{Capital Gain}}**: ربح من **البيع** بسعر أعلى من سعر الشراء.`,
        },
        {
          en: 'Why Stock Prices Move',
          ar: 'لماذا تتحرك أسعار الأسهم؟',
          enText: 'Bubble: overly optimistic market sentiment causes asset prices to continue rising far beyond their real value.',
          body: `**سعر السهم {{Stock Price}}**: السعر اللي السهم بيتباع ويتشرى بيه في السوق. بيتغير حسب أداء الشركة، توقعاتها، والاقتصاد. ممكن ينزل تحت سعر شرائك ← **مخاطرة عالية، عائد عالي**.

**عوامل تحرك السعر:**
1. **العرض والطلب {{Demand and Supply}}** في السوق.
2. **أداء الشركة {{company performance}}**: أداء قوي ونمو متوقع ← ناس أكتر عايزة تشتري ← السعر يطلع. أداء أسوأ ← ينزل.
3. **البيئة الخارجية {{external environment}}**: سعر الصرف والاقتصاد المحلي والعالمي (شركات التصدير والاستيراد بتتأثر بسعر الصرف).
4. **المؤشرات الاقتصادية {{Economic Indicators}}** (التضخم، البطالة، النمو) اللي بتعلنها الحكومة والبنك المركزي ← ممكن تحرك الأسعار **بغض النظر عن أداء الشركة نفسها**.
5. **معنويات السوق {{Market Sentiment}}**: توقعات ومخاوف المستثمرين عن مستقبل السوق أو الشركة.

**الفقاعة {{Bubble}}**: تفاؤل **مبالغ فيه** يخلي الأسعار تطلع **أعلى بكتير من قيمتها الحقيقية**. بتزيد المضاربة، ولما التوقعات تنهار ← **انفجار الفقاعة {{bubble burst}}** = هبوط حاد.
← بص على **القيمة الأساسية للشركة والنمو طويل المدى** مش حركة السعر القصيرة بس.`,
        },
        {
          en: 'How the Stock Market Works',
          ar: 'كيف تعمل سوق الأسهم؟',
          enText: 'A listing means that shares are admitted to trading on a stock exchange, whereas an IPO means shares are offered to the general public for the first time.',
          body: `- **سوق الأسهم {{Stock Market}}**: السوق اللي الأسهم بتتصدر وتتداول فيه.
- **البورصة {{Stock Exchange}}**: مكان أو نظام لبيع وشراء الأسهم والأوراق المالية **بعدالة وسلاسة**. في مصر: **البورصة المصرية {{EGX}}**.
- **القيد {{Listing}}**: قبول أسهم الشركة للتداول في البورصة (بشروط: الحجم، الإفصاح، الوضع المالي).
- **الطرح العام الأولي {{IPO}}**: طرح الأسهم **للجمهور لأول مرة**. (غالباً بيحصل مع القيد، بس القيد = **قبول للتداول**، والـ IPO = **عرض للجمهور أول مرة**.)
- **مؤشر الأسعار {{Stock Price Index}}**: مؤشر بيوضح حركة السوق كله بناءً على أسعار شركات ممثلة.

**الرسم البياني للسعر {{Stock Price Chart}}:**
- **الشمعة {{Candlestick}}**: بتوضح سعر **الفتح، الأعلى، الأدنى، الإغلاق** في فترة.
  - **شمعة صاعدة {{Bullish}}**: الإغلاق **أعلى** من الفتح (السعر طلع) ← شراء أقوى.
  - **شمعة هابطة {{Bearish}}**: الإغلاق **أقل** من الفتح (السعر نزل) ← بيع أقوى.
- **المتوسط المتحرك {{Moving Average}}**: متوسط سعر الإغلاق لفترة (5 أيام، 25 يوم).
- **حجم التداول {{Trading Volume}}**: عدد الأسهم اللي اتداولت.
- ⚠️ الرسم بيوضح الحركة ونشاط التداول، بس **مينفعش تحكم على أداء الشركة أو سعرها المستقبلي من الرسم لوحده**.`,
        },
      ],
      terms: [
        { en: 'Stock', ar: 'السهم', def: 'وحدة ملكية في شركة' },
        { en: 'Shareholders', ar: 'المساهمون', def: 'مالكو الأسهم' },
        { en: 'Dividends', ar: 'التوزيعات', def: 'جزء من الأرباح للمساهمين' },
        { en: "Shareholders' Meetings", ar: 'الجمعية العمومية', def: 'تصويت المساهمين' },
        { en: 'Limited Liability', ar: 'المسؤولية المحدودة', def: 'لا مسؤولية عن الديون أكثر من الاستثمار' },
        { en: 'Income Gain', ar: 'عائد الدخل', def: 'دخل من الاحتفاظ بالأصل (التوزيعات)' },
        { en: 'Capital Gain', ar: 'الربح الرأسمالي', def: 'ربح من البيع بسعر أعلى' },
        { en: 'Stock Price', ar: 'سعر السهم', def: 'سعر التداول في السوق' },
        { en: 'Market Sentiment', ar: 'معنويات السوق', def: 'توقعات ومخاوف المستثمرين' },
        { en: 'Bubble', ar: 'الفقاعة', def: 'ارتفاع الأسعار فوق القيمة الحقيقية بتفاؤل مبالغ' },
        { en: 'Bubble burst', ar: 'انفجار الفقاعة', def: 'هبوط حاد عند انهيار التوقعات' },
        { en: 'Stock Market', ar: 'سوق الأسهم', def: 'سوق إصدار وتداول الأسهم' },
        { en: 'Stock Exchange', ar: 'البورصة', def: 'نظام لتداول الأوراق المالية بعدالة' },
        { en: 'EGX', ar: 'البورصة المصرية', def: 'Egyptian Exchange' },
        { en: 'Listing', ar: 'القيد', def: 'قبول الأسهم للتداول في البورصة' },
        { en: 'IPO', ar: 'الطرح العام الأولي', def: 'طرح الأسهم للجمهور لأول مرة' },
        { en: 'Stock Price Index', ar: 'مؤشر أسعار الأسهم', def: 'يوضح حركة السوق ككل' },
        { en: 'Candlestick', ar: 'الشمعة اليابانية', def: 'فتح وأعلى وأدنى وإغلاق' },
        { en: 'Bullish candle', ar: 'شمعة صاعدة', def: 'الإغلاق أعلى من الفتح' },
        { en: 'Bearish candle', ar: 'شمعة هابطة', def: 'الإغلاق أقل من الفتح' },
        { en: 'Moving Average', ar: 'المتوسط المتحرك', def: 'متوسط سعر الإغلاق لفترة' },
        { en: 'Trading Volume', ar: 'حجم التداول', def: 'عدد الأسهم المتداولة' },
      ],
      tricks: [
        '**Income gain = Hold (امسك واقبض توزيعات)**. **Capital gain = Sell (بيع بأعلى)**.',
        '**Bull 🐂 = صاعد** (الثور بينطح لفوق). **Bear 🐻 = هابط** (الدب بيضرب لتحت).',
        '**Listing = admitted to trading**. **IPO = offered to the public for the first time**.',
        'عوامل سعر السهم: **"عرض وطلب – أداء – بيئة خارجية – مؤشرات – معنويات"**.',
        'أي إشاعة على السوشيال "السهم هيضاعف" ← **مش موثوقة**: مصدر غير متحقق، ومفيش ضمان في الاستثمار.',
        'علامات النصب في عرض استثمار: **"مضمون"، "بدون مخاطرة"، "النهارده بس"، "معتمد من الجهات" من غير دليل**.',
      ],
      examples: [
        {
          title: 'Capital gain',
          problem: 'You buy 10 shares at 50 EGP and sell at 65 EGP. You also received 3 EGP dividend per share.',
          steps: ['Capital gain = (65 − 50) × 10 = 150', 'Income gain = 3 × 10 = 30', 'إجمالي العائد = 180'],
          answer: 'Capital gain 150 EGP + Income gain 30 EGP = 180 EGP',
        },
        {
          title: 'سؤال الكتاب (i): عرض استثمار مشبوه',
          problem: '"If you send money today, you are guaranteed to earn 30% in one month. There is no risk of loss. Today only. Approved by the relevant authorities."',
          steps: ['"guaranteed 30% in one month" ← مفيش عائد مضمون، و30% في شهر رقم غير واقعي', '"no risk of loss" ← مفيش استثمار بدون مخاطرة (عائد عالي = مخاطرة عالية)', '"today only" ← ضغط واستعجال علشان متتحققش', '(+ "approved" من غير دليل)'],
          answer: 'Before sending money: verify with the official regulator (FRA) whether the provider is licensed, and consult a trusted adult or professional; never share personal information.',
        },
      ],
      mistakes: ['الخلط بين IPO و Listing ❌', 'الحكم على الشركة من الرسم البياني لوحده ❌', 'قول إن المساهم مسؤول عن كل ديون الشركة ❌'],
      tryQs: [
        { q: 'Briefly explain the rights of shareholders, the investment risk they bear, and limited liability.', qAr: 'حقوق المساهم ومخاطره والمسؤولية المحدودة.', aEn: 'Rights: receiving dividends and voting at shareholders\' meetings in proportion to their shares. Risk: they may lose some or all of the money invested. Limited liability: even if the company goes bankrupt, they are not liable for its debts beyond the amount invested.', a: 'توزيعات وتصويت؛ خسارة الاستثمار؛ لا مسؤولية أكثر منه.' },
        { q: 'List the returns and risks associated with owning stocks.', qAr: 'عوائد ومخاطر الأسهم.', aEn: 'Returns: income gains (dividends) and capital gains (selling at a higher price). Risks: the stock price may fall below the purchase price, causing losses, because prices fluctuate with company performance and economic conditions.', a: 'توزيعات وأرباح رأسمالية؛ خطر هبوط السعر.' },
        { q: 'Why do stock prices fluctuate? Explain using several factors.', qAr: 'لماذا تتقلب أسعار الأسهم؟', aEn: 'Because of demand and supply in the market, company performance and future prospects, the external environment (exchange rates and economic conditions), economic indicators announced by the government and central bank, and market sentiment.', a: 'عرض وطلب، أداء، بيئة خارجية، مؤشرات، معنويات.' },
        { q: 'Explain what an economic bubble is and how it collapses.', qAr: 'ما الفقاعة وكيف تنفجر؟', aEn: 'A bubble is a situation in which overly optimistic market sentiment causes asset prices to keep rising far beyond their real value. When expectations collapse, prices fall sharply (a bubble burst).', a: 'أسعار فوق القيمة الحقيقية ثم هبوط حاد.' },
        { q: 'Explain what an IPO is.', qAr: 'ما IPO؟', aEn: 'An Initial Public Offering is when a company\'s shares are offered to the general public for the first time.', a: 'طرح للجمهور لأول مرة.' },
        { q: 'State the representative stock exchange in Egypt.', qAr: 'البورصة الممثلة في مصر.', aEn: 'The Egyptian Exchange (EGX).', a: 'EGX.' },
        { q: 'Explain what a stock price index is.', qAr: 'ما مؤشر أسعار الأسهم؟', aEn: 'An indicator calculated using a specific methodology to show the movement of the overall stock market based on the stock prices of several representative companies.', a: 'مؤشر لحركة السوق ككل.' },
        { q: 'On July 21, Company A announced higher sales and higher debt; an unverified post said "the stock will double soon." (i) How did price and volume change around July 21? (ii) One positive and one caution point? (iii) What else to check? (iv) Can the post be trusted?', qAr: 'حالة شركة A.', aEn: '(i) Around July 21 the stock price started to fall sharply (from about 148 EGP to about 131 EGP within a few days, with many bearish candles and the 5-day moving average falling below the 25-day moving average), and trading volume rose sharply (to about 1,600 shares), meaning many shares were traded. (ii) Positive: sales increased. Caution: debt also increased. (iii) Check official financial statements (profits, cash flow, debt level), company disclosures, and reliable news/economic conditions. (iv) No. It is unverified, from an unknown source, and no one can guarantee future stock prices; such claims may aim to manipulate prices.', a: '(i) حوالين 21 يوليو السعر نزل بقوة (من حوالي 148 لحوالي 131 جنيه في أيام قليلة، شموع هابطة كتير، والمتوسط 5 أيام نزل تحت متوسط 25 يوم)، وحجم التداول زاد جامد (حوالي 1,600 سهم). (ii) إيجابي: المبيعات زادت. حذر: الديون زادت. (iii) القوائم المالية الرسمية (الأرباح، التدفق النقدي، الديون) وإفصاحات الشركة وأخبار موثوقة. (iv) لأ؛ مصدر مش متحقق منه ومحدش يقدر يضمن سعر سهم.' },
        { q: '"Guaranteed 30% return in one month, no risk, today only, approved by authorities." (i) Three warning expressions and why (ii) Two actions before sending money.', qAr: 'عرض الاستثمار المشبوه.', aEn: '(i) "guaranteed 30% return" – no investment return is guaranteed and 30% per month is unrealistic; "no risk of loss" – every investment carries risk and high return means high risk; "today only" – pressure to stop you from checking. (ii) Verify with the official regulator (e.g., FRA) whether the company is licensed; consult a trusted adult or registered professional before sending money or personal information.', a: 'شوف المثال المحلول.' },
      ],
      quiz: [
        { q: 'Profit from selling shares at a higher price than purchase:', options: ['Income gain', 'Capital gain', 'Dividend', 'Interest'], correct: 1, why: 'Capital gain.' },
        { q: 'In stocks, income gain mainly refers to:', options: ['Capital gains', 'Dividends', 'Interest', 'Fees'], correct: 1, why: 'Dividends.' },
        { q: 'A bullish candle means:', options: ['Close lower than open', 'Close higher than open', 'No trading', 'A bubble'], correct: 1, why: 'Bullish = صاعدة.' },
        { q: 'Shares offered to the general public for the first time:', options: ['Listing', 'IPO', 'Index', 'Dividend'], correct: 1, why: 'IPO.' },
        { q: 'The representative stock exchange in Egypt:', options: ['CBE', 'FRA', 'EGX', 'NYSE'], correct: 2, why: 'EGX.' },
        { q: 'Prices rising far beyond real value due to over-optimism:', options: ['Bubble', 'Deflation', 'Dividend', 'Listing'], correct: 0, why: 'Bubble.' },
        { q: 'Even if the company goes bankrupt, shareholders are not liable beyond their investment. This is:', options: ['Unlimited liability', 'Limited liability', 'Credit risk', 'Compliance'], correct: 1, why: 'Limited liability.' },
        { q: 'A line showing the average closing price over a period:', options: ['Candlestick', 'Trading volume', 'Moving average', 'Index'], correct: 2, why: 'Moving average.' },
      ],
    },

    // ───────────────────────── Lesson 19
    {
      id: 19,
      en: 'Diversification and Company Valuation',
      ar: 'التنويع وتقييم الشركات',
      page: 58,
      overview:
        'مبدأ "متحطش البيض كله في سلة واحدة": أنواع التنويع الثلاثة، الاستثمار بالتقسيط وإعادة التوازن، مؤشرات تقييم الشركات PER و PBR و ROE (حسابات مهمة!)، التحليل الكمي والنوعي، استثمار القيمة والنمو، والصناديق و ETF والاستثمار في المؤشرات.',
      objectives: [
        'أشرح أنواع التنويع الثلاثة وحدوده',
        'أشرح الاستثمار بالتقسيط وإعادة التوازن',
        'أحسب PER و PBR و ROE وأفسرهم',
        'أفرق بين Value و Growth investing وبين Fund و ETF',
      ],
      sections: [
        {
          en: 'Principles of Diversification',
          ar: 'مبادئ التنويع',
          enText: '"Do not put all your eggs in one basket."',
          body: `**التنويع {{Diversification}}**: توزيع الفلوس على **أصول أو مناطق أو أوقات** مختلفة بدل ما تركزها في استثمار واحد. ("متحطش البيض كله في سلة واحدة")
- لو أصل نزل، التانيين ممكن يعوضوا.

**أنواعه الثلاثة:**
- **تنويع الأصول {{Asset Diversification}}**: أسهم + سندات + صناديق (أسعارها بتتحرك بشكل مختلف).
- **تنويع جغرافي {{Regional Diversification}}**: دول ومناطق مختلفة ← كمان بتنوع **العملات** وتقلل أثر سعر الصرف على جزء بس من استثماراتك.
- **تنويع زمني {{Time Diversification}}**: تستثمر **شوية شوية في أوقات مختلفة** بدل مرة واحدة ← متشتريش كله وقت ما السعر عالي ← **متوسط سعر شراء**.

⚠️ التنويع **مبيخليش الخطر صفر** لأن أصول كتير ممكن تنزل **مع بعض**. والتنويع الزمني **مش بيضمن** سعر أقل أو ربح.

**الاستثمار بالتقسيط {{Installment Investment}}**: تستثمر **مبلغ ثابت في أوقات ثابتة** (كل شهر).
- السعر عالي ← تشتري **وحدات أقل**. السعر واطي ← **وحدات أكتر** ← سهل **تعدّل متوسط سعر الشراء**.

**المحفظة {{Portfolio}}**: مجموعة الأصول اللي تملكها. مع الوقت النسب بتتغير بسبب الأسعار.
**إعادة التوازن {{Rebalancing}}**: بيع وشراء علشان ترجع المحفظة **للنسب الأصلية** ← تحافظ على التوازن بين المخاطرة والعائد.`,
        },
        {
          en: 'Evaluating Companies',
          ar: 'تقييم الشركات',
          enText: 'PER = Stock Price ÷ EPS; PBR = Stock Price ÷ Net Assets per Share; ROE = Net Profit ÷ Equity × 100',
          body: `**مؤشرات التقييم:**

**1) مكرر الربحية {{PER (Price Earnings Ratio)}}** = **سعر السهم ÷ ربحية السهم {{EPS}}**
- كل ما **أقل** ← السهم ممكن يكون **رخيص (مقيّم بأقل من قيمته)** بالنسبة للربح. بس PER **عالي** ممكن يعكس **توقعات نمو** مستقبلي.

**2) مضاعف القيمة الدفترية {{PBR (Price Book-value Ratio)}}** = **سعر السهم ÷ صافي الأصول للسهم**
- **صافي الأصول {{Net Assets}} = الأصول − الالتزامات**
- لو **PBR < 1** ← السوق مقيّم الشركة **بأقل** من صافي أصولها.

**3) العائد على حقوق الملكية {{ROE (Return on Equity)}}** = **صافي الربح ÷ حقوق الملكية × 100**
- كل ما **أعلى** ← الشركة **أكفأ** في استخدام حقوق ملكيتها لتحقيق ربح.

**التحليل الكمي والنوعي:**
- **كمي {{Quantitative Analysis}}**: بالأرقام (PER, PBR, ROE).
- **نوعي {{Qualitative Analysis}}**: نقاط قوة مش ظاهرة في الأرقام: **الإدارة، العلامة التجارية، الميزة التنافسية**.
- ⚠️ **متقيّمش بمؤشر واحد**: PER منخفض ممكن يعني **توقعات نمو ضعيفة أو مخاطر عالية**؛ ROE عالي ممكن يكون بسبب **ديون عالية أو أرباح لمرة واحدة**. ← اجمع مؤشرات كمية + عوامل نوعية.

**أسلوبين استثمار:**
- **استثمار القيمة {{Value Investing}}**: أسهم **مقيّمة بأقل من قيمتها الحقيقية** ← تستنى السوق يقيّمها صح ← عائد **مستقر نسبياً**.
- **استثمار النمو {{Growth Investing}}**: شركات متوقع ليها **نمو عالي** ← عائد كبير ممكن، بس خطر لو منمتش زي المتوقع.`,
        },
        {
          en: 'Investment Tools',
          ar: 'أدوات الاستثمار',
          enText: 'ETF: a type of investment fund that is listed on a stock exchange and can be traded like stocks.',
          body: `- **صندوق الاستثمار {{Investment Fund}}**: فلوس مستثمرين كتير يستثمرها **متخصصين** في أسهم وسندات وغيرها. سهل بمبلغ صغير وبيسهّل **تنويع واسع** صعب على الفرد.
- **صناديق المؤشرات المتداولة {{ETF (Exchange-Traded Fund)}}**: صندوق **مقيد في البورصة** وبيتداول **زي الأسهم** خلال ساعات التداول. أحياناً **مصاريف إدارته أقل**.
- **الاستثمار في المؤشرات {{Index Investing}}**: تستخدم صناديق أو ETFs **بتتبع مؤشر** (زي مؤشر الأسهم) وتستثمر في **السوق كله** بدل ما تختار شركات معينة ← **تنويع سهل**.
  - لكن: الرسوم و**فروق التتبع {{tracking differences}}** ممكن تخلي الأداء مختلف عن المؤشر.
  - راجع: الأصول، المخاطر، التكاليف، السيولة، طريقة التتبع، ومناسبته لوضعك و**الشريعة وقيمك**.`,
        },
      ],
      terms: [
        { en: 'Diversification', ar: 'التنويع', def: 'توزيع الاستثمار على أصول ومناطق وأوقات' },
        { en: 'Asset Diversification', ar: 'تنويع الأصول', def: 'أسهم وسندات وصناديق' },
        { en: 'Regional Diversification', ar: 'التنويع الجغرافي', def: 'دول ومناطق وعملات مختلفة' },
        { en: 'Time Diversification', ar: 'التنويع الزمني', def: 'الاستثمار على فترات' },
        { en: 'Installment Investment', ar: 'الاستثمار بالتقسيط', def: 'مبلغ ثابت في أوقات ثابتة' },
        { en: 'Portfolio', ar: 'المحفظة الاستثمارية', def: 'مجموعة الأصول التي تملكها' },
        { en: 'Rebalancing', ar: 'إعادة التوازن', def: 'إرجاع المحفظة لنسبها الأصلية' },
        { en: 'PER', ar: 'مكرر الربحية', def: 'سعر السهم ÷ ربحية السهم' },
        { en: 'EPS', ar: 'ربحية السهم', def: 'Earnings per Share' },
        { en: 'PBR', ar: 'مضاعف القيمة الدفترية', def: 'سعر السهم ÷ صافي الأصول للسهم' },
        { en: 'Net Assets', ar: 'صافي الأصول', def: 'الأصول − الالتزامات' },
        { en: 'ROE', ar: 'العائد على حقوق الملكية', def: 'صافي الربح ÷ حقوق الملكية × 100' },
        { en: 'Equity', ar: 'حقوق الملكية', def: 'أموال المساهمين في الشركة' },
        { en: 'Quantitative Analysis', ar: 'التحليل الكمي', def: 'تقييم بالأرقام والمؤشرات' },
        { en: 'Qualitative Analysis', ar: 'التحليل النوعي', def: 'تقييم الإدارة والعلامة والميزة التنافسية' },
        { en: 'Value Investing', ar: 'استثمار القيمة', def: 'أسهم مقيّمة بأقل من قيمتها' },
        { en: 'Growth Investing', ar: 'استثمار النمو', def: 'شركات متوقع نموها عالياً' },
        { en: 'ETF', ar: 'صندوق المؤشرات المتداول', def: 'صندوق مقيد يتداول كالأسهم' },
        { en: 'Index Investing', ar: 'الاستثمار في المؤشرات', def: 'تتبع مؤشر والاستثمار في السوق ككل' },
        { en: 'Tracking difference', ar: 'فرق التتبع', def: 'اختلاف أداء الصندوق عن المؤشر' },
      ],
      tricks: [
        '**PER = Price ÷ Earnings**، **PBR = Price ÷ Book (صافي الأصول)**، **ROE = Return(Net profit) ÷ Equity × 100**. الحرف الأول بعد P هو اللي بتقسم عليه!',
        'PER و PBR: **أقل = أرخص**. ROE: **أعلى = أكفأ**.',
        '**PBR < 1** ← السوق مقيّمها بأقل من صافي أصولها.',
        'التنويع التلاتة: **"إيه (أصول) – فين (مناطق) – إمتى (وقت)"**.',
        '**Value = رخيص وبستنى** 🐢 — **Growth = نمو سريع ومخاطرة** 🚀.',
        '**ETF = Fund + بيتداول زي السهم**.',
        'التنويع **لا يلغي** الخطر — جملة ثابتة في الامتحان.',
      ],
      examples: [
        { title: 'PER (سؤال c)', problem: 'Stock price 1,200 EGP, EPS 100 EGP.', steps: ['PER = 1,200 ÷ 100'], answer: 'PER = 12 (times)' },
        { title: 'PBR (سؤال d)', problem: 'Stock price 800 EGP, net assets per share 1,000 EGP.', steps: ['PBR = 800 ÷ 1,000 = 0.8', '0.8 < 1 ← السوق مقيّمها بأقل من صافي أصولها'], answer: 'PBR = 0.8' },
        { title: 'ROE (سؤال e)', problem: 'Net profit 5 million EGP, equity 50 million EGP.', steps: ['ROE = 5 ÷ 50 × 100'], answer: 'ROE = 10%' },
        { title: 'الاستثمار بالتقسيط', problem: 'Invest 1,000 EGP monthly. Prices: 100, 50, 125 EGP.', steps: ['شهر 1: 10 وحدات', 'شهر 2: 20 وحدة', 'شهر 3: 8 وحدات', 'المجموع 38 وحدة بـ 3,000 ← متوسط السعر = 3,000 ÷ 38 ≈ 78.9 (أقل من متوسط الأسعار 91.7)'], answer: 'Average purchase price ≈ 78.9 EGP' },
      ],
      mistakes: [
        'نسيان × 100 في ROE ❌.',
        'قسمة EPS على السعر بالمقلوب ❌.',
        'الاعتقاد إن PER منخفض دايماً كويس ❌ (ممكن يعني مخاطر أو نمو ضعيف).',
      ],
      tryQs: [
        { q: 'Why is diversification recommended, and why can it not eliminate the risk of loss?', qAr: 'ليه التنويع؟ وليه ميلغيش الخطر؟', aEn: 'If one investment falls in value, losses may be covered by other assets, so concentrated large losses are avoided. However, multiple assets may decline at the same time, so diversification cannot reduce the risk of loss to zero.', a: 'الخسارة تتعوض، لكن ممكن كله ينزل مع بعض.' },
        { q: 'State the three ways to diversify investments and explain each.', qAr: 'أنواع التنويع الثلاثة.', aEn: 'Asset diversification: investing in different types of assets (stocks, bonds, funds) whose prices move differently. Regional diversification: investing across multiple countries and regions (also diversifying currencies). Time diversification: investing little by little at different times to average out the purchase price.', a: 'أصول – مناطق – وقت.' },
        { q: 'Stock price 1,200 EGP, EPS 100 EGP. Calculate PER.', qAr: 'احسب PER.', aEn: 'PER = 1,200 ÷ 100 = 12', a: '12' },
        { q: 'Stock price 800 EGP, net assets per share 1,000 EGP. Calculate PBR.', qAr: 'احسب PBR.', aEn: 'PBR = 800 ÷ 1,000 = 0.8', a: '0.8' },
        { q: 'Net profit 5 million EGP, equity 50 million EGP. Calculate ROE.', qAr: 'احسب ROE.', aEn: 'ROE = 5 ÷ 50 × 100 = 10%', a: '10%' },
        { q: 'Why should PER, PBR, and ROE not be used alone to evaluate a company?', qAr: 'ليه منستخدمش مؤشر واحد؟', aEn: 'Because each has limitations: a low PER may reflect low growth expectations or high risk, and a high ROE may be caused by high debt or one-time gains. Multiple quantitative indicators should be combined with qualitative factors.', a: 'كل مؤشر ليه قصور؛ لازم كمي + نوعي.' },
        { q: 'Explain the difference between value investing and growth investing.', qAr: 'الفرق بين القيمة والنمو.', aEn: 'Value investing buys stocks considered undervalued compared with the company\'s true value and waits for the market to evaluate them properly (relatively stable returns). Growth investing buys companies expected to have high future growth (large possible returns but risk if growth fails).', a: 'رخيص ومستني / نمو عالي ومخاطرة.' },
        { q: 'Explain what an investment fund is.', qAr: 'ما صندوق الاستثمار؟', aEn: 'A financial product in which money collected from many investors is pooled and invested by specialists in stocks, bonds, and other assets; it allows broad diversification with a small amount.', a: 'أموال مجمعة يديرها متخصصون.' },
        { q: 'Explain what index investing is, with one advantage and one point to consider.', qAr: 'الاستثمار في المؤشرات.', aEn: 'Index investing uses funds or ETFs designed to track indicators such as stock price indexes, investing broadly across the overall market. Advantage: easy diversification. Point to consider: fees and tracking differences may make performance differ from the index (also check risks, liquidity, and Sharia compliance).', a: 'تتبع مؤشر؛ تنويع سهل؛ انتبه للرسوم وفرق التتبع.' },
      ],
      quiz: [
        { q: 'PER =', options: ['EPS ÷ Price', 'Price ÷ EPS', 'Net profit ÷ Equity', 'Price ÷ Net assets'], correct: 1, why: 'Price ÷ Earnings.' },
        { q: 'Stock price 600, EPS 40. PER =', options: ['15', '24', '1.5', '640'], correct: 0, why: '600 ÷ 40.' },
        { q: 'Stock price 450, net assets per share 500. PBR =', options: ['1.11', '0.9', '50', '0.5'], correct: 1, why: '450 ÷ 500.' },
        { q: 'Net profit 3 million, equity 20 million. ROE =', options: ['6.7%', '15%', '20%', '60%'], correct: 1, why: '3÷20×100.' },
        { q: 'Net Assets =', options: ['Assets + Liabilities', 'Assets − Liabilities', 'Profit − Taxes', 'Price × Shares'], correct: 1, why: 'الأصول − الالتزامات.' },
        { q: 'Investing little by little at different times:', options: ['Asset diversification', 'Regional diversification', 'Time diversification', 'Speculation'], correct: 2, why: 'Time.' },
        { q: 'Bringing a portfolio back to its original allocation:', options: ['Rebalancing', 'Listing', 'IPO', 'Leverage'], correct: 0, why: 'Rebalancing.' },
        { q: 'A fund listed on an exchange and traded like stocks:', options: ['Mutual bond', 'ETF', 'Sukuk', 'Deposit'], correct: 1, why: 'ETF.' },
        { q: 'Evaluating management, brand, and competitive advantage is:', options: ['Quantitative analysis', 'Qualitative analysis', 'PER', 'ROE'], correct: 1, why: 'نوعي.' },
      ],
    },

    // ───────────────────────── Lesson 20
    {
      id: 20,
      en: 'Expand: Invest in the Company You Created in 16',
      ar: 'نشاط: استثمر في الشركة اللي عملتها في درس 16',
      page: 61,
      activity: true,
      overview:
        'لعبة استثمار في الفصل: كل مجموعة تقدم شركتها (من درس 16)، وكل مجموعة معاها 100 نقطة تستثمرها في شركات غيرها. بتتعلم تشوف الشركة بعين المستثمر: احتياج، قيمة، نموذج إيراد، نمو، مخاطر، وتوافق شرعي.',
      objectives: [
        'أشوف الشركة من منظور المستثمر لا رائد الأعمال',
        'أطبق قواعد اللعبة وأحسب درجات الشركة والمستثمر',
        'أفكر في التركيز مقابل التنويع ومعنويات السوق',
      ],
      sections: [
        {
          en: 'From Entrepreneur to Investor',
          ar: 'من رائد أعمال لمستثمر',
          enText: 'Investors consider whether the company can generate profit in the future, whether it can grow, and what kinds of risks it has.',
          body: `في 4-16 لقيت **احتياجات {{needs}}** ووضحت **عرض القيمة {{value proposition}}** واخترت **نماذج عمل {{business models}}**.
في 5-20 هتبص كـ **مستثمر**: مش بس "الفكرة حلوة؟" لكن: هتكسب في المستقبل؟ هتكبر؟ ومخاطرها إيه؟

- المستثمر بيشارك في نتايج نمو الشركة وأرباحها. لو كسبت ممكن ياخد **توزيعات {{dividends}}**، بس السعر ممكن ينزل.
- **مخاطرة عالية، عائد عالي {{high risk, high return}}**.

**اختيار الشركة الممثلة للمجموعة — راجع:**
- الفصل كله هيوافق على الاحتياج والقيمة؟
- طريقة الكسب واضحة؟ فيه أرقام مستخدمين أو أسعار غير واقعية؟
- فيه إمكانية نمو؟ المخاطر اتدرست؟ فيه مخاطر مخفية؟
- **من منظور الشريعة**: طبيعة النشاط، نوع العقد اللي بيولد العائد، الملكية والأصول والسعر والربح والمخاطر واضحة؟ فيه حاجة محتاجة رأي جهة أو متخصص؟ (**الطالب ينظم القضايا بس، ومبيحكمش بنفسه على التوافق الشرعي**.)`,
        },
        {
          en: 'Game Rules & Scoring',
          ar: 'قواعد اللعبة وحساب الدرجات',
          enText: 'Each group must invest at least 50 of its 100 points.',
          body: `**القواعد:**
- كل مجموعة تبدأ بـ **100 نقطة**.
- كل مجموعة تعرض شركتها (الاحتياج، القيمة، توازن الإيرادات والتكاليف) + وقت أسئلة (افتراضات غير معقولة؟ مخاطر مش محسوبة؟).
- **مينفعش تستثمر في شركة مجموعتك**.
- ممكن **تركز** في شركة واحدة أو **تنوع**.
- لازم تستثمر **50 نقطة على الأقل**؛ الباقي ممكن يفضل **كاش** ويتضاف زي ما هو للنتيجة.

**درجة الشركة {{Company Score}}:**
- = مجموع النقاط اللي استثمرت في شركتك.
- الشركة **الأولى** في النقاط: **+20**. **التانية**: **+10**.

**درجة المستثمر {{Investor Score}}:**
- استثمرت في **الأولى** ← تاخد **ضعف** اللي استثمرته (×2).
- في **التانية** ← **×1.5**.
- في غيرهم ← النقاط **مش بترجع**.

**النتيجة النهائية** = درجة الشركة + درجة المستثمر + النقاط الكاش.

⚠️ النقاط بتعكس قرارات الفصل بس (تمثيل مبسط لـ **معنويات السوق {{Market Sentiment}}**)، مش القيمة الحقيقية للشركة. في الواقع **متقيّمش الشركات بالشهرة أو مهارة العرض**.

**تأمل بعد اللعبة:** إيه الدليل اللي أثر في قرارك؟ ركزت ولا نوعت؟ حسبت المخاطر؟ توقعت قرارات الآخرين؟ لو هتستثمر تاني هتوازن إزاي بين **الأمان {{safety}}** و**الربحية {{profitability}}** والسيولة و**النمو {{growth potential}}**؟`,
        },
      ],
      terms: [
        { en: 'Investor perspective', ar: 'منظور المستثمر', def: 'تقييم الربح والنمو والمخاطر' },
        { en: 'Company Score', ar: 'درجة الشركة', def: 'النقاط المستثمرة في شركتك + المكافأة' },
        { en: 'Investor Score', ar: 'درجة المستثمر', def: 'عائد استثماراتك حسب ترتيب الشركات' },
        { en: 'Concentrated investment', ar: 'الاستثمار المركز', def: 'وضع كل النقاط في شركة واحدة' },
        { en: 'Diversified investment', ar: 'الاستثمار المتنوع', def: 'التوزيع على عدة شركات' },
        { en: 'Growth potential', ar: 'إمكانية النمو', def: 'قدرة الشركة على التوسع' },
      ],
      tricks: [
        'المضاعفات: **الأولى ×2 (+20 للشركة)**، **التانية ×1.5 (+10 للشركة)**، الباقي **صفر**.',
        'لازم تستثمر **≥ 50**، والباقي كاش **محفوظ**.',
        'التنويع في اللعبة بيقلل خطر إنك تخسر كل حاجة، بس بيقلل الربح الأقصى (trade-off).',
      ],
      examples: [
        {
          title: 'حساب درجة مجموعة',
          problem: 'Group X invested 40 in the top company, 30 in the second, 10 in another, kept 20 cash. Its own company received 60 points and ranked 3rd.',
          steps: ['درجة الشركة = 60 (مفيش مكافأة لأنها الثالثة)', 'المستثمر: 40×2 = 80، 30×1.5 = 45، 10 ← 0 ⇒ 125', 'الكاش = 20', 'المجموع = 60 + 125 + 20 = 205'],
          answer: 'Final score = 205',
        },
      ],
      mistakes: ['الاستثمار في شركة مجموعتك ❌', 'استثمار أقل من 50 ❌', 'الحكم على الشركة بشهرتها فقط ❌'],
      tryQs: [
        { q: 'How is the investor score calculated in the game?', qAr: 'إزاي بتتحسب درجة المستثمر؟', aEn: 'Points invested in the company with the most investment points are doubled (×2); points in the second-most company are multiplied by 1.5; points invested in other companies are not returned.', a: '×2 للأولى، ×1.5 للتانية، صفر للباقي.' },
        { q: 'What should investors check before investing, according to this lesson?', qAr: 'المستثمر يراجع إيه؟', aEn: 'Whether the needs and value are convincing, whether the revenue method is concrete, whether user numbers and prices are realistic, growth potential, risks (including hidden risks), and issues to be checked from a Sharia perspective.', a: 'الاحتياج، القيمة، الإيراد، الواقعية، النمو، المخاطر، الشريعة.' },
        { q: 'Why does the game score not represent a company\'s real value?', qAr: 'ليه نتيجة اللعبة مش القيمة الحقيقية؟', aEn: 'Because the points only reflect investment decisions within the class (a simplified representation of market sentiment), influenced by popularity and presentation skills, not actual financial results or future performance.', a: 'بتعكس معنويات الفصل بس.' },
      ],
      quiz: [
        { q: 'Points invested in the top company are multiplied by:', options: ['1', '1.5', '2', '3'], correct: 2, why: '×2.' },
        { q: 'The minimum each group must invest:', options: ['20', '50', '80', '100'], correct: 1, why: '50 نقطة.' },
        { q: 'Can a group invest in its own company?', options: ['Yes', 'No', 'Only 10 points', 'Only if it is first'], correct: 1, why: 'ممنوع.' },
        { q: 'In this game, class investment points represent:', options: ['Actual company value', 'Market sentiment (simplified)', 'Net profit', 'Dividends'], correct: 1, why: 'معنويات السوق.' },
      ],
    },
  ],
}
