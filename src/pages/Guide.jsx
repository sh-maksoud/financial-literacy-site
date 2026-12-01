import Rich from '../components/Rich.jsx'
import SpeakBtn from '../components/SpeakBtn.jsx'
import { B, ArBlock } from '../lang.jsx'

const verbs = [
  ['Explain', 'اشرح', 'Give the definition + the reason or effect. Start with: "X is … because …"', 'اكتب التعريف + السبب أو الأثر'],
  ['Explain the difference between A and B', 'اشرح الفرق', 'One sentence for A and one for B, linked with while / whereas', 'جملة لـ A وجملة لـ B'],
  ['Identify', 'حدد', 'A short, direct answer (a name or a word)', 'إجابة قصيرة ومباشرة'],
  ['State / Name', 'اذكر / سمِّ', 'List the points without long explanation', 'عدّد من غير شرح طويل'],
  ['List', 'اذكر قائمة', 'Ordered points', 'نقاط مرتبة'],
  ['Give an example', 'أعط مثالاً', 'For example, …', 'مثال واضح'],
  ['Calculate', 'احسب', 'Formula → substitute the numbers → result with its unit', 'القانون ← التعويض ← الناتج بالوحدة'],
  ['Compare', 'قارن', 'At least two points on the same criterion: A is higher/lower than B', 'نقطتين على الأقل بنفس المعيار'],
  ['Propose / Suggest', 'اقترح', 'A suggestion + the reason: "I propose … because …"', 'اقتراح + السبب'],
  ['Write your own opinion', 'اكتب رأيك', 'I think … because … For example …', 'رأيك + السبب + مثال'],
]

const templates = [
  ['Definition', 'X is a system / situation / method in which ...'],
  ['Difference', 'A means ..., while B means ...'],
  ['Cause → effect', 'If ... increases, ... tends to rise, because ...'],
  ['Benefit & risk', 'One benefit is ... . On the other hand, one risk is ...'],
  ['Calculation', 'BEP = Fixed costs ÷ (Price − Variable cost) = 6,000 ÷ 30 = 200 units'],
  ['Opinion', 'I think ... because ... . For example, ... . Therefore, ...'],
]

const plan = `**Study plan for each lesson (about 60–90 minutes):**
1. **Read & listen to the lesson in the Textbook** (📗) – tap any word you don't know.
2. **Read the Explanation tab** (📖) in order; switch Arabic ON only when you need it.
3. **Learn the Key Terms** (🔤): hide the Arabic and try to remember it, then the other way round.
4. **Read the Tips & Mistakes** (💡) – they make the difference in your mark.
5. **Solve the Worked Examples yourself** (🧮), revealing the steps one by one.
6. **Answer the Book Questions** (✍️): write your answer first, then compare with the model answer and rate yourself.
7. **Self-Test** (🎯): if you score below 70%, go back to the parts you got wrong.
8. **Do that week's Assessment** (📒) and check every answer.

**Weekly review:**
- 10 minutes of **Flashcards** every day (focus on "not yet learned").
- End of the week: a **Practice Exam** on the whole unit.
- Before the exam: the **Formula Sheet** + the **Calculators** to check your solutions.

**Studying on your own, without a teacher:**
- Don't understand an English sentence? Tap the words in the **Textbook** reader, or search the **Glossary**.
- A problem won't work out? Open its **Calculator**, enter the numbers and follow the steps.
- Explain the lesson out loud: if you can explain it to someone in two minutes, you understand it.
- Use **My Progress** to see which lessons need more review.`

const planAr = `**خطة المذاكرة لكل درس (حوالي 60–90 دقيقة):**
1. **اقرأ واسمع الدرس في نص الكتاب** (📗) واضغط على أي كلمة مش عارفها.
2. **اقرأ الشرح** (📖) بالترتيب، وشغّل العربي بس لما تحتاجه.
3. **ذاكر المصطلحات** (🔤): غطي العربي وحاول تفتكره، وبعدين العكس.
4. **اقرأ التريكات والأخطاء الشائعة** (💡) — دي اللي بتفرق في الدرجة.
5. **حل الأمثلة بنفسك** (🧮) واكشف الخطوات واحدة واحدة.
6. **جاوب أسئلة الكتاب** (✍️): اكتب إجابتك الأول، وبعدين قارنها بالإجابة النموذجية.
7. **اختبر نفسك** (🎯): لو أقل من 70% ارجع للأجزاء اللي غلطت فيها.
8. **حل تقييم الأسبوع** (📒) وصحّح كل إجابة.

**المراجعة الأسبوعية:** 10 دقايق بطاقات كل يوم، وامتحان تجريبي آخر الأسبوع، وقبل الامتحان ورقة القوانين والحاسبات.

**إزاي تذاكر لوحدك:** اضغط على الكلمات في نص الكتاب أو دوّر في القاموس، واستخدم الحاسبة لو المسألة مش طالعة، واشرح الدرس بصوت عالي، وتابع تقدمك.`

export default function Guide() {
  return (
    <div>
      <h1>🧭 Self-Study Guide<B en="" ar="دليل المذاكرة الذاتية" inline /></h1>
      <div className="card">
        <Rich text={plan} />
        <ArBlock><Rich text={planAr} /></ArBlock>
      </div>

      <div className="card">
        <h3><B en="🔑 Command words — know what the question wants" ar="كلمات الأسئلة — اعرف السؤال عايز إيه" inline /></h3>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Command word</th><th>How to answer</th><th lang="ar">بالعربي</th></tr></thead>
            <tbody>
              {verbs.map(([e, a, h, hAr]) => (
                <tr key={e}>
                  <td><b>{e}</b> <SpeakBtn text={e} /></td>
                  <td>{h}</td>
                  <td lang="ar" dir="rtl"><b>{a}</b> – {hAr}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <h3><B en="✍️ Ready-made answer templates" ar="قوالب جاهزة لكتابة الإجابة" inline /></h3>
        <div className="templates">
          {templates.map(([t, s]) => (
            <div key={t} className="tpl">
              <small>{t}</small>
              <code>{s}</code>
            </div>
          ))}
        </div>
      </div>

      <div className="card tricks">
        <h3><B en="🧠 Linking words that improve your answer" ar="كلمات ربط بتحسّن إجابتك" inline /></h3>
        <p className="en">because · therefore · as a result · however · on the other hand · for example · such as · while · whereas · in addition · this means that</p>
        <p>
          <B en="💡 Words like always, never, guaranteed, no risk are rarely correct in this subject — the whole course says “may” and “depends on”."
            ar="كلمات زي always وnever وguaranteed وno risk نادراً ما تكون صح في المادة دي — المادة كلها بتقول ممكن وبيعتمد على." />
        </p>
      </div>
    </div>
  )
}
