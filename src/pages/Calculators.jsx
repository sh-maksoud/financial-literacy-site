import { useState } from 'react'
import { fmt } from '../utils.js'
import { B } from '../lang.jsx'

// حقل إدخال رقمي
function Num({ label, value, onChange, suffix }) {
  return (
    <label className="field">
      <span>{label}</span>
      <div className="inp">
        <input type="number" inputMode="decimal" value={value} onChange={(e) => onChange(e.target.value)} />
        {suffix && <em>{suffix}</em>}
      </div>
    </label>
  )
}
const n = (v) => parseFloat(v)

function Calc({ title, titleAr, lesson, children, steps, result }) {
  return (
    <div className="card calc">
      <h3>{title}<B en="" ar={titleAr} inline /> <span className="chip">Lesson {lesson}</span></h3>
      <div className="fields">{children}</div>
      <div className="calc-out">
        <div className="calc-steps" dir="ltr">{steps.map((s, k) => <div key={k}>{s}</div>)}</div>
        <div className="result">{result}</div>
      </div>
    </div>
  )
}

function PercentChange() {
  const [a, setA] = useState('10000'), [b, setB] = useState('10800')
  const [pa, setPa] = useState('8000'), [pb, setPb] = useState('9000')
  const inc = ((n(b) - n(a)) / n(a)) * 100
  const pr = ((n(pb) - n(pa)) / n(pa)) * 100
  return (
    <Calc
      title="📊 Percentage change & purchasing power" titleAr="نسبة التغير والقوة الشرائية"
      lesson={7}
      steps={[
        `Income change = (${b} − ${a}) ÷ ${a} × 100 = ${fmt(inc)}%`,
        `Price change = (${pb} − ${pa}) ÷ ${pa} × 100 = ${fmt(pr)}%`,
      ]}
      result={
        Number.isFinite(inc) && Number.isFinite(pr)
          ? inc > pr
            ? '✅ Income rose by a bigger percentage than prices → purchasing power improved (real wage rose)'
            : inc < pr
              ? '❌ Prices rose by a bigger percentage → purchasing power fell (real wage fell)'
              : '➖ Same percentage → purchasing power roughly unchanged'
          : '—'
      }
    >
      <Num label="Old income" value={a} onChange={setA} suffix="EGP" />
      <Num label="New income" value={b} onChange={setB} suffix="EGP" />
      <Num label="Old prices / cost" value={pa} onChange={setPa} suffix="EGP" />
      <Num label="New prices / cost" value={pb} onChange={setPb} suffix="EGP" />
    </Calc>
  )
}

function Interest() {
  const [p, setP] = useState('1000'), [r, setR] = useState('5'), [y, setY] = useState('15')
  const simple = n(p) * (1 + (n(r) / 100) * n(y))
  const comp = n(p) * Math.pow(1 + n(r) / 100, n(y))
  const years = Math.min(Math.max(parseInt(y) || 0, 0), 40)
  return (
    <Calc
      title="🏦 Simple & compound interest + Rule of 72" titleAr="الفائدة البسيطة والمركبة وقاعدة 72"
      lesson={10}
      steps={[
        `Simple: ${p} × (1 + ${r}% × ${y}) = ${fmt(simple)}`,
        `Compound: ${p} × (1 + ${r}%)^${y} = ${fmt(comp)}`,
        `Difference = ${fmt(comp - simple)}`,
        `Rule of 72: 72 ÷ ${r} ≈ ${fmt(72 / n(r), 1)} years to double`,
      ]}
      result={
        <div>
          <div className="mini-chart">
            {Array.from({ length: years + 1 }, (_, k) => {
              const s = n(p) * (1 + (n(r) / 100) * k)
              const c = n(p) * Math.pow(1 + n(r) / 100, k)
              const max = comp || 1
              return (
                <div className="col" key={k} title={`Year ${k}: S ${fmt(s, 0)} / C ${fmt(c, 0)}`}>
                  <i className="c" style={{ height: `${(c / max) * 100}%` }} />
                  <i className="s" style={{ height: `${(s / max) * 100}%` }} />
                </div>
              )
            })}
          </div>
          <p className="legend"><span className="s" /> Simple <span className="c" /> Compound (snowball ❄️)</p>
        </div>
      }
    >
      <Num label="Principal" value={p} onChange={setP} suffix="EGP" />
      <Num label="Annual interest rate" value={r} onChange={setR} suffix="%" />
      <Num label="Number of years" value={y} onChange={setY} suffix="years" />
    </Calc>
  )
}

function BreakEven() {
  const [f, setF] = useState('6000'), [pr, setPr] = useState('80'), [v, setV] = useState('50'), [q, setQ] = useState('250')
  const m = n(pr) - n(v)
  const bep = n(f) / m
  const profit = n(q) * m - n(f)
  return (
    <Calc
      title="⚖️ Break-even point" titleAr="نقطة التعادل"
      lesson={15}
      steps={[
        `Contribution per unit = ${pr} − ${v} = ${fmt(m)}`,
        `BEP = ${f} ÷ ${fmt(m)} = ${fmt(bep)} units`,
        `If sales = ${q} units → profit = ${q} × ${fmt(m)} − ${f} = ${fmt(profit)}`,
      ]}
      result={m <= 0 ? '⚠️ The price must be higher than the variable cost' : profit >= 0 ? `✅ ${q} units is above break-even → profit ${fmt(profit)} EGP` : `❌ ${q} units is below break-even → loss ${fmt(-profit)} EGP`}
    >
      <Num label="Fixed costs" value={f} onChange={setF} suffix="EGP" />
      <Num label="Selling price per unit" value={pr} onChange={setPr} suffix="EGP" />
      <Num label="Variable cost per unit" value={v} onChange={setV} suffix="EGP" />
      <Num label="Units sold (to test)" value={q} onChange={setQ} />
    </Calc>
  )
}

function Profits() {
  const [s, setS] = useState('100000'), [c1, setC1] = useState('60000'), [c2, setC2] = useState('25000'), [c3, setC3] = useState('5000')
  const g = n(s) - n(c1), o = g - n(c2), net = o - n(c3)
  return (
    <Calc
      title="🪜 Profit ladder & profit margins" titleAr="سلم الأرباح وهامش الربح"
      lesson={15}
      steps={[
        `Gross profit = ${s} − ${c1} = ${fmt(g)}`,
        `Operating profit = ${fmt(g)} − ${c2} = ${fmt(o)}`,
        `Net profit = ${fmt(o)} − ${c3} = ${fmt(net)}`,
        `Net profit margin = ${fmt(net)} ÷ ${s} × 100 = ${fmt((net / n(s)) * 100)}%`,
      ]}
      result={`Gross margin ${fmt((g / n(s)) * 100)}% · Operating margin ${fmt((o / n(s)) * 100)}% · Net margin ${fmt((net / n(s)) * 100)}%`}
    >
      <Num label="Sales" value={s} onChange={setS} />
      <Num label="Cost of preparing the product" value={c1} onChange={setC1} />
      <Num label="Costs to run the business" value={c2} onChange={setC2} />
      <Num label="Interest & taxes" value={c3} onChange={setC3} />
    </Calc>
  )
}

function Valuation() {
  const [price, setPrice] = useState('1200'), [eps, setEps] = useState('100'), [na, setNa] = useState('1000')
  const [np, setNp] = useState('5'), [eq, setEq] = useState('50')
  const per = n(price) / n(eps), pbr = n(price) / n(na), roe = (n(np) / n(eq)) * 100
  return (
    <Calc
      title="🔍 PER · PBR · ROE"
      lesson={19}
      steps={[
        `PER = ${price} ÷ ${eps} = ${fmt(per)}`,
        `PBR = ${price} ÷ ${na} = ${fmt(pbr)}`,
        `ROE = ${np} ÷ ${eq} × 100 = ${fmt(roe)}%`,
      ]}
      result={pbr < 1 ? 'PBR below 1 → the market values the company below its net assets. Remember: never judge by one indicator!' : 'Remember: lower PER/PBR = cheaper, higher ROE = more efficient — but never judge by one indicator.'}
    >
      <Num label="Share price" value={price} onChange={setPrice} suffix="EGP" />
      <Num label="EPS (earnings per share)" value={eps} onChange={setEps} suffix="EGP" />
      <Num label="Net assets per share" value={na} onChange={setNa} suffix="EGP" />
      <Num label="Net profit" value={np} onChange={setNp} suffix="million" />
      <Num label="Equity" value={eq} onChange={setEq} suffix="million" />
    </Calc>
  )
}

function CAC() {
  const [sp, setSp] = useState('1500'), [cu, setCu] = useState('50'), [pp, setPp] = useState('60'), [k, setK] = useState('5')
  const cac = n(sp) / n(cu), val = n(pp) * n(k)
  return (
    <Calc
      title="👥 CAC & estimated customer value" titleAr="تكلفة اكتساب العميل والقيمة المتوقعة"
      lesson={14}
      steps={[`CAC = ${sp} ÷ ${cu} = ${fmt(cac)} EGP`, `Customer value = ${pp} × ${k} = ${fmt(val)} EGP`]}
      result={val > cac ? `✅ Estimated value (${fmt(val)}) is higher than CAC (${fmt(cac)}) — but these are estimates based on assumptions, not a guarantee.` : `⚠️ Estimated value is lower than or equal to CAC — acquiring a customer costs more than the expected profit.`}
    >
      <Num label="Customer-acquisition spending" value={sp} onChange={setSp} suffix="EGP" />
      <Num label="New customers" value={cu} onChange={setCu} />
      <Num label="Average profit per purchase" value={pp} onChange={setPp} suffix="EGP" />
      <Num label="Expected number of purchases" value={k} onChange={setK} />
    </Calc>
  )
}

function Budget() {
  const [inc, setInc] = useState('3000')
  const i = n(inc)
  return (
    <Calc
      title="🥧 The 50/30/20 rule" titleAr="قاعدة 50/30/20"
      lesson={9}
      steps={[`Needs = ${inc} × 50% = ${fmt(i * 0.5)}`, `Wants = ${inc} × 30% = ${fmt(i * 0.3)}`, `Savings = ${inc} × 20% = ${fmt(i * 0.2)}`]}
      result={
        <div className="split-bar">
          <span style={{ flex: 50 }} className="a">Needs 50%</span>
          <span style={{ flex: 30 }} className="b">Wants 30%</span>
          <span style={{ flex: 20 }} className="c">Savings 20%</span>
        </div>
      }
    >
      <Num label="Monthly income" value={inc} onChange={setInc} suffix="EGP" />
    </Calc>
  )
}

function Exchange() {
  const [usd, setUsd] = useState('20'), [r1, setR1] = useState('50'), [r2, setR2] = useState('52')
  const a = n(usd) * n(r1), b = n(usd) * n(r2)
  return (
    <Calc
      title="💱 Exchange rate" titleAr="سعر الصرف"
      lesson={3}
      steps={[`Before: ${usd} × ${r1} = ${fmt(a)} EGP`, `After: ${usd} × ${r2} = ${fmt(b)} EGP`, `Change = ${fmt(b - a)} EGP`]}
      result={
        n(r2) > n(r1)
          ? '💵 The dollar got stronger and the pound weaker → people receiving dollars gain; importers paying in dollars pay more'
          : n(r2) < n(r1)
            ? '💪 The pound got stronger → imports are cheaper; people receiving dollars get fewer pounds'
            : 'No change'
      }
    >
      <Num label="Amount in USD" value={usd} onChange={setUsd} suffix="USD" />
      <Num label="Rate before (1 USD =)" value={r1} onChange={setR1} suffix="EGP" />
      <Num label="Rate after (1 USD =)" value={r2} onChange={setR2} suffix="EGP" />
    </Calc>
  )
}

function Multiplier() {
  const [x, setX] = useState('1000'), [m, setM] = useState('80'), [rounds, setRounds] = useState('4')
  const r = n(m) / 100
  const k = Math.min(Math.max(parseInt(rounds) || 1, 1), 15)
  const arr = Array.from({ length: k }, (_, i) => n(x) * Math.pow(r, i))
  const sum = arr.reduce((s, v) => s + v, 0)
  return (
    <Calc
      title="🔁 The multiplier effect" titleAr="أثر المضاعف"
      lesson={6}
      steps={[...arr.map((v, i) => `Round ${i + 1}: ${fmt(v)}`), `Partial total = ${fmt(sum)}`, `Full chain ≈ ${x} ÷ (1 − ${r}) = ${fmt(n(x) / (1 - r))}`]}
      result="Each round = previous round × spending ratio. The real effect is smaller because of taxes and imports."
    >
      <Num label="First spending" value={x} onChange={setX} suffix="EGP" />
      <Num label="Spending ratio" value={m} onChange={setM} suffix="%" />
      <Num label="Number of rounds" value={rounds} onChange={setRounds} />
    </Calc>
  )
}

function BNPL() {
  const [cash, setCash] = useState('12000'), [inst, setInst] = useState('1100'), [cnt, setCnt] = useState('12'), [fee, setFee] = useState('600')
  const total = n(inst) * n(cnt) + n(fee)
  return (
    <Calc
      title="🛍️ The real cost of BNPL / instalments" titleAr="التكلفة الحقيقية للتقسيط"
      lesson={21}
      steps={[`Total = ${inst} × ${cnt} + ${fee} = ${fmt(total)} EGP`, `Extra over cash price = ${fmt(total - n(cash))} EGP (${fmt(((total - n(cash)) / n(cash)) * 100)}%)`]}
      result="Don't judge by the monthly payment! Compare the total with the cash price and check fees, late penalties and eligibility."
    >
      <Num label="Cash price" value={cash} onChange={setCash} suffix="EGP" />
      <Num label="Monthly payment" value={inst} onChange={setInst} suffix="EGP" />
      <Num label="Number of payments" value={cnt} onChange={setCnt} />
      <Num label="Extra fees" value={fee} onChange={setFee} suffix="EGP" />
    </Calc>
  )
}

function Zakat() {
  const [money, setMoney] = useState('200000'), [gold, setGold] = useState('4000'), [crop, setCrop] = useState('40000'), [irr, setIrr] = useState('art')
  const nisab = 85 * n(gold)
  const zm = n(money) >= nisab ? n(money) * 0.025 : 0
  const rate = irr === 'nat' ? 0.1 : 0.05
  return (
    <Calc
      title="🌙 Zakat calculator (for learning)" titleAr="حاسبة الزكاة (تعليمية)"
      lesson={4}
      steps={[
        `Nisab ≈ 85 g × ${gold} = ${fmt(nisab)} EGP`,
        n(money) >= nisab ? `Money ≥ nisab → ${money} × 2.5% = ${fmt(zm)} EGP` : 'Money < nisab → no zakat',
        `Crops (${irr === 'nat' ? 'natural 10%' : 'artificial 5%'}) → ${crop} × ${rate * 100}% = ${fmt(n(crop) * rate)} EGP`,
      ]}
      result="⚠️ For learning only: one Hijri year must pass on the wealth, and individual cases should be referred to a qualified scholar."
    >
      <Num label="Savings held for one Hijri year" value={money} onChange={setMoney} suffix="EGP" />
      <Num label="Price of 1 gram of gold" value={gold} onChange={setGold} suffix="EGP" />
      <Num label="Value of the harvest" value={crop} onChange={setCrop} suffix="EGP" />
      <label className="field">
        <span>Irrigation</span>
        <select value={irr} onChange={(e) => setIrr(e.target.value)}>
          <option value="nat">Natural (10%)</option>
          <option value="art">Artificial (5%)</option>
        </select>
      </label>
    </Calc>
  )
}

function Growth() {
  const [a, setA] = useState('100'), [b, setB] = useState('105')
  return (
    <Calc
      title="📈 Economic growth rate" titleAr="معدل النمو الاقتصادي"
      lesson={3}
      steps={[`Growth = (${b} − ${a}) ÷ ${a} × 100 = ${fmt(((n(b) - n(a)) / n(a)) * 100)}%`]}
      result="Use real GDP, because it removes the effect of price changes."
    >
      <Num label="Real GDP last year" value={a} onChange={setA} />
      <Num label="Real GDP this year" value={b} onChange={setB} />
    </Calc>
  )
}

export default function Calculators() {
  return (
    <div>
      <h1>🧮 Interactive Calculators</h1>
      <p className="muted">Change the numbers and see the solution step by step, the same way as the textbook. Use them to check your own answers.</p>
      <div className="calc-grid">
        <Growth />
        <Exchange />
        <Multiplier />
        <PercentChange />
        <Budget />
        <Interest />
        <CAC />
        <BreakEven />
        <Profits />
        <Valuation />
        <BNPL />
        <Zakat />
      </div>
    </div>
  )
}
