// English layer – Unit 1 (keyed by lesson id). Arrays follow the same order as the Arabic data.
export const en1 = {
  1: {
    overview: 'This lesson answers three questions: Why did people invent money? What are its functions? How do we pay today (electronic money, mobile wallets, the central bank, digital currencies)? Keep in mind that the key word of the whole lesson is **Trust**.',
    objectives: [
      'Explain the problems of barter and why money developed',
      'Distinguish between convertible banknotes and fiat money',
      'Identify the function of money in any situation (unit of account / medium of exchange / store of value)',
      'Distinguish between electronic money, CBDC and crypto-assets',
    ],
    sections: [
      `**Barter** means exchanging something you have for something another person has, without money (e.g. rice for wheat).

**Problems of barter** (learn all three):
- It is **difficult to compare the value** of different goods (how many eggs is one kilo of meat worth?).
- A **double coincidence of wants** is required: A must have what B wants, and at the same time B must have what A wants.
- Some goods **cannot be stored** for a long time (for example, food spoils).

That is why **money** developed as a widely accepted means of payment that makes exchange easier.

**How money changed over time:** shells and stones → metal coins → banknotes → electronic money.
- Important: money did **not** develop in the same way or in the same order in every society.`,
      `Smart question: why does a banknote – just a piece of paper – have value?

- **Convertible banknotes**: guaranteed to be exchangeable for a certain amount of gold or silver.
- **Fiat money**: **not** guaranteed to be exchangeable for gold or silver. **Almost all modern banknotes are fiat money.**

So why do we accept them? Because of **trust** in the government and the central bank that issue them. People regard them as "things that have value" and "things that can be used to buy goods".

**Hyperinflation**: the value of money falls rapidly and prices rise sharply. It happens in this order:
- Trust in the government/authority that issues the currency declines
- People stop believing banknotes will keep the same value in the future
- Sellers stop accepting the previous prices → prices rise

Conclusion: we must maintain systems that protect the trust supporting the value of banknotes.`,
      `**1) Unit of Account**: money is a common "ruler" to express and compare prices.
- Book example: 10 kg of rice costs 250 EGP and a ball costs 120 EGP → you can quickly tell that the rice is more expensive.

**2) Medium of Exchange**: money is used to pay for goods and services, making exchange smoother.
- Paying in cash and paying by bank-account deduction are both examples.

**3) Store of Value**: unlike food that spoils, money keeps its value for a relatively long time.
- But this function is **not perfect**: something that cost 100 EGP 20 years ago now costs 120 EGP → the value of 100 EGP has decreased. This is **inflation**.`,
      `**Electronic money**: monetary value **paid in advance** by the user, recorded electronically and used for payment. It is accessed through a card or a mobile wallet.

**Digital payment methods** – paying without handing over cash. Where the funds are held and when payment happens differ by method:
- **Bank account**: the bank manages funds as deposits; the amount is deducted from the available balance. Fees and conditions depend on the account and transaction.
- **Payment card**: a tool to access funds or a **credit line** and make payments. The source of funds and timing depend on the card type.
- **Mobile wallet**: lets users pay with a smartphone (through electronic money, a bank account or a card). Limits, fees and security rules depend on the service.

**Central bank**: a special bank that issues banknotes and adjusts the amount of money in the economy to stabilize the flow of money. In Egypt: the **Central Bank of Egypt (CBE)**.

**Legal tender**: currency issued by the government or central bank and **officially recognized by law** for settling debts.
- Disadvantages of cash: it can be lost or stolen, and inflation reduces what it can buy.`,
      `**CBDC (Central Bank Digital Currency)**: digital money **issued by the central bank** and denominated in the country's currency. It exists only as digital data (no coins or notes). Its legal status and uses depend on the central bank's design and each country's laws.

**Crypto-assets**: digital assets **generally not issued by public authorities**, e.g. Bitcoin and Ethereum.
- They are **not legal tender**.
- Their prices can **fluctuate greatly** (supply, demand and expectations).
- Risks: fraud, loss of access, and limited user protection.

**Financial inclusion**: the idea that everyone should have access to financial services (accounts, transfers). Wallets and e-money that do not need a bank account make this easier, and CBDCs may help depending on their design.`,
    ],
    defs: [
      'Exchanging goods directly without money', 'Each side must have what the other wants', 'A widely accepted means of payment that makes exchange easier',
      'Guaranteed to be exchangeable for a fixed amount of gold or silver', 'Banknotes not backed by gold or silver; value comes from trust', 'Why fiat money is accepted: trust in the government and central bank',
      'Money loses value rapidly and prices rise sharply', 'Expressing and comparing prices', 'Using money to pay', 'Keeping value for future use',
      'A sustained rise in prices that reduces purchasing power', 'Prepaid monetary value recorded electronically', 'A system where a bank manages funds as deposits',
      'A tool to access funds or a credit line and pay', 'A smartphone payment service', 'Issues banknotes, controls money supply, keeps prices stable',
      'Currency recognized by law for settling debts', 'Digital money issued by the central bank in the national currency', 'Digital assets usually not issued by public authorities (e.g. Bitcoin)', 'Access to financial services for everyone',
    ],
    tricks: [
      'Remember the functions as **"U-M-S"**: **U**nit of account – **M**edium of exchange – **S**tore of value.',
      'In "identify the function" questions: **paying/buying** → medium of exchange; **comparing or stating prices** → unit of account; **keeping money for later** → store of value.',
      'Any question about fiat money or "why banknotes have value" → you must write **trust** + **government and central bank**.',
      'Quick difference: CBDC = issued by the **central bank** in the national currency. Crypto = **not** issued by public authorities and **not** legal tender.',
      'Question about a post saying "crypto guaranteed by the government" → always answer: check an **official source** (central bank / regulator); crypto is not legal tender and its price can change greatly.',
    ],
    examples: [
      { title: 'Identify the function of money', steps: ['(i) Paying/buying → Medium of exchange', '(ii) Prices we compare → Unit of account', '(iii) Keeping money for later → Store of value'] },
      { title: 'Savings and inflation', steps: ['The nominal amount is fixed = 1,000 EGP', 'Prices increased → the same amount buys fewer goods', 'Something that cost 100 now costs 120 → 1,000 buys only about 1,000 ÷ 1.2 ≈ 833 at old prices'] },
    ],
    mistakes: [
      'Do not say fiat money has value "because it is backed by gold" ❌ — it is **not** backed; its value comes from trust.',
      'Do not mix up e-money and CBDC: e-money can be issued by service providers, while a CBDC is issued only by the central bank.',
      'Store of value is not a "perfect" function because of inflation — mention this if the question asks.',
    ],
    why: [
      'Inflation is a problem of money itself, not of barter.', 'Almost all modern banknotes are fiat money.', 'Key word: trust.', 'Any payment = medium of exchange.',
      'Comparing prices = unit of account.', 'Inflation reduces the value of money over time.', 'Central Bank Digital Currency.', 'Not legal tender, not central-bank issued, and prices fluctuate.', 'Central Bank of Egypt.', 'Legal tender.',
    ],
  },
  2: {
    overview: 'Finance is simply a "bridge" that moves money from people with surplus funds to people who need funds. This lesson explains direct and indirect finance, financial institutions, the virtuous cycle of the economy, financial inclusion and the Gam\'eya.',
    objectives: [
      'Define finance and distinguish direct from indirect finance',
      'Know the role of each financial institution (commercial bank, central bank, securities, insurance, microfinance, postal services)',
      'Explain the virtuous cycle of the economy and what can stop it',
      'Contrast financial exclusion and inclusion and know the benefits and risks of a Gam\'eya',
    ],
    sections: [
      `**Finance**: a system that transfers funds from people or organizations with **surplus funds** to those who **need funds**. Two types:

**(a) Direct finance**: companies raise funds **directly from investors** by issuing:
- **Stocks**: units of ownership in a company.
- **Bonds**: certificates issued by a government or company to **borrow** money from investors.

**(b) Indirect finance**: a financial institution (bank) collects funds from **depositors** and lends them to companies or individuals.
- Even if a bank buys stocks and bonds with deposits, it is still **indirect**, because depositors did not buy them themselves — the money went through the bank.

**(c) Cost of using funds**: interest, fees, rent, a fixed amount added to the price of goods, or a **share of the profits** paid to the provider of funds. The percentage used to calculate interest is the **interest rate**.

**Crowdfunding**: many people each provide a small amount through the internet to support a project. In Egypt it must follow the applicable laws.`,
      `**Financial institutions** support the flow of funds in society (supplying – managing – transferring). They include banks, non-bank financial institutions and postal service providers.

**(a) Banking sector**
- **Commercial banks**: deposits, withdrawals and payments; they collect from depositors and lend to companies and individuals → move money from surplus to deficit units.
- **Central bank**: issues banknotes, maintains **price stability** and financial-system stability. **Ordinary people cannot deposit money there**; it deals with the government and commercial banks. In Egypt: the CBE, which also supervises banks and payments.

**(b) Non-bank financial institutions**: provide financial services without being banks (under authorization and supervision). In Egypt they are supervised by the **Financial Regulatory Authority (FRA)**.
- **Securities companies**: facilitate buying and selling stocks and bonds and help companies raise funds.
- **Insurance companies**: collect **premiums** from many policyholders and compensate losses from specified risks (accidents, illness). ⚠️ Insurance does **not eliminate** risks; it prepares for their economic losses.
- **Microfinance institutions**: small loans and services for low-income people and those who have difficulty accessing banks → poverty reduction.

**(c) Postal service providers**: in some countries they offer savings, payments, transfers and insurance. In Egypt: **Egypt Post**.`,
      `**Business investment**: spending by companies on factories, machinery and technology to increase future production and profits.

**The virtuous cycle** (learn the order):
1. Increase in **investment and employment**
2. Increase in **wages**
3. Expansion of **consumption**
4. Increase in corporate **profits** and **tax revenue** → funds more investment → and so on.

Finance provides money to those who need to invest, so it keeps money circulating and contributes to **economic growth**.

⚠️ These effects are **not automatic**; they depend on demand, productivity, financing conditions, costs and how the investment is planned. If **demand is weak or costs rise** → profits may not increase → less investment and fewer jobs.`,
      `- **Financial exclusion**: people cannot access financial services because of economic, geographical, social, digital or other factors.
- **Financial inclusion**: the idea that **everyone** should have access to financial services (the opposite of exclusion).

**FinTech**: using digital technology to make financial services (smartphone payments, transfers) more convenient and efficient.
- ✅ Expands access and shortens transaction times.
- ❌ Problems: fees, fraud, data-security risks, service disruptions, and the need for **digital literacy**.

**Gam'eya**: an **informal** Rotating Savings and Credit Association (**ROSCA**) based on **trust**. Members pay a fixed amount regularly and receive the collected amount in turn.
- ✅ Benefit: helps people without access to banks to save and get funds.
- ❌ Risk: because it is informal and depends on trust, some members may not pay, and disputes may arise.`,
    ],
    defs: [
      'Transferring funds from people with surplus to people who need funds', 'A company raises funds directly from investors (stocks/bonds)', 'A financial institution collects deposits and lends them',
      'A unit of ownership in a company', 'A certificate issued to borrow money', 'The cost of using borrowed funds', 'The percentage used to calculate interest',
      'Many people fund a project with small amounts online', 'Organizations that supply, manage and transfer funds', 'Banks for deposits, withdrawals and loans',
      'Provide financial services without being banks', 'Regulates non-bank financial markets in Egypt', 'Facilitate trading of stocks and bonds',
      'Collect premiums and compensate losses from specified risks', 'The amount paid by the insured person', 'Small loans for low-income people',
      'Company spending on factories and equipment to raise production', 'Investment → wages → consumption → profits & taxes → investment',
      'Inability to access financial services', 'Technology that makes financial services easier and more efficient', 'An informal rotating savings association based on trust',
    ],
    tricks: [
      '**Direct = directly from investors** (stocks and bonds). **Indirect = a bank in the middle**. If you see "depositors" → indirect.',
      'Virtuous cycle in one sentence: **"invest → hire → pay wages → people spend → companies profit and the state collects taxes"**.',
      '"Which institution fits the need?": opening an account → commercial bank; protection from accidents/illness → insurance company; payments via the post → postal provider (Egypt Post); authorized non-bank services → non-bank financial institution.',
      'Central vs commercial bank: the central bank **does not take deposits from people**; it issues banknotes, stabilizes prices and supervises banks.',
      "Any Gam'eya question: write **one benefit** (saving for people without bank access) + **one risk** (non-payment/disputes because it is informal).",
      'Insurance **does not eliminate risk** — a common true/false trap!',
    ],
    examples: [
      { title: 'Direct or indirect?', steps: ['The company sold bonds directly to investors → direct finance', "The bank lent depositors' money → indirect finance"] },
    ],
    mistakes: [
      'Saying "insurance prevents accidents" ❌ — it only compensates economic losses.',
      'Saying people open accounts at the central bank ❌.',
      'The virtuous cycle does not happen "automatically" — if asked about factors, mention weak demand / rising costs.',
    ],
    why: [
      'The company receives money directly from investors.', 'There is a bank in the middle.', 'The central bank deals with the government and banks.', 'Insurance does not eliminate risk.',
      'Financial Regulatory Authority.', 'Order: investment → wages → consumption → profits & taxes.', 'An informal ROSCA.', 'Crowdfunding.', 'The other options are advantages.',
    ],
  },
  3: {
    overview: 'The lesson with the most graphs and calculations in Unit 1: supply, demand and equilibrium, market structures, elasticity, economic indicators (GDP – CPI – unemployment – trade balance – exchange rate), economic systems and policies.',
    objectives: [
      'Distinguish micro-, macro- and international economics',
      'Read a supply-and-demand graph and identify equilibrium, excess supply and excess demand',
      'Calculate the economic growth rate and interpret exchange-rate changes',
      'Distinguish fiscal from monetary policy and the economic systems',
    ],
    sections: [
      `- **Microeconomics**: decisions of individuals and firms (supply and demand, competition).
- **Macroeconomics**: the economy as a whole (GDP, inflation, unemployment, fiscal and monetary policy).
- **International economics**: relationships between countries (trade, exchange rates, trade balance).`,
      `**Market**: a system where sellers and buyers meet. It is **not just a physical place**; it is a system in which prices and quantities are determined.

**Supply (S)**: the quantity people want to **sell**. Price falls → supply decreases; price rises → supply increases → the supply curve slopes **upward** ↗.

**Demand (D)**: the quantity people want to **buy**. Price falls → demand increases; price rises → demand decreases → the demand curve slopes **downward** ↘.

**Equilibrium point (E)**: where the curves intersect; quantity demanded = quantity supplied. It gives the **equilibrium price (Pe)** and **equilibrium quantity (Qe)**.

- **Excess supply**: price **above** equilibrium → more supplied than demanded → unsold goods → price tends to **fall**.
- **Excess demand**: price **below** equilibrium → more demanded → **shortage** → price tends to **rise**.
- Rule: other things being equal, prices move to reduce the excess and approach the equilibrium price.

**Demand shifts right** (the product becomes popular: D1 → D2) → **equilibrium price rises and equilibrium quantity rises**.`,
      `- **Perfect competition**: many firms compete freely; firms **follow the market price**.
- **Monopoly**: **one** firm dominates; it has substantial influence over the price.
- **Oligopoly**: **a few** firms dominate; they set prices while considering each other's actions.

**Price elasticity**: how much demand changes when the price changes.
- **Low** for necessities (rice, medicine) — you buy them anyway.
- **High** for goods people can live without (luxuries).`,
      `No single indicator gives the full picture; we must look at several together.

**GDP (Gross Domestic Product)**: the total **value added** from producing goods and services **within a country** over a period.
- **Nominal GDP**: at current prices.
- **Real GDP**: removes the effects of price changes.
- GDP does not show **income distribution** or **quality of life**.

**Economic growth rate** = (this year's real GDP − last year's) ÷ last year's × 100
- Example: 100 → 105 → (105 − 100) ÷ 100 × 100 = **5%**

**CPI (Consumer Price Index)**: measures changes in the prices of goods and services bought by households. **Inflation rate** = the rate at which prices increase.
- Sustained rise = **inflation**; sustained fall = **deflation**.

**Unemployment rate**: the proportion of people who are **willing and able** to work but are not employed. It tends to fall when the economy improves.

**Trade balance**: exports minus imports.
- Exports > imports → **surplus**. Imports > exports → **deficit**.

**Current account**: trade in goods and services + income from/to other countries + current transfers.`,
      `**Foreign exchange rate**: the rate at which one currency can be exchanged for another.

**USD from 50 → 52 EGP:** the dollar became **stronger**, the pound **weaker**.
- An imported product of 20 USD: 20 × 50 = 1,000 EGP → now 20 × 52 = **1,040 EGP**.

**USD from 50 → 48 EGP:** the dollar became **weaker**, the pound **stronger**.
- Same product: 20 × 48 = **960 EGP**.

**Who gains and who loses when the dollar rises?**
- ✅ Exporters paid in dollars and households receiving dollar remittances → they get more pounds.
- ❌ Importers and buyers of dollar-priced products → they pay more pounds.`,
      `**Supply chain**: the journey of a product: raw materials → production → transport → sales → consumer. Because supply chains are **globally interconnected**, a disruption in one area can affect the whole world.

**Economic systems:**
- **Market economy**: prices and production by supply and demand.
- **Planned economy**: the government decides production and prices.
- **Mixed economy**: a market economy with government intervention.
- These are simplified models; in reality countries combine them to different degrees.

An **economic boom** (high activity and growth) is often accompanied by **inflation**, so governments and central banks try to control slowdowns and overheating:
- **Fiscal policy**: the **government** → tools: **spending and taxation**.
- **Monetary policy**: the **central bank** → tools that influence **money, credit conditions and interest rates**.
- Effects are not immediate or certain.`,
    ],
    defs: [
      'Decisions of individuals and firms', 'The economy as a whole', 'Economic relations between countries', 'A system where buyers and sellers meet',
      'The quantity people want to sell', 'The quantity people want to buy', 'Where supply and demand curves intersect', 'The price at equilibrium', 'The quantity traded at equilibrium',
      'Supply exceeds demand (price above equilibrium)', 'Demand exceeds supply (shortage)', 'Many firms follow the market price', 'One firm dominates the market', 'A few firms dominate',
      'How much demand changes when price changes', 'Total value added produced within a country in a period', 'GDP at current prices', 'GDP after removing price effects',
      '% change in real GDP from the previous year', 'Measures changes in prices households pay', 'A sustained fall in prices', 'Share of willing and able people without work',
      'Exports minus imports', 'Exports greater / imports greater', 'Goods, services, income and current transfers', 'The rate to exchange one currency for another',
      'Steps from raw materials to the consumer', 'Prices and production by supply and demand', 'Government decides production and prices', 'Market economy with government intervention',
      'Government uses spending and taxes', 'Central bank influences money, credit and interest rates',
    ],
    tricks: [
      '**S**upply = **S**ellers = upward curve. **D**emand = **D**own = downward curve.',
      'Price **above** equilibrium → **excess supply** → price **falls**. Price **below** equilibrium → **excess demand (shortage)** → price **rises**.',
      'Demand increases (curve shifts right) → **price ↑ and quantity ↑**.',
      '**Fiscal = government (taxes and spending)**. **Monetary = money = central bank (interest and credit)**.',
      'Exchange rate: the EGP number **goes up** (50 → 55) = the pound got **weaker**. Whoever **receives dollars gains**; whoever **pays dollars loses**.',
      'Percentage change is always **(new − old) ÷ old × 100**. Divide by the **old** value, not the new one!',
      'Real = after removing prices. If the question says "excluding the effects of price changes" → real.',
    ],
    examples: [
      { title: 'Economic growth rate', steps: ['Change = 210 − 200 = 10', 'Divide by the old value: 10 ÷ 200 = 0.05', '× 100 = 5%'] },
      { title: 'Exchange rate (book question g)', steps: ['Household: 100 × 50 = 5,000 → 100 × 55 = 5,500 EGP → **benefits**', 'Buyer: 20 × 50 = 1,000 → 20 × 55 = 1,100 EGP → **burden increases**'] },
      { title: 'Comparing years (book question h)', steps: ['A vs B: A has higher growth (4% > 2%) and lower inflation (7% < 12%) → A is better than B', 'Most balanced: C → lowest inflation (6%) and lowest unemployment (8%) with reasonable growth (3%)', 'Limitation: these indicators do not show income distribution or quality of life'] },
    ],
    mistakes: [
      'Dividing by the new value in percentage change ❌.',
      'Mixing up fiscal and monetary policy ❌ — use the trick.',
      'Saying a market is only "a place" ❌ — it is a system.',
      'Saying GDP measures quality of life ❌.',
    ],
    why: [
      'Price rises → supply rises.', 'More is supplied than demanded.', 'A shortage pushes the price up.', 'Oligo = few.', 'We buy necessities even if they get expensive.',
      '(105 − 100) ÷ 100 × 100.', 'Deflation.', 'Imports greater = deficit.', '20 × 48 = 960.', 'Fiscal = government.', 'Mixed.',
    ],
  },
  4: {
    overview: 'This lesson was reviewed and approved by Al-Azhar Al-Sharif. It explains Zakat as a religious duty and a socio-economic system: its conditions, rates, the eight categories of recipients, the difference from Sadaqah, and Islamic finance (Murabaha – Mudarabah – Sukuk).',
    objectives: [
      'Define Zakat and distinguish it from Sadaqah',
      'Learn the conditions and rates of Zakat',
      'List the eight categories of recipients',
      'Explain the economic and social effects of Zakat and the main Islamic-finance concepts',
    ],
    sections: [
      `**Zakat**: one of the **Five Pillars of Islam**. A **mandatory** system in which Muslims who own wealth above a certain level give a portion of it so it can be redistributed in society.
- It is not merely a donation but a **religious obligation**, an act of **purifying wealth**, and it helps achieve **social justice**.
- It reduces poverty and makes the wealthy aware of their **social responsibility**.

**Economic effects:**
- **Encouraging capital use**: wealth is directed not only to savings but also to **investment**.
- **Stimulating economic activity**: recipients' consumption creates **demand**.

**Sadaqah**: a **voluntary** act of charity, different from Zakat. The amount, timing and recipient are **up to the giver**, and it may also be given to non-Muslims.`,
      `**Conditions:**
- Being a **Muslim**
- Reaching the **nisab** (traditionally about **85 grams of gold**)
- Holding the wealth for **one (Hijri) year** — **except crops and fruits, which are due on the day of harvest**
- Full ownership, and the wealth exceeds basic living needs
- These conditions protect basic living assets and ensure a fair burden.

**Types and rates:**
- **Financial assets**: **2.5%** after one Hijri year and reaching the nisab.
- **Gold and silver**: **2.5%** once they reach the nisab.
- **Crops**: **10%** with **natural irrigation** (rain/rivers) and **5%** with **artificial irrigation**.
- **Real estate**: **no Zakat on your residential home**; Zakat is due on **rental income** or property intended for **trade**.
- **Goods and shares**: calculated according to **purpose** (trade or investment) and value.
- Individual cases should be referred to a qualified Islamic scholar.

**Zakat al-Fitr**: paid **before the Eid al-Fitr prayer** to support the poor. Traditionally food; scholars permit its cash equivalent.`,
      `"Zakat expenditures are only for the poor and the needy and for those employed to collect it, and for bringing hearts together, and for freeing captives, and for those in debt, and for the cause of Allah, and for the stranded traveler" [At-Tawbah: 60]

1. **The poor**: cannot meet their basic needs.
2. **The needy**: have some means but not enough.
3. **Zakat administrators**: those who collect and distribute Zakat.
4. **Those whose hearts are to be reconciled**: to soften hearts or strengthen faith.
5. **The freeing of those in bondage**.
6. **The indebted (Al-Gharimun)**: burdened with debts they cannot repay.
7. **In the cause of Allah**.
8. **Stranded travelers**: travelers who cannot return home.`,
      `**Socio-economic functions of Zakat:**
- Reducing **economic inequality**
- Supporting **socially vulnerable people**
- Strengthening **trust within the community**

**Islamic finance**: **riba** (profit from interest on loans) is **prohibited**. Islamic finance links returns to real assets and services or **risk sharing**. The name alone is not enough; the actual contract terms and operation must comply with Sharia.

- **Murabaha**: the institution **buys an asset and resells it to the customer**; the original price + **profit margin** + payment schedule are **disclosed and agreed in advance**.
- **Mudarabah**: one party provides **capital**, the other **manages the business**; profits are shared by an agreed ratio, risks according to the contract (risk sharing).
- **Sukuk**: Sharia-compliant investment certificates **linked to specific assets/activities**; investors receive the **returns of the asset**, not interest on a loan.`,
    ],
    defs: [
      'A mandatory pillar: part of wealth is redistributed', 'A religious duty, not a donation', 'Fair distribution of wealth in society', "The wealthy's sense of duty to society",
      'Voluntary charity', 'Minimum wealth for Zakat (≈ 85 g of gold)', 'Paid before the Eid al-Fitr prayer', 'Crop Zakat 10%', 'Crop Zakat 5%',
      'Zakat is due on it, not on the home you live in', 'Cannot meet basic needs', 'Have some means but not enough', 'Burdened with debts they cannot repay', 'A traveler who cannot get home',
      'The gap between rich and poor', 'Profit from interest on loans – prohibited', 'Buying an asset and reselling it with a disclosed profit', 'One provides capital, one manages; profit shared by ratio', 'Investment certificates linked to real assets',
    ],
    tricks: [
      'Numbers: **2.5** for money and gold, **10** for natural irrigation, **5** for artificial irrigation. Trick: **"rain is free → 10%, pumping costs money → 5%"** (more effort → lower rate).',
      'Conditions with **"M-N-Y"**: **M**uslim – **N**isab – one **Y**ear. + full ownership and above basic needs.',
      'Memorize the verse for the eight categories; the book follows the same order.',
      'Zakat or Sadaqah? **Obligation + rate + conditions** → Zakat. **Your choice, may go to non-Muslims** → Sadaqah.',
      '**Murabaha = sale with a disclosed mark-up**. **Mudarabah = money from one, work from the other**. **Sukuk = asset returns, not interest**.',
      'Crops are the exception to the one-year rule: **day of harvest**.',
    ],
    examples: [
      { title: 'Zakat on money', steps: ['Rate = 2.5% = 0.025', '200,000 × 0.025 = 5,000'] },
      { title: 'Zakat on crops', steps: ['Artificial irrigation → 5%', '40,000 × 0.05 = 2,000'] },
    ],
    mistakes: [
      'Saying Zakat is due on the house you live in ❌.',
      'Mixing up 10% and 5% for crops ❌.',
      'Calling Zakat a "donation" ❌ — it is an obligation.',
    ],
    why: [
      '2.5%.', 'Artificial irrigation = 5%.', '85 grams of gold.', 'Exception: day of harvest.', 'Voluntary, may go to non-Muslims.', 'No Zakat on your residence.', 'Murabaha.', 'Mudarabah.', 'Al-Gharimun.',
    ],
  },
}
