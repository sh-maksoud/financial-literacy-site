export const en6 = {
  21: {
    overview: 'What AI is and its functions, machine learning, generative AI and hallucination, the limits of AI, FinTech (BNPL, credit scoring, robo-advisors, fraud detection), and AI startups (SaaS and data monetization) with the conditions for using personal data responsibly.',
    objectives: [
      'Define AI, its four functions and its limitations',
      'Explain BNPL and calculate its total cost',
      'Explain SaaS and data monetization',
      'Know the conditions for responsible use of personal data',
    ],
    sections: [
      `**AI (Artificial Intelligence)**: technology that enables computers to recognize patterns, make predictions, support decisions and generate content.
- Most AI learns **statistical patterns** from large amounts of data. Even if it seems to "understand", **its processing is not the same as human understanding**.

**Main functions:**
- **Prediction**: possible outcomes and their likelihood from data.
- **Classification**: identifying common features and sorting information into categories.
- **Decision support**: information that helps people make decisions.
- **Generation**: creating new content (text and images).

**Machine learning**: computers **learn patterns from data** instead of being given every rule. ⚠️ **Insufficient or biased** data → **inaccurate or biased** results.

**Generative AI**: creates text, images, audio, code and more from learned patterns.
**Hallucination**: AI produces **plausible but incorrect or unsupported** content.

**Limits of AI:**
- What you enter may be used by the provider → **do not enter** account numbers, card details, PINs, OTPs, ID documents, confidential information, or other people's data.
- It may hallucinate → important content **must be checked by humans**.
- AI **does not make ethical judgments or bear responsibility**; those who provide and use it must follow **laws and social rules**.`,
      `**FinTech**: combining finance and technology to make financial services more efficient and advanced.

**BNPL (Buy Now, Pay Later)**: you use goods first and pay later, through smartphones and the internet.
- ⚠️ Because payment is deferred, you may **not notice how much you spend**. So:
  - Check the **total amount payable including fees**, not just each installment.
  - Using **several BNPL services** may lead to **multiple debts**.
  - Check **age and eligibility requirements**.

**Credit scoring**: analyzing your **transaction history and behavioral data** and expressing creditworthiness as a number. With AI it is faster and more efficient.
- Providers must ensure **privacy, fair assessment, transparency of the basis for decisions, and legal compliance**.
- Insufficient or biased data → wrong results or **unfair disadvantage to certain groups**.

**New services:**
- **Robo-advisor**: proposes investment plans and supports management according to your goals and **risk tolerance**, sometimes automatically.
- **Fraud detection**: AI analyzes transactions to detect fraud and **money laundering**.
- They are convenient, but watch data management, privacy and multiple debts.`,
      `**AI startup**: develops AI products/services and aims for rapid growth. Sometimes it uses other companies' AI models instead of developing its own.

**Two common revenue approaches:**
- **SaaS (Software as a Service)**: software used **as a cloud service over the internet** instead of buying and installing it. Pricing encourages continued use: **monthly/annual subscriptions, usage-based, freemium, enterprise contracts**.
- **Data monetization**: using customers' behavioral data and usage histories as valuable resources and turning them into revenue (recommendations, demand forecasting, inventory management).
  - ⚠️ **Profit or service improvement alone does not justify** using personal data.

**Conditions for responsible use of personal data (7):**
1. A **clear and lawful purpose**.
2. Lawful, valid **consent** when necessary.
3. Collect **only the data needed** for the purpose.
4. Appropriate **security measures**.
5. **Limited retention** period.
6. **Clearly inform users** how data is collected, used and shared.
7. **Respect users' rights** and be accountable.
- Even if it earns money, use may be **not permitted** if it is unfair, unexpected by users, insecure, or unrelated to the purpose.`,
    ],
    defs: [
      'Technology that recognizes patterns, predicts and generates content', 'Forecasting outcomes from data', 'Sorting information into categories', 'Information that helps people decide', 'Creating new content',
      'Learning patterns from data', 'AI that creates text, images, audio and code', 'Plausible but wrong content', 'Finance + technology', 'Use goods now, pay later', 'Turning data into a creditworthiness score',
      'Proposes investment plans by goals and risk tolerance', 'Analyzing transactions to catch fraud and money laundering', 'Hiding the source of illegal money', 'Develops AI services and aims for rapid growth',
      'Software used as a cloud service', 'Using customer data as a source of revenue', "The user's lawful permission", 'Protection of personal data',
    ],
    tricks: [
      'Four AI functions: **"predict – classify – support decisions – generate"** (P-C-D-G).',
      'BNPL: **total = (installment × number of installments) + fees**. Compare it with the cash price!',
      '**SaaS = Software as a Service** = **you do not buy the program, you subscribe to it**.',
      'App permissions question: ask **"Is this permission needed for the app\'s function?"** If not → **unnecessary**.',
      'AI **does not bear responsibility** — humans do (a repeated sentence).',
      'Never enter into AI: **accounts, cards, PIN, OTP, ID, secrets, other people\'s data**.',
    ],
    examples: [
      { title: 'Book question (e): BNPL', steps: ['Installments = 12 × 1,100 = 13,200', '+ fee 600 = 13,800 EGP', 'Difference from cash = 13,800 − 12,000 = 1,800 EGP (15% more)'] },
      { title: 'Book question (f): the diet app', steps: ['Needed: height and weight (to calculate calories) + pedometer (to calculate activity)', 'Not needed: location and address book (unrelated to calorie calculation)', 'Others affected: **the people in the address book** (friends and family)', 'The company: stop collecting unnecessary data, delete what was collected, and inform users'] },
    ],
    mistakes: [
      'Judging BNPL by the monthly payment only ❌.',
      'Saying AI understands like humans or bears responsibility ❌.',
      'Thinking "profit" justifies using personal data ❌.',
    ],
    why: ['Hallucination.', 'ML.', '5,500 + 200.', 'SaaS.', 'Robo-advisor.', 'Sensitive data.', 'Only what is necessary.', 'Humans.'],
  },
  22: {
    overview: 'How AI changes work and society (automation, routine vs creative tasks, job transformation), social issues (AI bias and accountability), AI literacy and its three pillars (identifying – protecting – using effectively), and your personal strategy in the age of AI.',
    objectives: [
      'Distinguish routine from creative tasks and explain job transformation',
      'Explain AI bias and accountability',
      'Explain the three pillars of AI literacy (deepfakes – fact-checking – data privacy – prompts)',
      'Know human strengths, lifelong learning and the skill portfolio',
    ],
    sections: [
      `**Automation**: machines and AI systems perform or support tasks humans used to do.

- **Routine tasks**: fixed, repeated procedures (calculations, data aggregation, image classification) → **easy** for AI to automate, but humans must check **quality, fairness and safety**.
- **Creative tasks**: need creativity and flexibility (talking to someone with care for their feelings, teaching suited to the situation, new product ideas) → **hard** for AI to replace completely; humans make the final decision and take responsibility.

**Automation that has already begun:**
- **Finance**: AI supports deciding whether to approve loans.
- **Healthcare**: AI marks areas on X-rays that may show signs of disease.

**Job transformation**: AI usually **does not replace the whole job**; it changes the **tasks and responsibilities** within it. Demand for workers may fall in some jobs, and new jobs appear (developing AI and creating services with it).
→ We need skills for **developing and using AI** + human skills: **judgment, creativity and interpersonal skills**.

**Social issues:**
- **AI bias**: caused by bias in the training data.
- **Privacy** and personal information.
- **Accountability**: AI cannot take responsibility; we must decide **who is responsible** when problems arise.`,
      `**AI literacy**: the ability to understand how AI works and use it appropriately, considering benefits and risks. It has **3 pillars**:

**(1) Identifying inaccurate information:**
- **Hallucination**: plausible but wrong information.
- **Deepfake**: a **fake video, audio or image of a real person** made with AI to look as if they said or did something.
- **Fake news**: untrue information spreading as if it were true.
- Solution: **fact-checking** — sources, accuracy of numbers, assumptions, evidence, missing information, bias. For videos and audio: check the **original source** and compare with reliable information.

**(2) Protecting important information:**
- What you enter may be **stored or used to train** AI.
- For every kind of information (yours, other people's, your school's/organization's), think about when, where, by whom and how it may be used, and decide from a **data privacy** perspective.
- **Never enter**: sensitive personal information, others' information without permission, or confidential school/organization information.

**(3) Using AI effectively with human judgment and responsibility:**
- **Prompts**: the instructions or questions you give AI.
- **Prompt engineering**: writing prompts that clearly state the **purpose, conditions and assumptions** to get the desired result.
- AI literacy is not just "knowing how to use it"; it means **evaluating outputs and deciding to accept, revise or reject them** while keeping your own judgment and responsibility.`,
      `**AI strengths and human strengths:**
- AI may beat humans in **speed and accuracy** on **routine tasks**.
- Humans remain central in:
  - **Empathy**: understanding others' feelings and responding with care.
  - **Ethical judgment**: deciding what should be valued and how to act as a member of society.
  - **Creativity**: producing new ideas or value.

**Education in the age of AI:** knowledge and technology change quickly → do not rely only on what you learned once.
- **Lifelong learning**: keep learning throughout life, even after formal education.
- **Skill portfolio**: combining **several skills** instead of relying on one → a unique set of strengths.

**Financial literacy × AI literacy** = a "tool for the future":
- **AI** collects and organizes economic and financial information and data.
- **Financial literacy** interprets the information and identifies suitable options.
- **Human strengths** (empathy + ethical judgment + creativity) make the right choice.`,
    ],
    defs: [
      'Machines and systems doing or supporting human tasks', 'Repeated fixed procedures – easy to automate', 'Need creativity and flexibility – hard to replace', 'Tasks change inside a job instead of the job disappearing',
      'Caused by biased training data', 'Deciding who is responsible when problems happen', 'Understanding AI and using it appropriately', 'A fake video, audio or image of a real person', 'Untrue information spreading as true',
      'Checking sources, numbers and evidence', 'Protecting information before giving it to AI', 'Instructions written for AI', 'Writing clear prompts with purpose and conditions', "Understanding others' feelings and responding with care",
      'Deciding what to value and how to act', 'Producing new ideas or value', 'Learning throughout life', 'Combining several skills',
    ],
    tricks: [
      'AI literacy pillars: **"identify – protect – use"**.',
      'Human strengths: **E-E-C** = **E**mpathy – **E**thical judgment – **C**reativity.',
      'AI usually **does not cancel** a job → **job transformation** (it changes the tasks).',
      "Suspicious investment message + AI summary: the AI **repeated the claims** without checking them! The math (5,000 × 20% = 1,000 → 6,000) is correct, but it is **not proof that the investment is real**.",
      'The right option in question (j): **do not transfer immediately**; keep the money (liquidity) and **seek advice from a public authority or a registered professional**.',
    ],
    examples: [
      { title: 'Book questions (g–j): the investment message and the AI summary', steps: [
        '(g) Warning signs: "approved" without proof, "guaranteed 20%" (no guarantees), "no possibility of loss" (no risk-free investment), "only today / immediately" (urgency), "designated account" (unknown account)',
        '(h) Verification: approval → the official regulator\'s website (FRA/CBE). Sender → official register of licensed companies and their official contacts. The guaranteed 20% → compare with realistic returns; any "guarantee" is a scam sign',
        '(i) Math: 5,000 × 0.20 = 1,000 → total 6,000. Correct, but it only shows "if the promise were true"; it does not prove the promise is real or the sender is reliable',
        '(j) Best action: do not transfer, keep liquidity, and ask a public authority or a registered professional',
      ] },
    ],
    mistakes: [
      'Saying AI will replace all jobs ❌.',
      'Trusting an AI summary as if it verified the information ❌.',
      'Thinking AI literacy = only writing prompts ❌.',
    ],
    why: ['Routine.', 'Job transformation.', 'Deepfake.', 'Identify – protect – use.', 'Prompt engineering.', 'Empathy / ethical judgment / creativity.', 'Lifelong learning.', 'Human accountability.'],
  },
}
