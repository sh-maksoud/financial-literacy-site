// Weekly Assessments – First Term 2026-2027 (questions + answers, weeks 1–10)
// Weeks 1–4: assessOfficialW1to6.js · Weeks 5–10: assessOfficialW5to10.js (worded exactly as in the solutions file)
import { weeks1to6 } from './assessOfficialW1to6.js'
import { weeks5to10 } from './assessOfficialW5to10.js'

export const official = {
  id: 'official',
  title: 'Weekly Assessments (First Term 2026–2027)',
  titleAr: 'التقييمات الأسبوعية بالحل (الترم الأول 2026–2027)',
  note: 'Weeks 1–10: full questions with answers. Week 10 contains suggested practice questions.',
  noteAr: 'الأسابيع 1–10: الأسئلة كاملة بالإجابات. الأسبوع العاشر أسئلة مقترحة للتدريب.',
  keys: [],
  full: [...weeks1to6.filter((w) => w.n <= 4), ...weeks5to10],
}
