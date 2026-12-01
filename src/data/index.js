import { unit1 } from './unit1.js'
import { unit2 } from './unit2.js'
import { unit3 } from './unit3.js'
import { unit4 } from './unit4.js'
import { unit5 } from './unit5.js'
import { unit6 } from './unit6.js'
import { en1 } from './en1.js'
import { en2 } from './en2.js'
import { en3 } from './en3.js'
import { en4 } from './en4.js'
import { en5 } from './en5.js'
import { en6 } from './en6.js'
import { book1 } from './book1.js'
import { book2 } from './book2.js'
import { book3 } from './book3.js'
import { book4 } from './book4.js'
import { book5 } from './book5.js'
import { book6 } from './book6.js'
export { modelBook } from './assessModel.js'
export { official } from './assessOfficial.js'
export { activities } from './activities.js'

const EN = { ...en1, ...en2, ...en3, ...en4, ...en5, ...en6 }
export const bookPages = [...book1, ...book2, ...book3, ...book4, ...book5, ...book6].sort((a, b) => a.page - b.page)

export const units = [unit1, unit2, unit3, unit4, unit5, unit6]

// قائمة مسطحة بكل الدروس مع رقم الوحدة
export const lessons = units.flatMap((u) =>
  u.lessons.map((l) => ({ ...l, x: EN[l.id] || {}, unitId: u.id, unitAr: u.ar, unitEn: u.en, unitIcon: u.icon })),
)

export const getLesson = (id) => lessons.find((l) => l.id === Number(id))

// قاموس المصطلحات كله
export const glossary = lessons.flatMap((l) =>
  l.terms.map((t, i) => ({ ...t, defEn: l.x.defs?.[i] || '', lessonId: l.id, unitId: l.unitId, lessonAr: l.ar, lessonEn: l.en })),
)

// كل أسئلة الاختيار من متعدد مع مصدرها
export const allQuiz = lessons.flatMap((l) =>
  l.quiz.map((q, i) => ({ ...q, whyEn: l.x.why?.[i] || '', lessonId: l.id, unitId: l.unitId, key: `${l.id}-${i}` })),
)

// ورقة القوانين
export const formulas = [
  { lesson: 3, name: 'Economic Growth Rate', ar: 'معدل النمو الاقتصادي', f: '(Real GDP this year − last year) ÷ last year × 100', ex: '(105 − 100) ÷ 100 × 100 = 5%' },
  { lesson: 3, name: 'Price in EGP of an imported product', ar: 'سعر المنتج المستورد بالجنيه', f: 'USD price × exchange rate', ex: '20 × 52 = 1,040 EGP' },
  { lesson: 6, name: 'Multiplier rounds', ar: 'جولات المضاعف', f: 'Next round = previous round × spending ratio', ex: '1,000 → 800 → 640 → 512 (total 2,952)' },
  { lesson: 6, name: 'Added Value', ar: 'القيمة المضافة', f: 'Selling price − Purchase cost', ex: '500 − 300 = 200 EGP' },
  { lesson: 7, name: 'Percentage change', ar: 'نسبة التغير', f: '(New − Original) ÷ Original × 100', ex: '(10,800 − 10,000) ÷ 10,000 × 100 = 8%' },
  { lesson: 7, name: 'Propensities', ar: 'الميل للاستهلاك والادخار', f: 'Propensity to consume + Propensity to save = 100%', ex: '70% + 30% = 100%' },
  { lesson: 9, name: 'Balance', ar: 'الرصيد', f: 'Income − Expenditure  (+ Surplus / − Deficit)', ex: '500 − 400 = +100 (Surplus)' },
  { lesson: 9, name: '50/30/20 Rule', ar: 'قاعدة 50/30/20', f: 'Needs 50% · Wants 30% · Savings 20%', ex: '3,000 → 1,500 / 900 / 600' },
  { lesson: 10, name: 'Simple Interest', ar: 'الفائدة البسيطة', f: 'Amount = P × (1 + r × n)', ex: '1,000 × (1 + 0.05 × 15) = 1,750' },
  { lesson: 10, name: 'Compound Interest', ar: 'الفائدة المركبة', f: 'Amount = P × (1 + r)ⁿ', ex: '1,000 × 1.05¹⁵ ≈ 2,079' },
  { lesson: 10, name: 'Rule of 72', ar: 'قاعدة 72', f: 'Years to double ≈ 72 ÷ interest rate (%)', ex: '72 ÷ 3 = 24 years' },
  { lesson: 10, name: 'Percentage Increase', ar: 'نسبة الزيادة', f: 'Increase ÷ Initial amount × 100', ex: '750 ÷ 1,000 × 100 = 75%' },
  { lesson: 14, name: 'CAC', ar: 'تكلفة اكتساب العميل', f: 'Total customer-acquisition spending ÷ Number of new customers', ex: '1,200 ÷ 40 = 30 EGP' },
  { lesson: 14, name: 'Estimated Customer Value', ar: 'القيمة المتوقعة للعميل', f: 'Average profit per purchase × Expected number of purchases', ex: '50 × 4 = 200 EGP' },
  { lesson: 14, name: 'Gross profit per unit', ar: 'مجمل الربح للوحدة', f: 'Selling price − Cost of one product', ex: '80 − 50 = 30 EGP' },
  { lesson: 15, name: 'Break-even Point (units)', ar: 'نقطة التعادل', f: 'Fixed costs ÷ (Price per unit − Variable cost per unit)', ex: '6,000 ÷ (80 − 50) = 200 units' },
  { lesson: 15, name: 'Gross Profit', ar: 'مجمل الربح', f: 'Sales − Costs of preparing the product', ex: '100,000 − 60,000 = 40,000' },
  { lesson: 15, name: 'Operating Profit', ar: 'الربح التشغيلي', f: 'Gross profit − Costs to run the business', ex: '40,000 − 25,000 = 15,000' },
  { lesson: 15, name: 'Net Profit', ar: 'صافي الربح', f: 'Operating profit − Interest, taxes, etc.', ex: '15,000 − 5,000 = 10,000' },
  { lesson: 15, name: 'Profit Margin', ar: 'هامش الربح', f: 'Profit ÷ Sales × 100', ex: '10,000 ÷ 100,000 × 100 = 10%' },
  { lesson: 4, name: 'Zakat on money/gold', ar: 'زكاة المال والذهب', f: 'Wealth (above nisab, one Hijri year) × 2.5%', ex: '200,000 × 0.025 = 5,000 EGP' },
  { lesson: 4, name: 'Zakat on crops', ar: 'زكاة الزروع', f: 'Natural irrigation 10% · Artificial irrigation 5%', ex: '40,000 × 5% = 2,000 EGP' },
  { lesson: 18, name: 'Capital Gain', ar: 'الربح الرأسمالي', f: '(Selling price − Purchase price) × Number of shares', ex: '(65 − 50) × 10 = 150 EGP' },
  { lesson: 19, name: 'PER', ar: 'مكرر الربحية', f: 'Stock price ÷ EPS', ex: '1,200 ÷ 100 = 12' },
  { lesson: 19, name: 'PBR', ar: 'مضاعف القيمة الدفترية', f: 'Stock price ÷ Net assets per share', ex: '800 ÷ 1,000 = 0.8' },
  { lesson: 19, name: 'Net Assets', ar: 'صافي الأصول', f: 'Assets − Liabilities', ex: '' },
  { lesson: 19, name: 'ROE', ar: 'العائد على حقوق الملكية', f: 'Net profit ÷ Equity × 100', ex: '5 ÷ 50 × 100 = 10%' },
  { lesson: 21, name: 'BNPL total cost', ar: 'التكلفة الكلية لـ BNPL', f: 'Monthly payment × Number of payments + Fees', ex: '1,100 × 12 + 600 = 13,800 EGP' },
]
