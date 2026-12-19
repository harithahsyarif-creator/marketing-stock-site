const QUESTIONS = [
  { q: 'What does CAC stand for in marketing?', o: ['Customer Acquisition Cost', 'Central Advertising Campaign', 'Consumer Audience Count', 'Cost After Conversion'], a: 0, e: 'CAC is the average cost of winning one new customer.' },
  { q: 'Which funnel stage is when people first discover your brand?', o: ['Loyalty', 'Awareness', 'Decision', 'Interest'], a: 1, e: 'Awareness is the top of the funnel.' },
  { q: 'Click-through rate (CTR) measures what?', o: ['How many people buy after clicking', 'How long people stay on a page', 'The share of people who click after seeing an ad', 'The price of each ad click'], a: 2, e: 'CTR = clicks divided by impressions.' },
  { q: 'The P/E ratio compares a share price to what?', o: ['Earnings per share', 'Total company debt', 'Number of employees', 'Dividend date'], a: 0, e: 'P/E is price divided by earnings per share.' },
  { q: 'What is diversification?', o: ['Buying only one popular stock', 'Spreading money across different investments to reduce risk', 'Selling everything when prices fall', 'Investing only in your own country'], a: 1, e: 'Diversifying lowers the impact of any single investment doing badly.' }
];

const box = document.getElementById('quiz-box');
let idx = 0, score = 0;

function render() {
  if (idx >= QUESTIONS.length) {
    const msg = score === QUESTIONS.length ? 'Perfect score!' : score >= 3 ? 'Nice work!' : 'Keep learning, you will get there.';
    box.innerHTML = `<div class="quiz-progress">Finished</div><div class="quiz-score">${score} / ${QUESTIONS.length}</div><p>${msg}</p><button class="btn quiz-next" id="again">Try again</button>`;
    document.getElementById('again').onclick = () => { idx = 0; score = 0; render(); };
    return;
  }
  const item = QUESTIONS[idx];
  box.innerHTML = `<div class="quiz-progress">Question ${idx + 1} of ${QUESTIONS.length}</div>` +
    `<p class="quiz-q">${item.q}</p><div class="quiz-options"></div><p class="quiz-explain" id="explain"></p>`;
  const wrap = box.querySelector('.quiz-options');
  item.o.forEach((text, n) => {
    const b = document.createElement('button');
    b.className = 'opt';
    b.textContent = text;
    b.onclick = () => answer(n, wrap);
    wrap.appendChild(b);
  });
}

function answer(n, wrap) {
  const item = QUESTIONS[idx];
  [...wrap.children].forEach((b, i) => {
    b.disabled = true;
    if (i === item.a) b.classList.add('correct');
    else if (i === n) b.classList.add('wrong');
  });
  if (n === item.a) score++;
  document.getElementById('explain').textContent = (n === item.a ? 'Correct! ' : 'Not quite. ') + item.e;
  const next = document.createElement('button');
  next.className = 'btn quiz-next';
  next.textContent = idx === QUESTIONS.length - 1 ? 'See score' : 'Next question';
  next.onclick = () => { idx++; render(); };
  box.appendChild(next);
}

render();
