function initializeApp() {
  const startBtn   = document.getElementById('start');
  const pauseBtn   = document.getElementById('pause');
  const resetBtn   = document.getElementById('reset');
  const sessionsEl = document.getElementById('sessions');
  const modeEl     = document.getElementById('mode');
  const ring       = document.querySelector('.ring');

  const STORAGE_KEY  = 'pomodoroSessions';   // ← single declaration (duplicate removed)
  const WORK_MINS    = 25;
  const BREAK_MINS   = 5;

  let isWorkMode = true;
  let duration   = WORK_MINS * 60;
  let remaining  = duration;
  let timerId    = null;
  let completed  = loadSessionCount();        // ← persisted count loaded on startup

  // --- Initialise ring circumference ---
  const R    = parseFloat(ring ? ring.getAttribute('r') : null) || 70;
  const CIRC = 2 * Math.PI * R;              // ≈ 439.82 for r = 70
  if (ring) ring.style.strokeDasharray = `${CIRC}`;

  // Restore session count in UI
  if (sessionsEl) sessionsEl.textContent = completed;
  updateDisplay(remaining, duration);

  // ─── Core tick ───────────────────────────────────────────────────────────────
  function tick() {
    if (remaining <= 0) {
      clearInterval(timerId);
      timerId = null;
      playTransitionSound();

      if (isWorkMode) {
        completed += 1;
        if (sessionsEl) sessionsEl.textContent = completed;
        saveSessionCount();                   // ← persist after every completed session
      }

      switchMode(!isWorkMode);               // toggle work ↔ break
      return;
    }
    remaining -= 1;
    updateDisplay(remaining, duration);
  }

  // ─── Timer controls ──────────────────────────────────────────────────────────
  function startTimer(durationInSeconds) {
    if (durationInSeconds) {
      duration  = durationInSeconds;
      remaining = duration;
    }
    if (timerId) return;                      // already running – do nothing
    timerId = setInterval(tick, 1000);
  }

  function pauseTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
  }

  function resumeTimer() {
    if (timerId) return;
    timerId = setInterval(tick, 1000);
  }

  function resetTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
    remaining = duration;
    updateDisplay(remaining, duration);
  }

  // ─── Mode switching ──────────────────────────────────────────────────────────
  function switchMode(toWork) {
    isWorkMode = toWork;
    duration   = (isWorkMode ? WORK_MINS : BREAK_MINS) * 60;
    remaining  = duration;
    if (modeEl) modeEl.textContent = isWorkMode ? 'Work' : 'Break';
    updateDisplay(remaining, duration);
    // auto-start next interval
    timerId = setInterval(tick, 1000);
  }

  // ─── Button wiring ───────────────────────────────────────────────────────────
  if (startBtn) startBtn.addEventListener('click', () => startTimer());
  if (pauseBtn) pauseBtn.addEventListener('click', pauseTimer);
  if (resetBtn) resetBtn.addEventListener('click', resetTimer);

  // ─── Persistence helpers ─────────────────────────────────────────────────────
  function saveSessionCount() {
    try { localStorage.setItem(STORAGE_KEY, completed); } catch (e) { /* private browsing */ }
  }

  function loadSessionCount() {
    try { return parseInt(localStorage.getItem(STORAGE_KEY), 10) || 0; } catch (e) { return 0; }
  }

  // ─── Audio ───────────────────────────────────────────────────────────────────
  function playTransitionSound() {
    // Try the <audio> element first; fall back to Web Audio API beep
    const audio = document.getElementById('beep');
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch(() => syntheticBeep());
    } else {
      syntheticBeep();
    }
  }

  function syntheticBeep() {
    try {
      const ctx  = new (window.AudioContext || window.webkitAudioContext)();
      const osc  = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type      = 'sine';
      osc.frequency.value = 880;
      gain.gain.setValueAtTime(0.4, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.6);
    } catch (e) { /* audio unavailable */ }
  }
}

// ─── Display helpers (outside initializeApp so resetTimer can call them too) ──
function formatTime(seconds) {
  const s    = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(s / 60).toString().padStart(2, '0');
  const secs = (s % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}

function updateDisplay(remainingSeconds, totalSeconds) {
  const timeEl = document.getElementById('time');
  const ring   = document.querySelector('.ring');

  if (timeEl) timeEl.textContent = formatTime(remainingSeconds);

  if (ring && totalSeconds > 0) {
    const r    = parseFloat(ring.getAttribute('r')) || 70;
    const circ = 2 * Math.PI * r;
    ring.style.strokeDasharray  = `${circ}`;
    const progress = 1 - (remainingSeconds / totalSeconds);
    ring.style.strokeDashoffset = Math.round(circ * (1 - progress));
  }
}

// ─── Bootstrap ───────────────────────────────────────────────────────────────
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp);
} else {
  initializeApp();
}
