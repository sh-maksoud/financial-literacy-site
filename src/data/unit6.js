// الوحدة السادسة: الذكاء الاصطناعي والتمويل ومستقبل الأعمال
export const unit6 = {
  id: 6,
  en: 'AI, Finance, and the Future of Business',
  ar: 'الذكاء الاصطناعي والتمويل ومستقبل الأعمال',
  icon: '🤖',
  lessons: [
    // ───────────────────────── Lesson 21
    {
      id: 21,
      en: 'AI Companies and Business Models',
      ar: 'شركات الذكاء الاصطناعي ونماذج أعمالها',
      page: 64,
      overview:
        'إيه هو الذكاء الاصطناعي ووظايفه، التعلم الآلي والذكاء التوليدي والهلوسة، حدود الـ AI، التكنولوجيا المالية (BNPL والتقييم الائتماني والروبو أدفايزر وكشف الاحتيال)، والشركات الناشئة في الـ AI (SaaS وتحويل البيانات لإيراد) وشروط استخدام البيانات الشخصية بمسؤولية.',
      objectives: [
        'أعرّف الـ AI ووظايفه الأربع وحدوده',
        'أشرح BNPL وأحسب تكلفته الكلية',
        'أشرح SaaS و Data Monetization',
        'أعرف شروط الاستخدام المسؤول للبيانات الشخصية',
      ],
      sections: [
        {
          en: 'What Is AI?',
          ar: 'ما هو الذكاء الاصطناعي؟',
          enText: 'Hallucination: when generative AI produces plausible but factually incorrect or unsupported content.',
          body: `**الذكاء الاصطناعي {{AI}}**: تكنولوجيا بتخلي الكمبيوتر يعمل مهام زي التعرف على الأنماط، التنبؤ، دعم القرار، وإنتاج محتوى.
- معظمه بيتعلم **أنماط إحصائية** من بيانات ضخمة. حتى لو باين إنه "فاهم"، **فهمه مش زي فهم البشر**.

**وظايفه الأساسية:**
- **التنبؤ {{Prediction}}**: نتايج محتملة واحتمالها من البيانات.
- **التصنيف {{Classification}}**: تحديد سمات مشتركة وتقسيم المعلومات لفئات.
- **دعم القرار {{Decision Support}}**: معلومات تساعد البشر ياخدوا قرار.
- **التوليد {{Generation}}**: إنتاج محتوى جديد (نصوص وصور).

**التعلم الآلي {{Machine Learning}}**: الكمبيوتر **بيتعلم الأنماط من البيانات** بدل ما البشر يدوله كل القواعد. ⚠️ بيانات **ناقصة أو متحيزة** ← نتايج **غير دقيقة أو متحيزة**.

**الذكاء التوليدي {{Generative AI}}**: بيعمل نصوص وصور وصوت وكود بناءً على أنماط اتعلمها.
**الهلوسة {{Hallucination}}**: الـ AI يطلع محتوى **مقنع بس غلط أو ملوش دليل**.

**حدود الـ AI:**
- اللي بتكتبه ممكن مقدم الخدمة يستخدمه ← **متكتبش**: أرقام حسابات، بيانات كروت، PIN، OTP، وثائق هوية، معلومات سرية، أو بيانات ناس تانية.
- ممكن يهلوس ← المحتوى المهم **لازم يراجعه إنسان**.
- الـ AI **مبياخدش قرارات أخلاقية ولا بيتحمل مسؤولية**؛ اللي بيقدمه ويستخدمه مسؤول يلتزم بـ **القوانين والقواعد الاجتماعية**.`,
        },
        {
          en: 'FinTech and AI Finance',
          ar: 'التكنولوجيا المالية والتمويل بالذكاء الاصطناعي',
          enText: 'BNPL: a payment method in which people use goods or services first and pay for them later.',
          body: `**التكنولوجيا المالية {{FinTech}}**: دمج التمويل والتكنولوجيا علشان الخدمات المالية تبقى أكفأ وأكثر تطوراً.

**اشتري الآن وادفع لاحقاً {{BNPL (Buy Now, Pay Later)}}**: تاخد السلعة الأول وتدفع بعدين، عن طريق الموبايل والإنترنت.
- ⚠️ لأن الدفع مؤجل، ممكن **متحسش قد إيه بتصرف**. فلازم:
  - تراجع **المبلغ الكلي المستحق بالرسوم**، مش القسط بس.
  - تعرف إن استخدام **أكتر من خدمة BNPL** ممكن يوقعك في **ديون متعددة**.
  - تراجع **شروط السن والأهلية**.

**التقييم الائتماني {{Credit Scoring}}**: نظام بيحلل **تاريخ معاملاتك وبيانات سلوكك** ويعبر عن جدارتك الائتمانية برقم. بالـ AI بيبقى أسرع وأكفأ.
- لازم يراعوا: **حماية الخصوصية، عدالة التقييم، شفافية أساس القرار، الالتزام بالقوانين**.
- بيانات ناقصة أو متحيزة ← نتايج غلط أو **ظالمة لفئات معينة**.

**خدمات جديدة:**
- **المستشار الآلي {{Robo-advisor}}**: بيقترح خطط استثمار ويساعد في إدارتها حسب أهدافك و**تحملك للمخاطر**، وأحياناً بيدير تلقائياً.
- **كشف الاحتيال {{Fraud Detection}}**: الـ AI بيحلل المعاملات ويكشف المعاملات الاحتيالية و**غسيل الأموال {{money laundering}}**.
- كلهم مريحين، بس انتبه لإدارة البيانات والخصوصية والديون المتعددة.`,
        },
        {
          en: 'AI Startups',
          ar: 'الشركات الناشئة في الذكاء الاصطناعي',
          enText: 'Personal data may be used only when there is a clear and lawful purpose and the conditions for responsible data use are met.',
          body: `**شركة AI ناشئة {{AI Startup}}**: بتطور منتجات/خدمات بالـ AI وهدفها نمو سريع. أحياناً بتستخدم نماذج AI من شركات تانية بدل ما تطور بنفسها.

**طريقتين مشهورتين للإيراد:**
- **البرمجيات كخدمة {{SaaS}}**: البرنامج بيتستخدم **كخدمة سحابية على الإنترنت** بدل ما تشتريه وتسطبه. التسعير بيشجع الاستمرار: **اشتراك شهري/سنوي، حسب الاستخدام، فريميوم، عقود شركات**.
- **تحويل البيانات لإيراد {{Data Monetization}}**: استخدام بيانات سلوك العملاء وتاريخ استخدامهم كموارد قيمة وتحويلها لإيراد (ترشيحات منتجات، توقع الطلب، إدارة مخزون أكفأ).
  - ⚠️ **الربح أو تحسين الخدمة مش مبرر كافي** لاستخدام البيانات الشخصية.

**شروط الاستخدام المسؤول للبيانات الشخصية (7):**
1. **غرض واضح وقانوني**.
2. **موافقة** قانونية وصحيحة من المستخدم لما يلزم.
3. تجمع **البيانات اللازمة للغرض بس**.
4. **إجراءات أمان** مناسبة.
5. **مدة احتفاظ** محدودة على قد الحاجة.
6. **توضيح للمستخدمين** إزاي البيانات بتتجمع وتستخدم وتتشارك.
7. **احترام حقوق المستخدمين** والمساءلة.
- حتى لو بتجيب فلوس، الاستخدام ممكن يبقى **ممنوع** لو كان: ظالم، أو المستخدم ميتوقعهوش، أو مفيهوش أمان، أو ملوش علاقة بالغرض.`,
        },
      ],
      terms: [
        { en: 'AI (Artificial Intelligence)', ar: 'الذكاء الاصطناعي', def: 'تقنية تتعرف على الأنماط وتتنبأ وتولد محتوى' },
        { en: 'Prediction', ar: 'التنبؤ', def: 'توقع النتائج من البيانات' },
        { en: 'Classification', ar: 'التصنيف', def: 'فرز المعلومات في فئات' },
        { en: 'Decision Support', ar: 'دعم القرار', def: 'معلومات تساعد البشر على القرار' },
        { en: 'Generation', ar: 'التوليد', def: 'إنتاج محتوى جديد' },
        { en: 'Machine Learning', ar: 'التعلم الآلي', def: 'تعلم الأنماط من البيانات' },
        { en: 'Generative AI', ar: 'الذكاء الاصطناعي التوليدي', def: 'ينتج نصوصاً وصوراً وصوتاً وكوداً' },
        { en: 'Hallucination', ar: 'الهلوسة', def: 'محتوى مقنع لكنه خاطئ' },
        { en: 'FinTech', ar: 'التكنولوجيا المالية', def: 'دمج التمويل والتكنولوجيا' },
        { en: 'BNPL', ar: 'اشترِ الآن وادفع لاحقاً', def: 'استخدام السلعة أولاً والدفع لاحقاً' },
        { en: 'Credit Scoring', ar: 'التقييم الائتماني', def: 'تحليل البيانات للتعبير عن الجدارة برقم' },
        { en: 'Robo-advisor', ar: 'المستشار الآلي', def: 'يقترح خطط استثمار حسب الأهداف والمخاطر' },
        { en: 'Fraud Detection', ar: 'كشف الاحتيال', def: 'تحليل المعاملات لاكتشاف الاحتيال وغسيل الأموال' },
        { en: 'Money laundering', ar: 'غسيل الأموال', def: 'إخفاء مصدر أموال غير مشروعة' },
        { en: 'AI Startup', ar: 'شركة ذكاء اصطناعي ناشئة', def: 'تطور خدمات بالذكاء الاصطناعي وتهدف لنمو سريع' },
        { en: 'SaaS', ar: 'البرمجيات كخدمة', def: 'برنامج يُستخدم كخدمة سحابية عبر الإنترنت' },
        { en: 'Data Monetization', ar: 'تحويل البيانات إلى إيراد', def: 'استخدام بيانات العملاء كمورد للربح' },
        { en: 'Consent', ar: 'الموافقة', def: 'إذن المستخدم القانوني' },
        { en: 'Privacy', ar: 'الخصوصية', def: 'حماية البيانات الشخصية' },
      ],
      tricks: [
        'وظايف الـ AI الأربعة: **"تنبؤ – تصنيف – دعم قرار – توليد"** (P-C-D-G).',
        'BNPL: **الإجمالي = (القسط × عدد الأقساط) + الرسوم**. قارنه بالسعر الكاش!',
        '**SaaS = Software as a Service** = **مش بتشتري البرنامج، بتشترك فيه**.',
        'سؤال التطبيق اللي بيطلب صلاحيات: اسأل **"الصلاحية دي لازمة لوظيفة التطبيق؟"** لو لأ ← **غير ضرورية**.',
        'الـ AI **لا يتحمل مسؤولية** — الإنسان هو المسؤول (جملة متكررة).',
        'متكتبش للـ AI: **حسابات، كروت، PIN، OTP، هوية، أسرار، بيانات غيرك**.',
      ],
      examples: [
        {
          title: 'سؤال الكتاب (e): BNPL',
          problem: 'Cash price 12,000 EGP. BNPL: 12 monthly payments of 1,100 EGP + an additional fee of 600 EGP.',
          steps: ['الأقساط = 12 × 1,100 = 13,200', '+ الرسوم 600 = 13,800 جنيه', 'الفرق عن الكاش = 13,800 − 12,000 = 1,800 جنيه (15% زيادة)'],
          answer: 'Total payable = 13,800 EGP (1,800 EGP more than the cash price). Don\'t judge by the 1,100 monthly payment alone.',
        },
        {
          title: 'سؤال الكتاب (f): تطبيق الدايت',
          problem: 'A diet app asks for height, weight, location, pedometer app access, and address book access.',
          steps: ['لازم: الطول والوزن (لحساب السعرات) + عداد الخطوات (لحساب النشاط)', 'مش لازم: الموقع ودفتر العناوين (مالهمش علاقة بحساب السعرات)', 'المتأثرين غير المستخدم: **أصحاب الأرقام في دفتر العناوين** (أصحابه وعيلته)', 'الشركة: متجمعش بيانات مش لازمة، وتمسح اللي اتجمع منها، وتبلغ المستخدمين'],
          answer: 'Necessary: height, weight, pedometer. Unnecessary: location and address book. Others affected: people in the address book. The company should stop collecting unnecessary data, delete what was collected, and inform users.',
        },
      ],
      mistakes: [
        'الحكم على BNPL بالقسط الشهري بس ❌.',
        'قول إن الـ AI بيفهم زي البشر أو بيتحمل المسؤولية ❌.',
        'اعتبار إن "الربح" مبرر لاستخدام البيانات الشخصية ❌.',
      ],
      tryQs: [
        { q: 'Explain what generative AI is.', qAr: 'ما الذكاء التوليدي؟', aEn: 'Generative AI is AI that creates text, images, audio, code, and other content based on learned patterns. It may produce hallucinations (plausible but incorrect content).', a: 'ذكاء بينتج محتوى جديد.' },
        { q: 'What issues arise when using AI, and what attitude is required? (opinion)', qAr: 'مشاكل استخدام الـ AI والموقف المطلوب.', aEn: 'Issues: hallucinations (incorrect information), bias from biased data, and privacy risks because entered information may be used by the provider. Attitude: do not enter sensitive data, check important outputs with reliable sources, and remember that humans—not AI—are responsible for decisions and must follow laws and social rules.', a: 'هلوسة وتحيز وخصوصية؛ نراجع ونحمي بياناتنا ونتحمل المسؤولية.' },
        { q: 'Explain the meaning of the term FinTech.', qAr: 'ما FinTech؟', aEn: 'FinTech is an approach that combines finance and technology to make financial services more efficient and advanced.', a: 'دمج التمويل والتكنولوجيا.' },
        { q: 'Give one example of FinTech and explain it.', qAr: 'مثال على FinTech.', aEn: 'BNPL (Buy Now, Pay Later): a payment method accessible through smartphones in which people use goods first and pay later. (Or: robo-advisors, fraud detection, mobile wallets.)', a: 'BNPL أو Robo-advisor.' },
        { q: 'Cash price 12,000 EGP; BNPL: 12 × 1,100 EGP + 600 EGP fee. (i) Total payable (ii) Why not decide by the monthly payment only? (iii) Three other things to check.', qAr: 'حالة BNPL.', aEn: '(i) 12 × 1,100 + 600 = 13,800 EGP. (ii) Because the monthly amount looks small but the total (13,800) is 1,800 EGP more than the cash price; deferred payment makes it hard to recognize how much you spend. (iii) Late-payment fees/penalties, age and eligibility requirements, whether you already use other BNPL services (risk of multiple debts), and the reliability of the provider/contract terms.', a: 'شوف المثال المحلول.' },
        { q: 'Diet app asking for height, weight, location, pedometer, address book. (f) Necessary vs unnecessary? (g) Who else may be affected? (h) How should the company deal with unnecessary data?', qAr: 'حالة تطبيق الدايت.', aEn: '(f) Necessary: height, weight, and pedometer data (to calculate calories and exercise). Unnecessary: location and address book (not needed for the app\'s function). (g) People whose contact information is in the users\' address books. (h) Stop collecting unnecessary data, delete the unnecessary data already collected, and clearly inform users, collecting only data needed for a clear and lawful purpose.', a: 'شوف المثال المحلول.' },
      ],
      quiz: [
        { q: 'Generative AI producing plausible but incorrect content is called:', options: ['Classification', 'Hallucination', 'Prediction', 'Fraud detection'], correct: 1, why: 'Hallucination.' },
        { q: 'Computers learning patterns from data instead of being given every rule:', options: ['Machine learning', 'SaaS', 'BNPL', 'ICT'], correct: 0, why: 'ML.' },
        { q: 'BNPL: 10 payments of 550 EGP + 200 fee. Total =', options: ['5,500', '5,700', '5,300', '750'], correct: 1, why: '5,500 + 200.' },
        { q: 'Software used as a cloud service through the internet:', options: ['SaaS', 'ETF', 'MVP', 'CBDC'], correct: 0, why: 'SaaS.' },
        { q: 'A service proposing investment plans based on goals and risk tolerance:', options: ['Robo-advisor', 'Credit bureau', 'Incubator', 'Franchise'], correct: 0, why: 'Robo-advisor.' },
        { q: 'Which should you NOT enter into a public AI tool?', options: ['A general question', 'Your OTP or card number', 'A math problem', 'A study topic'], correct: 1, why: 'بيانات حساسة.' },
        { q: 'Responsible data use requires collecting:', options: ['As much data as possible', 'Only data necessary for the stated purpose', 'Data from contacts', 'Data without consent'], correct: 1, why: 'الضروري فقط.' },
        { q: 'Who bears responsibility for AI-based decisions?', options: ['The AI itself', 'Humans who provide and use AI', 'Nobody', 'The data'], correct: 1, why: 'البشر.' },
      ],
    },

    // ───────────────────────── Lesson 22
    {
      id: 22,
      en: 'AI Impact and Literacy',
      ar: 'تأثير الذكاء الاصطناعي ومحو الأمية به',
      page: 67,
      overview:
        'إزاي الـ AI بيغير الشغل والمجتمع (الأتمتة، المهام الروتينية والإبداعية، تحول الوظائف)، مشاكله الاجتماعية (التحيز والمساءلة)، الثقافة في الذكاء الاصطناعي بركائزها الثلاثة (التعرّف – الحماية – الاستخدام الفعال)، واستراتيجيتك الشخصية في عصر الـ AI.',
      objectives: [
        'أفرق بين المهام الروتينية والإبداعية وأشرح تحول الوظائف',
        'أشرح تحيز الـ AI والمساءلة',
        'أشرح ركائز AI Literacy الثلاث (Deepfake – Fact-checking – Data Privacy – Prompt)',
        'أعرف نقاط قوة البشر والتعلم مدى الحياة ومحفظة المهارات',
      ],
      sections: [
        {
          en: 'Work and Society Changed by AI',
          ar: 'العمل والمجتمع في عصر الذكاء الاصطناعي',
          enText: 'Job transformation: AI changes the tasks and responsibilities assigned to humans within the job.',
          body: `**الأتمتة {{Automation}}**: الآلات وأنظمة الـ AI بتعمل أو بتدعم مهام كان البشر بيعملوها.

- **مهام روتينية {{routine tasks}}**: بخطوات ثابتة ومتكررة (حسابات، تجميع بيانات، تصنيف صور) ← **سهل** الـ AI يأتمتها، بس البشر لازم يراجعوا **الجودة والعدالة والأمان**.
- **مهام إبداعية {{creative tasks}}**: محتاجة إبداع ومرونة (تكلم حد وتراعي مشاعره، تعليم مناسب للموقف، أفكار منتجات جديدة) ← **صعب** الـ AI يستبدلها بالكامل؛ البشر ياخدوا القرار النهائي ويتحملوا المسؤولية.

**أمثلة أتمتة بدأت:**
- **التمويل {{Finance}}**: الـ AI بيساعد في تقييم الموافقة على القروض.
- **الصحة {{Healthcare}}**: بيحدد أماكن في الأشعة ممكن تكون فيها علامات مرض.

**تحول الوظائف {{Job Transformation}}**: غالباً الـ AI **مبيلغيش الوظيفة كلها**، لكن بيغير **المهام والمسؤوليات** جوهها. وفي نفس الوقت الطلب على عمال في بعض الوظايف ممكن يقل، ووظايف جديدة تظهر (تطوير الـ AI وخدمات جديدة).
← لازم نطور مهارات **تطوير واستخدام الـ AI** + مهارات بشرية: **الحكم، الإبداع، المهارات الشخصية**.

**مشاكل اجتماعية:**
- **تحيز الذكاء الاصطناعي {{AI bias}}**: بسبب تحيز البيانات اللي اتعلم منها.
- **الخصوصية** والبيانات الشخصية.
- **المساءلة {{Accountability}}**: الـ AI مبيتحملش مسؤولية؛ لازم نحدد **مين المسؤول** لما يحصل مشكلة.`,
        },
        {
          en: 'AI Literacy and the Active Use of AI',
          ar: 'الثقافة في الذكاء الاصطناعي',
          enText: 'AI Literacy consists of three pillars: "identifying," "protecting," and "using effectively."',
          body: `**الثقافة في الذكاء الاصطناعي {{AI Literacy}}**: القدرة على فهم آليات وخصائص الـ AI واستخدامه صح مع مراعاة فوايده ومخاطره. ليها **3 ركائز**:

**(1) التعرّف على المعلومات غير الدقيقة {{Identifying}}:**
- **الهلوسة {{Hallucination}}**: معلومات مقنعة وغلط.
- **التزييف العميق {{Deepfake}}**: فيديو/صوت/صورة **مزيفة لشخص حقيقي** بالـ AI كأنه قال أو عمل حاجة.
- **الأخبار الكاذبة {{Fake News}}**: معلومات مش حقيقية بتنتشر كأنها حقيقة.
- الحل: **التحقق من الحقائق {{Fact-checking}}**: المصادر، دقة الأرقام، الافتراضات، الأدلة، المعلومات الناقصة، التحيز. وللفيديو والصوت: **المصدر الأصلي** والمقارنة بمعلومات موثوقة.

**(2) حماية المعلومات المهمة {{Protecting}}:**
- اللي بتدخله ممكن **يتخزن أو يستخدم في تدريب** الـ AI.
- لكل نوع معلومات (بتاعتك، بتاعة غيرك، بتاعة المدرسة/المؤسسة) فكّر: إمتى وفين ومين وإزاي هتتستخدم، وقرر من منظور **خصوصية البيانات {{Data Privacy}}**.
- **ممنوع**: معلومات شخصية حساسة، معلومات عن ناس من غير إذنهم، معلومات سرية للمدرسة أو المؤسسة.

**(3) الاستخدام الفعال بحكم ومسؤولية بشرية {{Using effectively}}:**
- **الأوامر {{Prompts}}**: التعليمات أو الأسئلة اللي بتكتبها للـ AI.
- **هندسة الأوامر {{Prompt Engineering}}**: كتابة أوامر **بتحدد الغرض والشروط والافتراضات** بوضوح علشان تاخد النتيجة اللي عايزها.
- الثقافة مش بس "تعرف تشغله"؛ هي إنك **تقيّم مخرجاته وتقرر تقبلها أو تعدلها أو ترفضها** مع الحفاظ على حكمك ومسؤوليتك.`,
        },
        {
          en: 'Personal Strategy in the Age of AI',
          ar: 'استراتيجيتك الشخصية في عصر الذكاء الاصطناعي',
          enText: 'Roles requiring Empathy, Ethical Judgment, and Creativity will continue to be handled mainly by humans.',
          body: `**نقاط قوة الـ AI والبشر:**
- الـ AI ممكن يتفوق في **السرعة والدقة** في **المهام الروتينية**.
- البشر هيفضلوا الأساس في:
  - **التعاطف {{Empathy}}**: فهم مشاعر ووجهة نظر غيرك والرد باهتمام.
  - **الحكم الأخلاقي {{Ethical Judgment}}**: تقرر إيه اللي يستاهل يتقدّر وتتصرف إزاي كعضو في المجتمع.
  - **الإبداع {{Creativity}}**: إنتاج أفكار أو قيمة جديدة.

**التعليم في عصر الـ AI:** المعرفة والتكنولوجيا بتتغير بسرعة ← متعتمدش على اللي اتعلمته مرة واحدة.
- **التعلم مدى الحياة {{Lifelong Learning}}**: تفضل تتعلم طول عمرك، حتى بعد الدراسة.
- **محفظة المهارات {{Skill Portfolio}}**: تجمع **أكتر من مهارة** بدل مهارة واحدة ← مجموعة نقاط قوة مميزة ليك.

**الثقافة المالية × الثقافة في الـ AI {{Financial Literacy × AI Literacy}}** = "أداة للمستقبل":
- **الـ AI**: يجمع وينظم المعلومات والأرقام الاقتصادية والمالية.
- **الثقافة المالية**: تفسّر المعلومات وتحدد الخيارات المناسبة.
- **القوة البشرية** (تعاطف + حكم أخلاقي + إبداع): تاخد القرار الصح.`,
        },
      ],
      terms: [
        { en: 'Automation', ar: 'الأتمتة', def: 'آلات وأنظمة تؤدي أو تدعم مهام البشر' },
        { en: 'Routine tasks', ar: 'المهام الروتينية', def: 'متكررة بخطوات ثابتة - سهلة الأتمتة' },
        { en: 'Creative tasks', ar: 'المهام الإبداعية', def: 'تحتاج إبداعاً ومرونة - صعبة الاستبدال' },
        { en: 'Job Transformation', ar: 'تحول الوظائف', def: 'تغير المهام داخل الوظيفة بدل إلغائها' },
        { en: 'AI bias', ar: 'تحيز الذكاء الاصطناعي', def: 'نتيجة تحيز بيانات التدريب' },
        { en: 'Accountability', ar: 'المساءلة', def: 'تحديد المسؤول عند حدوث مشكلة' },
        { en: 'AI Literacy', ar: 'الثقافة في الذكاء الاصطناعي', def: 'فهم الذكاء الاصطناعي واستخدامه بشكل مناسب' },
        { en: 'Deepfake', ar: 'التزييف العميق', def: 'فيديو أو صوت أو صورة مزيفة لشخص حقيقي' },
        { en: 'Fake News', ar: 'الأخبار الكاذبة', def: 'معلومات غير حقيقية تنتشر كحقيقة' },
        { en: 'Fact-checking', ar: 'التحقق من الحقائق', def: 'مراجعة المصادر والأرقام والأدلة' },
        { en: 'Data Privacy', ar: 'خصوصية البيانات', def: 'حماية المعلومات قبل إعطائها للذكاء الاصطناعي' },
        { en: 'Prompts', ar: 'الأوامر (التلقينات)', def: 'التعليمات المكتوبة للذكاء الاصطناعي' },
        { en: 'Prompt Engineering', ar: 'هندسة الأوامر', def: 'كتابة أوامر واضحة الغرض والشروط' },
        { en: 'Empathy', ar: 'التعاطف', def: 'فهم مشاعر الآخرين والاستجابة باهتمام' },
        { en: 'Ethical Judgment', ar: 'الحكم الأخلاقي', def: 'تحديد ما يجب تقديره وكيف نتصرف' },
        { en: 'Creativity', ar: 'الإبداع', def: 'إنتاج أفكار أو قيمة جديدة' },
        { en: 'Lifelong Learning', ar: 'التعلم مدى الحياة', def: 'الاستمرار في التعلم طوال الحياة' },
        { en: 'Skill Portfolio', ar: 'محفظة المهارات', def: 'الجمع بين مهارات متعددة' },
      ],
      tricks: [
        'ركائز AI Literacy: **"اكشف – احمي – استخدم"** (Identifying – Protecting – Using effectively).',
        'نقاط قوة البشر: **E-E-C** = **E**mpathy – **E**thical judgment – **C**reativity.',
        'الـ AI **مبيلغيش** الوظيفة غالباً ← **Job Transformation** (بيغير المهام).',
        'رسالة استثمار مشبوهة + ملخص AI: الـ AI **لخّص الكلام زي ما هو** وماتحققش منه! الحساب (5,000 × 20% = 1,000 ← 6,000) صح رياضياً بس **مش دليل إن الاستثمار حقيقي**.',
        'الخيار الصح في سؤال (j): **متحولش فوراً**؛ خلي الفلوس معاك (سيولة) و**استشير جهة رسمية أو متخصص مسجل**.',
      ],
      examples: [
        {
          title: 'سؤال الكتاب (g–j): رسالة الاستثمار وملخص الـ AI',
          problem: '"Safe investment approved by a public authority. Transfer 5,000 EGP, guaranteed 20% profit within 30 days. No possibility of loss. Only today. Transfer immediately." AI summary repeats the claims and says profit = 1,000, total = 6,000.',
          steps: [
            '(g) علامات التحذير: "approved" من غير دليل، "guaranteed 20%" (مفيش ضمان)، "no possibility of loss" (مفيش استثمار بدون مخاطرة)، "only today / immediately" (استعجال)، "designated account" (حساب مجهول)',
            '(h) التحقق: الموافقة ← من الموقع الرسمي للجهة الرقابية (FRA/CBE). المُرسِل ← سجل الشركات المرخصة وبياناتها الرسمية. الـ 20% المضمونة ← قارنها بعوائد واقعية؛ أي "ضمان" = علامة نصب',
            '(i) الحساب: 5,000 × 0.20 = 1,000 ← المجموع 6,000. الحساب صح، بس بيقول "لو الوعد اتحقق" وبس؛ مش بيثبت إن الوعد حقيقي ولا إن الجهة موثوقة',
            '(j) أنسب تصرف: متحولش فوراً، احتفظ بالسيولة، واستشير جهة عامة أو متخصص مسجل',
          ],
          answer: 'Do not transfer. Keep the funds (liquidity) and seek advice from a public authority or registered professional. The AI calculation (1,000 profit, 6,000 total) is arithmetically correct but proves nothing about whether the offer is real.',
        },
      ],
      mistakes: [
        'قول إن الـ AI هيستبدل كل الوظايف ❌.',
        'الثقة في ملخص الـ AI كأنه تحقق من المعلومة ❌.',
        'افتكار إن AI Literacy = تعرف تكتب Prompt بس ❌.',
      ],
      tryQs: [
        { q: 'Give one example of AI-driven automation that has already begun and explain it.', qAr: 'مثال على أتمتة بالـ AI.', aEn: 'In finance, AI supports the assessment of whether to approve loans. (Or in healthcare, AI indicates areas in X-ray images that may show signs of disease.)', a: 'تقييم القروض أو قراءة الأشعة.' },
        { q: 'Explain what we should be careful about when expanding the use of AI in society.', qAr: 'نحذر من إيه عند توسيع استخدام الـ AI؟', aEn: 'AI bias caused by biased data, privacy issues related to personal information, and accountability—AI cannot take responsibility, so we must decide who is responsible and humans must check quality, fairness, and safety.', a: 'التحيز والخصوصية والمساءلة.' },
        { q: 'What is AI literacy? Explain it.', qAr: 'ما AI Literacy؟', aEn: 'AI literacy is the ability to understand the mechanisms and characteristics of AI and use it appropriately while considering both its benefits and risks. It has three pillars: identifying inaccurate information, protecting important information, and using AI effectively with human judgment and responsibility.', a: 'فهم واستخدام مناسب؛ 3 ركائز.' },
        { q: 'When using economic or financial information organized by AI, what should be checked, and who should make the final decision?', qAr: 'نراجع إيه في معلومات الـ AI ومين يقرر؟', aEn: 'Check the sources, the accuracy of numerical data, assumptions, supporting evidence, missing information, and possible biases. The final decision should be made by humans (the user), who take responsibility.', a: 'المصادر والأرقام والافتراضات؛ الإنسان يقرر.' },
        { q: 'What is a skill portfolio? Explain it.', qAr: 'ما محفظة المهارات؟', aEn: 'A skill portfolio is the idea of combining multiple skills, rather than relying on just one, to develop a unique set of strengths.', a: 'الجمع بين مهارات متعددة.' },
        { q: 'Why is it important to keep learning in the age of AI? What skills should we acquire? (opinion)', qAr: 'ليه نتعلم باستمرار؟ وإيه المهارات؟', aEn: 'Because knowledge and technology change rapidly, so knowledge acquired once quickly becomes outdated (lifelong learning). We should acquire skills for using AI (AI literacy, prompt engineering, fact-checking) and human skills such as empathy, ethical judgment, and creativity, combined with financial literacy.', a: 'التغير سريع؛ مهارات AI + مهارات بشرية.' },
        { q: 'Message: approved investment, transfer 5,000 EGP, guaranteed 20% in 30 days, no loss, today only. (g) Warning signs? (h) What to check and which sources? (i) Check the AI calculation. (j) Best action?', qAr: 'حالة رسالة الاستثمار.', aEn: '(g) "approved by a public authority" without proof; "guaranteed 20% profit"; "no possibility of loss"; "only today"/"immediately"; transfer to a "designated account". (h) Verify approval on the official regulator\'s website (e.g., FRA), check the provider\'s official registration and contact details, and compare the promised return with realistic market returns. (i) 5,000 × 20% = 1,000 EGP profit, total 6,000 EGP—correct arithmetic, but it only shows what happens if the promise is true; it cannot prove the offer is real or safe. (j) Do not transfer; keep the funds available and seek advice from a public authority or registered professional.', a: 'شوف المثال المحلول.' },
      ],
      quiz: [
        { q: 'Calculations and data aggregation are examples of:', options: ['Creative tasks', 'Routine tasks', 'Ethical judgment', 'Empathy'], correct: 1, why: 'روتينية.' },
        { q: 'AI changing tasks within a job rather than replacing the whole job:', options: ['Job transformation', 'Automation bias', 'Outsourcing', 'Deepfake'], correct: 0, why: 'Job transformation.' },
        { q: 'A fake AI-generated video of a real person:', options: ['Fake news', 'Deepfake', 'Hallucination', 'Prompt'], correct: 1, why: 'Deepfake.' },
        { q: 'The three pillars of AI literacy:', options: ['Buy, sell, hold', 'Identifying, protecting, using effectively', 'Predict, classify, generate', 'Save, invest, spend'], correct: 1, why: 'اكشف – احمي – استخدم.' },
        { q: 'Creating prompts that clearly specify purpose and conditions:', options: ['Fact-checking', 'Prompt engineering', 'Data privacy', 'Machine learning'], correct: 1, why: 'Prompt engineering.' },
        { q: 'Which remains mainly a human strength?', options: ['Processing speed', 'Routine calculations', 'Empathy', 'Data aggregation'], correct: 2, why: 'تعاطف/حكم أخلاقي/إبداع.' },
        { q: 'Continuing to learn throughout life:', options: ['Skill portfolio', 'Lifelong learning', 'Automation', 'Rebalancing'], correct: 1, why: 'Lifelong learning.' },
        { q: 'Who should take responsibility when AI-based decisions cause problems?', options: ['The AI', 'Humans (accountability)', 'No one', 'The internet'], correct: 1, why: 'Accountability بشرية.' },
      ],
    },
  ],
}
