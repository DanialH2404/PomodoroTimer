## Plan: Pomodoro Web App

TL;DR - Build a browser-only Pomodoro timer using only `index.html`, `style.css`, and `app.js`. `index.html` defines the UI, `style.css` handles layout and the circular progress indicator, and `app.js` manages timer state, controls, audio, and localStorage.

### Responsibilities

- `index.html`
  - Define structure for timer UI
  - Include timer display, circular progress indicator, control buttons, and session counter
  - Link `style.css` and `app.js`

- `style.css`
  - Style page layout, typography, and buttons
  - Design timer card and circular progress ring
  - Provide clean visual feedback for timer states

- `app.js`
  - Initialize UI and event listeners
  - Manage timer state and mode switching
  - Handle start, pause, resume, reset, and countdown
  - Update display and progress indicator
  - Play transition sound
  - Persist session count in localStorage

### Function signatures for `app.js`

- `initializeApp()`
- `startTimer(durationInSeconds)`
- `pauseTimer()`
- `resumeTimer()`
- `resetTimer()`
- `updateDisplay(remainingSeconds, totalSeconds)`
- `updateProgress(remainingSeconds, totalSeconds)`
- `switchMode(mode)`
- `saveSessionCount()`
- `loadSessionCount()`
- `playTransitionSound()`
- `formatTime(seconds)`

### Step-by-step build order

1. Create `index.html` structure
2. Add basic layout styling in `style.css`
3. Build circular progress indicator styling
4. Scaffold `app.js` with DOM refs and init
5. Implement time formatting and initial display
6. Add timer control logic
7. Implement countdown ticks and UI updates
8. Add work/break mode switching and session counting
9. Add sound cue on transitions
10. Persist session count in localStorage
11. Test controls, progress ring, sound, and persistence

### Prompts for each step

1. "Create `index.html` with a centered Pomodoro timer card, a heading, a numeric timer display, a circular progress ring container, three buttons labeled Start/Pause/Reset, and a visible completed session counter. Link `style.css` and `app.js` at the bottom."
2. "Write `style.css` to center the timer card, set page background and typography, style buttons consistently, and give the timer area a clean glassy card look."
3. "Extend `style.css` to style the circular progress indicator: use a ring container and an inner circle, and set up the CSS so JavaScript can rotate a progress arc smoothly."
4. "Create `app.js` with `initializeApp()`, query selectors for timer text, buttons, and session count, attach click handlers, and set the initial display to `25:00`."
5. "Implement `formatTime(seconds)` and `updateDisplay(remainingSeconds, totalSeconds)` in `app.js`, then call them from initialization so the timer UI reads correctly before starting."
6. "Add timer control functions in `app.js`: `startTimer`, `pauseTimer`, `resumeTimer`, and `resetTimer`, and wire those functions to the Start/Pause/Reset buttons."
7. "In `app.js`, implement the countdown using `setInterval`, update the remaining seconds each tick, refresh the timer text and progress ring, and stop the interval when it reaches zero."
8. "Add `switchMode(mode)` in `app.js` so the app toggles between 25-minute work and 5-minute break durations, updates the UI label, and increments the session counter after each completed work session."
9. "Add `playTransitionSound()` in `app.js` using a small audio file or generated tone, and invoke it each time the timer switches from work to break or break to work."
10. "Implement localStorage persistence in `app.js` with `saveSessionCount()` and `loadSessionCount()`, and ensure the completed session count is saved immediately after it changes and loaded on page refresh."
11. "Verify the Pomodoro app by testing start/pause/resume/reset, checking the circular progress animation, confirming the sound plays on transitions, and refreshing the page to confirm the session counter persists."

**Decisions**

- Keep all logic in `app.js`; no additional files or external frameworks.
- Use browser-native Audio API for sound notification.
- Persist only the completed session count, not timer state.

**Further considerations**
1. Decide whether the Start button should toggle to Pause/Resume text or remain separate buttons. The plan assumes a single Start/Pause control with a distinct Reset button.
2. If the progress ring uses CSS custom properties, `updateProgress()` can set one variable instead of rebuilding DOM. This is the preferred implementation pattern.
