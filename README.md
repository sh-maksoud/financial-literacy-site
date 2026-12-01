# 💰 Financial Literacy – Study, Listen & Practise

A React + Vite + CSS website for **Financial Literacy – Second Year Baccalaureate (Part 1)**, built so a student can study the whole course independently. The interface and all content are in **English**; one button in the top bar (**Arabic: ON/OFF**) shows the Arabic translation under every part.

## What's inside
- **📗 The Textbook (read & listen)** – the full text of all 69 content pages, page by page and lesson by lesson
  - ▶ Read aloud / ⏸ Pause / ▶ Resume / ⏹ Stop, start from any paragraph, continue automatically to the next page
  - Reads sentence by sentence so no word is skipped (tables included); the current word is highlighted
  - Choose the voice (only natural English voices – novelty/comic voices are hidden) and the speed
  - Tap any word → a short popup with its Arabic meaning in this context (or the key term it belongs to); select several words to translate a phrase
  - Arabic translation for every paragraph (all at once or one paragraph at a time) and the original page image side by side
- **🎬 Unit Films** – one narrated, animated film per unit in two modes: *Complete lessons* (every part of the textbook, then key terms, a worked example and points to remember) and *Quick summary*, with play/pause/stop, chapter menu, voice and speed choice, full screen and the Arabic explanation beside each scene
- **22 lessons in 6 units** – the full lesson text from the textbook (with audio, translation and tap-a-word meanings), explanation, key terms, tips & common mistakes, worked examples, every **Try** question with a model answer, and a self-test
- **🛠️ Model projects** – complete sample solutions for the four activity lessons (8, 12, 16, 20)
- **🧾 Mock Exams** – 4 comprehensive timed mock exams (40 questions, 50 min) + one test per unit, with a question grid, flags, auto-submit, a report by unit, review of every mistake, and "Retry my mistakes"
- **🔍 Search** – search the whole site (lessons, terms, formulas, textbook, all questions) in English or Arabic
- **📒 Weekly Assessments** – the official weekly assessments, weeks 1–10, every question solved and checkable (MCQ, True/False, short answer)
- **📘 Review & Extra Questions** – extra review questions for weeks 1–9 with model answers and vocabulary
- Glossary, flashcards, 12 interactive calculators, printable formula sheet, practice exams, study guide, progress tracking, dark mode, mobile friendly

## Put it online
Drag the `ready-to-open/` folder onto https://app.netlify.com/drop – you get a link to share with the students. (The site needs an internet connection; there is no offline mode.)

## Run
```bash
npm install
npm run dev      # development (usually http://localhost:5173)
npm run build    # production build in dist/
npm run preview  # preview the production build
```

The site uses hash routing and `base: './'`, so the `dist/` folder works on GitHub Pages, Netlify, Vercel or any static host.

**No install needed:** the `ready-to-open/` folder is a pre-built copy – open `ready-to-open/index.html` in Chrome or Edge.

## Notes
- Every 🔊 button turns into ⏹ while it is reading – press it again to stop.
- Reading aloud uses the voices installed on the device (Web Speech API). Microsoft Edge offers the most natural "Online (Natural)" voices; on Chrome, the "Google US English / UK English" voices work well.
- Progress, the chosen voice, speed and the Arabic switch are saved in the browser.
- Page images live in `public/pages/`.
