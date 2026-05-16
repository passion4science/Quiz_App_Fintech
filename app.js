/* ── app.js ──────────────────────────────────────────────────────── */

// ── DB helpers (localStorage) ──────────────────────────────────────
const DB_KEY = 'blockchain_quiz_history';

function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem(DB_KEY)) || [];
  } catch {
    return [];
  }
}

function saveRound(scoreObj) {
  const history = loadHistory();
  history.unshift(scoreObj);          // newest first
  localStorage.setItem(DB_KEY, JSON.stringify(history));
}

function clearHistory() {
  localStorage.removeItem(DB_KEY);
}

// ── Utility ────────────────────────────────────────────────────────
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function $(id) { return document.getElementById(id); }

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  $(id).classList.add('active');
}

function formatDate(ts) {
  const d = new Date(ts);
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
       + ' · '
       + d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
}

function medal(pct) {
  if (pct >= 90) return '🏆';
  if (pct >= 75) return '🥇';
  if (pct >= 60) return '🥈';
  if (pct >= 40) return '🥉';
  return '📚';
}

function pctColor(pct) {
  if (pct >= 75) return 'var(--correct)';
  if (pct >= 50) return 'var(--accent)';
  return 'var(--wrong)';
}

// ── Quiz state ──────────────────────────────────────────────────────
let questions = [];
let current   = 0;
let score     = 0;
let answered  = false;

// ── Confirm modal ───────────────────────────────────────────────────
let pendingConfirm = null;

function showModal(message, onConfirm) {
  $('modal-message').textContent = message;
  $('modal-overlay').classList.remove('hidden');
  pendingConfirm = onConfirm;
}

$('modal-cancel').addEventListener('click', () => {
  $('modal-overlay').classList.add('hidden');
  pendingConfirm = null;
});

$('modal-confirm').addEventListener('click', () => {
  $('modal-overlay').classList.add('hidden');
  if (pendingConfirm) pendingConfirm();
  pendingConfirm = null;
});

// ── Welcome screen ──────────────────────────────────────────────────
$('btn-start').addEventListener('click', startQuiz);
$('btn-history').addEventListener('click', openHistory);

// ── Quiz controls ───────────────────────────────────────────────────
$('btn-quit').addEventListener('click', () => {
  showModal('Quit this quiz? Your progress will be lost.', () => showScreen('screen-welcome'));
});

$('btn-next').addEventListener('click', () => {
  current++;
  if (current < questions.length) {
    renderQuestion();
  } else {
    endQuiz();
  }
});

// ── Results controls ────────────────────────────────────────────────
$('btn-play-again').addEventListener('click', startQuiz);
$('btn-see-history').addEventListener('click', openHistory);

// ── History controls ────────────────────────────────────────────────
$('btn-back-home').addEventListener('click', () => showScreen('screen-welcome'));
$('btn-start-from-history').addEventListener('click', startQuiz);
$('btn-clear-history').addEventListener('click', () => {
  showModal('Clear all quiz history? This cannot be undone.', () => {
    clearHistory();
    renderHistory();
  });
});

// ── Start quiz ──────────────────────────────────────────────────────
function startQuiz() {
  questions = shuffle(QUIZ_DATA);
  current   = 0;
  score     = 0;
  showScreen('screen-quiz');
  renderQuestion();
}

// ── Render a question ───────────────────────────────────────────────
function renderQuestion() {
  const q = questions[current];
  const total = questions.length;

  // Header & progress
  $('q-counter').textContent = `${current + 1} / ${total}`;
  $('live-score').textContent = score;
  $('progress-bar').style.width = `${((current) / total) * 100}%`;

  // Question text
  $('question-text').textContent = q.question;

  // Shuffle answer positions for this render
  const order = shuffle([0, 1, 2, 3]);
  const shuffledCorrect = order.indexOf(q.correctIndex);

  // Options
  const grid = $('options-grid');
  grid.innerHTML = '';
  const labels = ['A', 'B', 'C', 'D'];

  order.forEach((origIdx, displayIdx) => {
    const opt = q.options[origIdx];
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.dataset.idx = displayIdx;
    btn.innerHTML = `<span class="option-badge">${labels[displayIdx]}</span>${escapeHtml(opt)}`;
    btn.addEventListener('click', () => handleAnswer(displayIdx, shuffledCorrect));
    grid.appendChild(btn);
  });

  // Reset state
  $('explanation-card').classList.add('hidden');
  $('btn-next').classList.add('hidden');
  answered = false;
}

// ── Handle answer selection ─────────────────────────────────────────
function handleAnswer(selectedIdx, correct) {
  if (answered) return;
  answered = true;

  const q = questions[current];
  const isRight = selectedIdx === correct;

  if (isRight) score++;

  // Style buttons
  document.querySelectorAll('.option-btn').forEach(btn => {
    const idx = parseInt(btn.dataset.idx, 10);
    btn.disabled = true;
    if (idx === correct) {
      btn.classList.add('correct');
    } else if (idx === selectedIdx) {
      btn.classList.add('wrong');
    } else {
      btn.classList.add('dimmed');
    }
  });

  // Update live score display
  $('live-score').textContent = score;

  // Explanation
  $('explanation-icon').textContent = isRight ? '✅' : '❌';
  $('explanation-text').textContent = q.explanation;
  $('explanation-card').classList.remove('hidden');

  // Next button
  const isLast = current === questions.length - 1;
  $('btn-next').textContent = isLast ? 'See Results →' : 'Next →';
  $('btn-next').classList.remove('hidden');
}

// ── End quiz ────────────────────────────────────────────────────────
function endQuiz() {
  const total  = questions.length;
  const pct    = Math.round((score / total) * 100);
  const wrong  = total - score;

  // Result messages
  const msgs = [
    [90, '🏆', 'Outstanding!'],
    [75, '🥇', 'Excellent!'],
    [60, '🥈', 'Good Job!'],
    [40, '🥉', 'Keep Learning!'],
    [0,  '📚', 'Study Up!'],
  ];
  const [, emoji, title] = msgs.find(([min]) => pct >= min);

  $('result-emoji').textContent = emoji;
  $('result-title').textContent = title;
  $('score-big').textContent    = `${pct}%`;
  $('score-fraction').textContent = `${score} / ${total}`;
  $('stat-correct').textContent  = score;
  $('stat-wrong').textContent    = wrong;
  $('score-circle').style.borderColor = pctColor(pct);
  $('score-big').style.color          = pctColor(pct);

  // Save to history
  const record = {
    ts:        Date.now(),
    score,
    total,
    pct,
  };
  saveRound(record);

  showScreen('screen-results');
}

// ── History screen ──────────────────────────────────────────────────
function openHistory() {
  renderHistory();
  showScreen('screen-history');
}

function renderHistory() {
  const history = loadHistory();
  const list    = $('history-list');
  const empty   = $('history-empty');
  const summary = $('history-summary');

  list.innerHTML = '';

  if (history.length === 0) {
    empty.classList.remove('hidden');
    summary.classList.add('hidden');
    return;
  }

  empty.classList.add('hidden');

  // Summary stats
  const avgPct  = Math.round(history.reduce((a, r) => a + r.pct, 0) / history.length);
  const bestPct = Math.max(...history.map(r => r.pct));
  summary.classList.remove('hidden');
  summary.innerHTML = `
    <div class="summary-item">
      <span class="s-val">${history.length}</span>
      <span class="s-lbl">Rounds</span>
    </div>
    <div class="summary-item">
      <span class="s-val">${avgPct}%</span>
      <span class="s-lbl">Avg Score</span>
    </div>
    <div class="summary-item">
      <span class="s-val">${bestPct}%</span>
      <span class="s-lbl">Best</span>
    </div>
  `;

  // Label
  const label = document.createElement('p');
  label.className = 'history-list-label';
  label.textContent = `Recent attempts (${history.length})`;
  list.appendChild(label);

  // Entries
  history.forEach((r, i) => {
    const div = document.createElement('div');
    div.className = 'history-entry';
    div.innerHTML = `
      <span class="entry-rank">#${i + 1}</span>
      <span class="entry-pct" style="color:${pctColor(r.pct)}">${r.pct}%</span>
      <div class="entry-details">
        <div class="entry-score">${r.score} / ${r.total} correct</div>
        <div class="entry-date">${formatDate(r.ts)}</div>
      </div>
      <span class="entry-medal">${medal(r.pct)}</span>
    `;
    list.appendChild(div);
  });
}

// ── Helpers ─────────────────────────────────────────────────────────
function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
