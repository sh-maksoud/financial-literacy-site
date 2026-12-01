// Full model solutions for the four "Expand" activity lessons (8, 12, 16, 20).
// Each part: title / titleAr / en (rich text) / ar (rich text)
// Numbers and companies are hypothetical examples prepared to show the expected level of a complete answer.
export const activities = {
  8: {
    intro:
      'A complete sample project for "Research a Company Around You". The company is a hypothetical local bakery so that you can see the full shape of a good answer; when you do the activity, use a real company and real sources.',
    introAr:
      'مشروع نموذجي كامل لنشاط "ابحث عن شركة حولك". الشركة هنا مخبز محلي افتراضي علشان تشوف شكل الإجابة الكاملة؛ وانت بتعمل النشاط استخدم شركة حقيقية ومصادر حقيقية.',
    parts: [
      {
        title: '1(a) Groups and roles',
        titleAr: '1(أ) المجموعات وتوزيع الأدوار',
        en: `| Member | Role |
|---|---|
| Student 1 | Leader – keeps time, checks the rubric |
| Student 2 | Researcher – official company information |
| Student 3 | Researcher – other reliable source (newspaper / government site) |
| Student 4 | Analyst – separates facts from opinions |
| Student 5 | Presenter and slide designer |`,
        ar: `| العضو | الدور |
|---|---|
| طالب 1 | القائد – يضبط الوقت ويراجع معايير التقييم |
| طالب 2 | باحث – المعلومات الرسمية للشركة |
| طالب 3 | باحث – مصدر موثوق آخر (جريدة / موقع حكومي) |
| طالب 4 | محلل – يفصل الحقائق عن الآراء |
| طالب 5 | المقدِّم ومصمم الشرائح |`,
      },
      {
        title: '2(a) Choosing the company',
        titleAr: '2(أ) اختيار الشركة',
        en: `**Company name:** "Golden Loaf Bakery" (hypothetical local bakery, sole proprietorship with 12 employees).

**Reason for choosing it:** Everyone in our group buys from it, it is close to the school, and it is a business we can observe directly, so we can check information ourselves.`,
        ar: `**اسم الشركة:** "مخبز الرغيف الذهبي" (مخبز محلي افتراضي، منشأة فردية بها 12 موظفاً).

**سبب الاختيار:** كل أفراد المجموعة يشترون منه، وهو قريب من المدرسة، ونقدر نلاحظ نشاطه مباشرة فنتحقق من المعلومات بأنفسنا.`,
      },
      {
        title: '2(b) Collecting information (sources)',
        titleAr: '2(ب) جمع المعلومات (المصادر)',
        en: `- **Source 1 – official information:** the bakery's social-media page and price list. *Learned:* it sells baladi bread, cakes and pastries; opens 6 a.m.–11 p.m.; offers home delivery.
- **Source 2 – reliable non-company source:** a newspaper report on rising wheat and flour prices. *Learned:* flour prices rose this year, which raises the bakery's material costs.
- **Interview (with permission, no personal data):** the manager said the busiest times are mornings and before holidays, and that they started accepting mobile-wallet payments.`,
        ar: `- **المصدر 1 – معلومات رسمية:** صفحة المخبز على وسائل التواصل وقائمة الأسعار. *تعلمنا:* يبيع العيش البلدي والكيك والمعجنات، ويعمل من 6 صباحاً إلى 11 مساءً، ويقدم توصيل للمنازل.
- **المصدر 2 – مصدر موثوق غير تابع للشركة:** تقرير صحفي عن ارتفاع أسعار القمح والدقيق. *تعلمنا:* أسعار الدقيق ارتفعت هذا العام، وده بيزود تكلفة الخامات على المخبز.
- **مقابلة (بإذن ومن غير بيانات شخصية):** المدير قال إن أكثر الأوقات زحاماً الصبح وقبل الأعياد، وإنهم بدأوا يقبلوا الدفع بالمحفظة الإلكترونية.`,
      },
      {
        title: '2(c) Analysis – the three perspectives',
        titleAr: '2(ج) التحليل – وجهات النظر الثلاث',
        en: `| Perspective | Facts (objective) | Our opinion (evaluation) |
|---|---|---|
| (i) What does it do? | Bread, cakes, pastries; customers are local families and students | Its target customers are clear and nearby |
| (ii) How does it make profit? | Revenue from daily sales; costs: flour, sugar, gas, rent, wages | Profit depends heavily on flour prices |
| (iii) Relation to society | Employs 12 local people; gives unsold bread to a charity | Good social role (CSR), which builds trust |

**Strengths:** good value for money, fresh products, convenient location, accepts digital payment.
**Challenges:** rising raw-material prices (inflation), new competitors (chain bakeries), limited online marketing.
**Why customers choose it:** price, freshness and closeness.
**What remains unclear:** its exact profit (not published), and whether delivery is profitable.`,
        ar: `| المنظور | الحقائق (موضوعية) | رأينا (تقييم) |
|---|---|---|
| (1) ماذا تفعل؟ | عيش وكيك ومعجنات؛ العملاء أسر وطلاب من المنطقة | عملاؤها المستهدفون واضحون وقريبون |
| (2) كيف تربح؟ | الإيراد من المبيعات اليومية؛ التكاليف: دقيق وسكر وغاز وإيجار وأجور | الربح يعتمد بشدة على أسعار الدقيق |
| (3) علاقتها بالمجتمع | توظف 12 من أهل المنطقة؛ تتبرع بالعيش غير المباع لجمعية خيرية | دور اجتماعي جيد (مسؤولية اجتماعية) يبني الثقة |

**نقاط القوة:** سعر مناسب مقابل القيمة، منتجات طازجة، موقع قريب، تقبل الدفع الرقمي.
**التحديات:** ارتفاع أسعار الخامات (التضخم)، منافسون جدد (سلاسل المخابز)، تسويق ضعيف على الإنترنت.
**ليه العملاء بيختاروه:** السعر والطزاجة والقرب.
**اللي لسه مش واضح:** الربح بالظبط (مش منشور)، وهل التوصيل مربح ولا لأ.`,
      },
      {
        title: '2(c) Careful use of information + group conclusion',
        titleAr: '2(ج) الحذر في استخدام المعلومات + استنتاج المجموعة',
        en: `**Things we were careful about:** official company information focuses on positive points, so we checked it against a newspaper report; the interview gave one person's opinion; some online information may be outdated, so we checked dates.

**Group conclusion (opinion based on evidence):** "Golden Loaf" is a strong local business because it offers good value and has loyal nearby customers. However, its profits are vulnerable to flour-price increases, so we suggest it develops online ordering and higher-margin products such as cakes.`,
        ar: `**الحاجات اللي خدنا بالنا منها:** معلومات الشركة الرسمية بتركز على الإيجابيات، فقارناها بتقرير صحفي؛ المقابلة رأي شخص واحد؛ بعض المعلومات على الإنترنت ممكن تكون قديمة فراجعنا التواريخ.

**استنتاج المجموعة (رأي قائم على أدلة):** "الرغيف الذهبي" نشاط محلي قوي لأنه بيقدم قيمة جيدة وعنده عملاء دائمين قريبين. لكن أرباحه معرضة لارتفاع سعر الدقيق، فنقترح يطور الطلب أونلاين ومنتجات هامش ربحها أعلى زي الكيك.`,
      },
      {
        title: '2(d) & 3(a) Presentation outline (6 slides)',
        titleAr: '2(د) و3(أ) خطة العرض (6 شرائح)',
        en: `1. Company overview (facts)
2. Products and target customers
3. How it makes a profit (revenue vs. costs)
4. Relation to society (jobs, charity)
5. Strengths and future challenges (our opinions)
6. Group conclusion + what remains unclear + sources`,
        ar: `1. نظرة عامة على الشركة (حقائق)
2. المنتجات والعملاء المستهدفون
3. كيف تربح (الإيرادات مقابل التكاليف)
4. علاقتها بالمجتمع (وظائف، تبرعات)
5. نقاط القوة وتحديات المستقبل (آراؤنا)
6. استنتاج المجموعة + ما لم يتضح + المصادر`,
      },
      {
        title: '3(b) Peer-evaluation sheet (example)',
        titleAr: '3(ب) ورقة تقييم الأقران (مثال)',
        en: `- **Good points:** clear separation between facts and opinions; two different sources were used.
- **Could be improved:** add numbers (for example, the price change of bread over a year); speak more slowly.
- **Questions:** How many customers come per day? Does delivery increase costs a lot?`,
        ar: `- **نقاط جيدة:** فصل واضح بين الحقائق والآراء؛ استخدموا مصدرين مختلفين.
- **ممكن تتحسن:** إضافة أرقام (مثلاً تغير سعر العيش خلال سنة)؛ التحدث ببطء أكثر.
- **أسئلة:** كام عميل بييجي في اليوم؟ هل التوصيل بيزود التكاليف كتير؟`,
      },
      {
        title: '3(c) Reviewing the conclusion',
        titleAr: '3(ج) مراجعة الاستنتاج',
        en: `**Questions received:** "Is the bakery really strong if a big chain opens nearby?"

**The group will: Change the conclusion** → "The bakery is strong today, but to stay competitive it must build customer loyalty (for example, a loyalty card) and improve online ordering."`,
        ar: `**الأسئلة اللي وصلتنا:** "هل المخبز فعلاً قوي لو سلسلة كبيرة فتحت جنبه؟"

**المجموعة قررت: تعديل الاستنتاج** ← "المخبز قوي حالياً، لكن علشان يفضل منافس لازم يبني ولاء العملاء (مثلاً كارت ولاء) ويحسن الطلب أونلاين."`,
      },
    ],
  },

  12: {
    intro:
      'A fully solved version of the spreadsheet activity (Try a–d), with every formula and the final numbers. Amounts are hypothetical, following the Privacy Note.',
    introAr: 'حل كامل لنشاط الجدول الإلكتروني (Try من a إلى d) بكل المعادلات والأرقام النهائية. المبالغ افتراضية التزاماً بملاحظة الخصوصية.',
    parts: [
      {
        title: '(a) Income for this month',
        titleAr: '(أ) دخل هذا الشهر',
        en: `| Row | A: Item | B: Amount (EGP) |
|---|---|---|
| 3 | Monthly allowance | 700 |
| 4 | Helping at home | 300 |
| 5 | Eid gift money | 250 |
| 6 | **Total** | **=SUM(B3:B5) → 1,250** |`,
        ar: `| الصف | A: البند | B: المبلغ (جنيه) |
|---|---|---|
| 3 | المصروف الشهري | 700 |
| 4 | المساعدة في البيت | 300 |
| 5 | عيدية | 250 |
| 6 | **الإجمالي** | **=SUM(B3:B5) ← 1,250** |`,
      },
      {
        title: '(b) Expenditure and balance',
        titleAr: '(ب) المصروفات والرصيد',
        en: `| Row | C: Item | D: Type | E: Amount (EGP) |
|---|---|---|---|
| 3 | Transportation | Needs | 350 |
| 4 | School supplies | Needs | 250 |
| 5 | Snacks | Wants | 400 |
| 6 | Mobile games | Wants | 200 |
| 7 | Gift for a friend | Wants | 150 |
| 8 | **Total** | – | **=SUM(E3:E7) → 1,350** |

**Balance** = Income − Expenditure → **=B6−E8 → 1,250 − 1,350 = −100 EGP (Deficit)**

**Adjustments (needs are kept, flexible spending is reduced):**
- Reduce snacks from 400 to 300 (−100) → new total 1,250 → **balance 0**.
- To save as well, postpone the mobile games (−200) → **balance +200 (Surplus)** to put into savings.
- Check the formulas for mistakes and check that the estimates are realistic.`,
        ar: `| الصف | C: البند | D: النوع | E: المبلغ (جنيه) |
|---|---|---|---|
| 3 | المواصلات | احتياجات | 350 |
| 4 | أدوات مدرسية | احتياجات | 250 |
| 5 | تسالي ووجبات خفيفة | رغبات | 400 |
| 6 | ألعاب موبايل | رغبات | 200 |
| 7 | هدية لصديق | رغبات | 150 |
| 8 | **الإجمالي** | – | **=SUM(E3:E7) ← 1,350** |

**الرصيد** = الدخل − المصروفات ← **=B6−E8 ← 1,250 − 1,350 = −100 جنيه (عجز)**

**التعديلات (نحافظ على الاحتياجات ونقلل المصروفات المرنة):**
- نقلل التسالي من 400 إلى 300 (−100) ← الإجمالي الجديد 1,250 ← **الرصيد صفر**.
- علشان نوفر كمان، نأجل ألعاب الموبايل (−200) ← **الرصيد +200 (فائض)** يتحط في الادخار.
- نراجع المعادلات من الأخطاء ونتأكد إن التقديرات واقعية.`,
      },
      {
        title: '(c) End-of-month review: budget vs. actual',
        titleAr: '(ج) مراجعة آخر الشهر: الميزانية مقابل الفعلي',
        en: `| Item | Budget (EGP) | Actual (EGP) | Difference |
|---|---|---|---|
| Transportation | 350 | 380 | +30 |
| School supplies | 250 | 230 | −20 |
| Snacks | 300 | 360 | +60 |
| Mobile games | 0 | 0 | 0 |
| Gift for a friend | 150 | 150 | 0 |
| **Total expenditure** | **1,050** | **1,120** | **+70** |

Actual balance = 1,250 − 1,120 = **+130 EGP** (less than the planned +200).

**Reflection:** Snacks and transportation cost more than expected. Snacks are a **want** that could be reduced. **Trade-off:** spending 60 EGP more on snacks meant giving up 60 EGP of savings. **Next month:** budget transportation at 380 (realistic) and limit snacks to 250 to save 200.`,
        ar: `| البند | الميزانية (جنيه) | الفعلي (جنيه) | الفرق |
|---|---|---|---|
| المواصلات | 350 | 380 | +30 |
| أدوات مدرسية | 250 | 230 | −20 |
| تسالي | 300 | 360 | +60 |
| ألعاب موبايل | 0 | 0 | 0 |
| هدية لصديق | 150 | 150 | 0 |
| **إجمالي المصروفات** | **1,050** | **1,120** | **+70** |

الرصيد الفعلي = 1,250 − 1,120 = **+130 جنيه** (أقل من الـ +200 المخططة).

**التأمل:** التسالي والمواصلات تكلفتهم أكتر من المتوقع. التسالي **رغبة** ممكن تقل. **المفاضلة:** صرف 60 جنيه زيادة على التسالي معناه التنازل عن 60 جنيه ادخار. **الشهر الجاي:** نخلي ميزانية المواصلات 380 (واقعية) ونحدد التسالي بـ 250 علشان ندخر 200.`,
      },
      {
        title: '(d) Challenge: the graph',
        titleAr: '(د) التحدي: الرسم البياني',
        en: `Select the columns **Item, Budget, Actual** → Insert → **Clustered column chart**. Each item shows two bars side by side (budget and actual), so you can see immediately that **Snacks** and **Transportation** went over budget.

**Useful functions:** =SUM(...) for totals · =AVERAGE(...) for averages · =B6−E8 for the balance · =C3−B3 for the difference.`,
        ar: `حدد أعمدة **البند والميزانية والفعلي** ← إدراج ← **مخطط أعمدة متجمعة**. كل بند هيظهر له عمودين جنب بعض (الميزانية والفعلي)، فتشوف فوراً إن **التسالي** و**المواصلات** زادوا عن الميزانية.

**دوال مفيدة:** =SUM(...) للإجمالي · =AVERAGE(...) للمتوسط · =B6−E8 للرصيد · =C3−B3 للفرق.`,
      },
    ],
  },

  16: {
    intro:
      'A complete sample business plan for an app (Try a–b): need, value proposition, survey with AVERAGE, business model, and the Estimated Costs and Revenue table for 10,000 users.',
    introAr: 'خطة عمل نموذجية كاملة لتطبيق (Try a و b): الاحتياج، عرض القيمة، الاستبيان بالمتوسط، نموذج العمل، وجدول التكاليف والإيرادات المتوقعة لـ 10,000 مستخدم.',
    parts: [
      {
        title: '(a)(i) Finding a need',
        titleAr: '(أ)(1) إيجاد احتياج',
        en: `**Problems in school life:** students forget homework deadlines; it is hard to find a study partner; second-hand textbooks are hard to find; long queues at the canteen.

**Chosen problem:** students cannot easily find affordable, reliable **private-lesson revision groups** near them.

**App idea – "StudyCircle":** an app that matches students who want to revise the same subject and connects them with approved teachers for small, cheaper group sessions.`,
        ar: `**مشاكل في الحياة المدرسية:** الطلاب بينسوا مواعيد تسليم الواجبات؛ صعب تلاقي زميل تذاكر معاه؛ الكتب المستعملة صعب تتلاقي؛ طوابير طويلة في الكانتين.

**المشكلة المختارة:** الطلاب مش بيلاقوا بسهولة مجموعات مراجعة بسعر مناسب وموثوقة قريبة منهم.

**فكرة التطبيق – "StudyCircle":** تطبيق بيجمع الطلاب اللي عايزين يراجعوا نفس المادة ويوصلهم بمدرسين معتمدين لمجموعات صغيرة أرخص.`,
      },
      {
        title: '(a)(ii) Value proposition',
        titleAr: '(أ)(2) عرض القيمة',
        en: `- **Problem solved:** high cost and difficulty of finding revision groups.
- **Why people should buy it:** sessions are about 40% cheaper than individual lessons because the cost is shared; teachers are rated by students; schedules are flexible; parents can see attendance.`,
        ar: `- **المشكلة اللي بيحلها:** غلاء مجموعات المراجعة وصعوبة إيجادها.
- **ليه الناس تشتريه:** الحصص أرخص بحوالي 40% من الدروس الفردية لأن التكلفة بتتقسم؛ المدرسين متقيمين من الطلاب؛ مواعيد مرنة؛ أولياء الأمور يقدروا يشوفوا الحضور.`,
      },
      {
        title: '(a)(iii) Market research (5 students)',
        titleAr: '(أ)(3) بحث السوق (5 طلاب)',
        en: `| Respondent | B: Level of need (1–4) | C: Amount willing to pay per year (EGP) |
|---|---|---|
| a | 4 | 150 |
| b | 3 | 120 |
| c | 4 | 180 |
| d | 2 | 60 |
| e | 3 | 90 |
| **Average** | **=AVERAGE(B2:B6) → 3.2** | **=AVERAGE(C2:C6) → 120** |

**Conclusion:** the average need is 3.2 (between "would like it" and "definitely want it"), and students would pay about **120 EGP per year** → we set the price at **120 EGP/year**. (Only 5 people – a real study needs a larger sample.)`,
        ar: `| المشارك | B: مستوى الاحتياج (1–4) | C: المبلغ المستعد يدفعه في السنة (جنيه) |
|---|---|---|
| a | 4 | 150 |
| b | 3 | 120 |
| c | 4 | 180 |
| d | 2 | 60 |
| e | 3 | 90 |
| **المتوسط** | **=AVERAGE(B2:B6) ← 3.2** | **=AVERAGE(C2:C6) ← 120** |

**الاستنتاج:** متوسط الاحتياج 3.2 (بين "أحب يكون موجود" و"أكيد عايزه")، والطلاب مستعدين يدفعوا حوالي **120 جنيه في السنة** ← نحدد السعر **120 جنيه/سنة**. (5 أشخاص بس – الدراسة الحقيقية محتاجة عينة أكبر.)`,
      },
      {
        title: '(b)(i) Business model (revenue streams)',
        titleAr: '(ب)(1) نموذج العمل (مصادر الإيراد)',
        en: `- **Main: Subscription model** – 120 EGP per year per student.
- **Extra: Commission model** – 10% commission on each paid group session booked through the app.
- We will **not** use advertising at first, because ads could annoy students and raise privacy concerns.`,
        ar: `- **الأساسي: نموذج الاشتراك** – 120 جنيه في السنة لكل طالب.
- **إضافي: نموذج العمولة** – عمولة 10% على كل حصة مدفوعة تتحجز من التطبيق.
- **مش** هنستخدم الإعلانات في الأول لأنها ممكن تضايق الطلاب وتثير مخاوف الخصوصية.`,
      },
      {
        title: '(b)(ii) Estimated Costs and Revenue (1 year, 10,000 users)',
        titleAr: '(ب)(2) التكاليف والإيرادات المتوقعة (سنة واحدة، 10,000 مستخدم)',
        en: `| Fixed Costs | EGP | Variable Costs | EGP | Revenue | EGP |
|---|---|---|---|---|---|
| App development | 400,000 | Server usage fees | 40,000 | Annual subscriptions (10,000 × 120) | 1,200,000 |
| App store registration | 5,000 | Payment-processing fees | 24,000 | Session commissions | 150,000 |
| Office rent | 120,000 | Customer support | 60,000 | | |
| Salaries (2 staff) | 360,000 | Marketing | 100,000 | | |
| **Total fixed** | **885,000** | **Total variable** | **224,000** | **Total revenue** | **1,350,000** |

- **Total costs** = 885,000 + 224,000 = **1,109,000 EGP**
- **Balance** = Revenue − Costs = 1,350,000 − 1,109,000 = **+241,000 EGP (positive)**

**If the balance were negative:** reconsider the plan – lower fixed costs (smaller office, freelance developers), raise the price slightly, add another revenue stream, or aim for more users.`,
        ar: `| التكاليف الثابتة | جنيه | التكاليف المتغيرة | جنيه | الإيرادات | جنيه |
|---|---|---|---|---|---|
| تطوير التطبيق | 400,000 | رسوم استخدام السيرفر | 40,000 | اشتراكات سنوية (10,000 × 120) | 1,200,000 |
| رسوم التسجيل في متجر التطبيقات | 5,000 | رسوم معالجة المدفوعات | 24,000 | عمولات الحصص | 150,000 |
| إيجار المكتب | 120,000 | خدمة العملاء | 60,000 | | |
| رواتب (موظفان) | 360,000 | التسويق | 100,000 | | |
| **إجمالي الثابتة** | **885,000** | **إجمالي المتغيرة** | **224,000** | **إجمالي الإيرادات** | **1,350,000** |

- **إجمالي التكاليف** = 885,000 + 224,000 = **1,109,000 جنيه**
- **الرصيد** = الإيرادات − التكاليف = 1,350,000 − 1,109,000 = **+241,000 جنيه (موجب)**

**لو الرصيد كان سالب:** نعيد النظر في الخطة – نقلل التكاليف الثابتة (مكتب أصغر، مطورين بالقطعة)، نرفع السعر شوية، نضيف مصدر إيراد تاني، أو نستهدف مستخدمين أكتر.`,
      },
    ],
  },

  20: {
    intro:
      'A complete worked run of the investment game: the checklist for choosing a company, a sample allocation of 100 points, the full score calculation, and a model reflection report.',
    introAr: 'تطبيق كامل للعبة الاستثمار: قائمة التحقق لاختيار الشركة، مثال لتوزيع 100 نقطة، حساب النتيجة بالكامل، وتقرير تأمل نموذجي.',
    parts: [
      {
        title: '(a) Choosing the group\'s representative company',
        titleAr: '(أ) اختيار الشركة الممثلة للمجموعة',
        en: `Our group compared three ideas and chose **"StudyCircle"** (from lesson 16) after the checklist:

| Question | Answer |
|---|---|
| Will the class agree with the need? | Yes – survey average need 3.2/4 |
| Will they value what it creates? | Yes – cheaper revision groups |
| Is the revenue method concrete? | Yes – 120 EGP subscription + 10% commission |
| Unrealistic users or price? | 10,000 users is ambitious → we also show a 5,000-user case |
| Growth potential? | Can expand to other governorates and subjects |
| Risks examined? | Competition, teacher quality, low renewals |
| Sharia issues to organize | Main activity: education services (clearly lawful); return comes from a subscription fee and a service commission (clear contracts, known price); nothing needs confirmation beyond checking contract terms with a qualified institution |`,
        ar: `مجموعتنا قارنت 3 أفكار واختارت **"StudyCircle"** (من درس 16) بعد قائمة التحقق:

| السؤال | الإجابة |
|---|---|
| هل الفصل هيتفق على الاحتياج؟ | نعم – متوسط الاحتياج في الاستبيان 3.2/4 |
| هل هيقدّروا القيمة اللي بيقدمها؟ | نعم – مجموعات مراجعة أرخص |
| هل طريقة الإيراد واضحة؟ | نعم – اشتراك 120 جنيه + عمولة 10% |
| عدد مستخدمين أو سعر غير واقعي؟ | 10,000 مستخدم رقم طموح ← نعرض كمان حالة 5,000 مستخدم |
| إمكانية النمو؟ | ممكن يتوسع لمحافظات ومواد تانية |
| هل المخاطر اتدرست؟ | المنافسة، جودة المدرسين، قلة التجديد |
| القضايا الشرعية اللي نرتبها | النشاط الأساسي: خدمات تعليمية (واضح ومشروع)؛ العائد من رسوم اشتراك وعمولة خدمة (عقود واضحة وسعر معلوم)؛ مفيش حاجة محتاجة تأكيد غير مراجعة شروط العقود مع جهة مؤهلة |`,
      },
      {
        title: '(b) Presentation and investment decision',
        titleAr: '(ب) العرض وقرار الاستثمار',
        en: `Five groups presented: A (StudyCircle – ours), B (food-delivery app), C (used-books marketplace), D (fitness tracker), E (pet-care app).

**Rules:** we cannot invest in our own company (A); we must invest at least 50 of our 100 points; points we do not invest are kept as cash.

**Our decision:**
| Company | Points | Reason |
|---|---|---|
| C – used books | 40 | Clear need, low costs, realistic commission model |
| B – food delivery | 30 | Big demand but strong competitors → medium risk |
| E – pet care | 10 | Interesting, but the user estimate seemed unrealistic |
| Kept as cash | 20 | Safety – these points cannot be lost |

We **diversified** across three companies and kept some cash to reduce risk instead of concentrating all our points.`,
        ar: `5 مجموعات عرضوا: A (StudyCircle – بتاعتنا)، B (تطبيق توصيل أكل)، C (سوق كتب مستعملة)، D (متتبع لياقة)، E (تطبيق رعاية حيوانات أليفة).

**القواعد:** ممنوع نستثمر في شركتنا (A)؛ لازم نستثمر 50 نقطة على الأقل من الـ 100؛ النقاط اللي مش هنستثمرها تفضل معانا نقداً.

**قرارنا:**
| الشركة | النقاط | السبب |
|---|---|---|
| C – الكتب المستعملة | 40 | احتياج واضح، تكاليف قليلة، نموذج عمولة واقعي |
| B – توصيل الأكل | 30 | طلب كبير لكن منافسين أقوياء ← مخاطرة متوسطة |
| E – رعاية الحيوانات | 10 | فكرة لطيفة، لكن تقدير المستخدمين غير واقعي |
| محتفظين بيها نقداً | 20 | أمان – النقاط دي مش ممكن تضيع |

**نوّعنا** على 3 شركات واحتفظنا بجزء نقدي علشان نقلل المخاطرة بدل ما نركز كل النقاط.`,
      },
      {
        title: '(c) Calculating the game score',
        titleAr: '(ج) حساب نتيجة اللعبة',
        en: `**Total investment points each company received (class results):** C = 180 (**1st**), B = 130 (**2nd**), A = 110, E = 60, D = 30.

**1) Company score (A):** points received = 110. A is not 1st or 2nd, so there is no bonus (+20 for 1st, +10 for 2nd) → **110**.

**2) Investor score:**
| Invested in | Points | Rule (page 64) | Score |
|---|---|---|---|
| C (1st) | 40 | × 2 | 80 |
| B (2nd) | 30 | × 1.5 | 45 |
| E (other) | 10 | not returned | 0 |
| **Investor score** | | | **125** |

**3) Cash kept:** **20**

**Final game score** = Company score + Investor score + Cash = 110 + 125 + 20 = **255 points**.`,
        ar: `**إجمالي نقاط الاستثمار اللي خدتها كل شركة (نتايج الفصل):** C = 180 (**الأولى**)، B = 130 (**التانية**)، A = 110، E = 60، D = 30.

**1) نتيجة الشركة (A):** النقاط اللي اتستثمرت فيها = 110. A مش الأولى ولا التانية، فمفيش مكافأة (+20 للأولى، +10 للتانية) ← **110**.

**2) نتيجة المستثمر:**
| استثمرنا في | النقاط | القاعدة (صفحة 64) | النتيجة |
|---|---|---|---|
| C (الأولى) | 40 | × 2 | 80 |
| B (التانية) | 30 | × 1.5 | 45 |
| E (غيرهم) | 10 | لا تُسترد | 0 |
| **نتيجة المستثمر** | | | **125** |

**3) النقاط المحفوظة نقداً:** **20**

**النتيجة النهائية** = نتيجة الشركة + نتيجة المستثمر + النقدي = 110 + 125 + 20 = **255 نقطة**.`,
      },
      {
        title: '(d)–(e) Model reflection report',
        titleAr: '(د)–(هـ) تقرير التأمل النموذجي',
        en: `**Why we invested in C:** the need was obvious (expensive textbooks), the value proposition was clear, and costs were low, so the risk of loss looked small.

**Evidence that influenced us most:** their survey of 5 students and their realistic user estimate (2,000 users). The food-delivery group's answers about competitors made us lower our investment in B from 50 to 30 points.

**Concentrate or diversify?** We diversified (40/30/10) and kept 20 as cash. This lowered our risk: the 10 points in E were lost, but most points grew. If we had put all 100 points in C we would have got 200 instead of 145 – but if C had not won, we could have lost much more. This shows **high risk, high return**.

**Market sentiment:** we predicted that other groups would like C because it is a familiar problem; we were right, and B also came 2nd.

**If we invested again:** we would keep C and B, move the 10 points from E to a company with clearer numbers, and balance **safety, profitability, liquidity and growth potential**.

**Limits of the game:** the score reflects only the class's opinions (market sentiment), not real profits, real risks, or a company's true value.`,
        ar: `**ليه استثمرنا في C:** الاحتياج كان واضح (الكتب غالية)، وعرض القيمة واضح، والتكاليف قليلة، فخطر الخسارة كان باين إنه صغير.

**أكتر دليل أثّر فينا:** استبيانهم لـ 5 طلاب وتقديرهم الواقعي للمستخدمين (2,000 مستخدم). وإجابات مجموعة توصيل الأكل عن المنافسين غيّرت خطتنا الأولى من 50 لـ 30 نقطة.

**ركّزنا ولا نوّعنا؟** نوّعنا (40/30/10) واحتفظنا بـ 20 نقداً. ده قلل المخاطرة: الـ 10 نقط في E ضاعوا، لكن أغلب النقاط زادت. لو كنا حطينا الـ 100 نقطة كلها في C كنا هناخد 200 بدل 145 – بس لو C مكسبتش كنا هنخسر أكتر بكتير. وده بيوضح **مخاطرة عالية، عائد عالٍ**.

**معنويات السوق:** توقعنا إن المجموعات التانية هتحب C لأنها مشكلة مألوفة؛ وكان توقعنا صح.

**لو استثمرنا تاني:** هنفضل في C وB، وننقل الـ 10 نقط من E لشركة أرقامها أوضح، ونوازن بين **الأمان والربحية والسيولة وإمكانية النمو**.

**حدود اللعبة:** النتيجة بتعكس آراء الفصل بس (معنويات السوق)، مش أرباح حقيقية ولا مخاطر حقيقية ولا القيمة الحقيقية للشركة.`,
      },
    ],
  },
}
