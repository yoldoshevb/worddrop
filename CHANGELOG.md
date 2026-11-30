# Changelog

All notable changes to **WordDrop** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## <span style="color: #6200EE; font-weight: bold;">[1.1.0]</span> — 2026-11-27

### <span style="color: #00C853; font-weight: bold;">Added</span>
- **Literature shelf:** New 3D bookshelf view and reading warnings. Full English text with Uzbek translations for Kafka's *The Castle*, Tolstoy's *The Death of Ivan Ilyich*, Shelley's *Frankenstein*, Dostoevsky's *Notes from Underground*, Camus's *The Myth of Sisyphus*, Orwell's *Animal Farm*, Nietzsche's *The Joyful Wisdom* and a study edition of Hofstadter's *Gödel, Escher, Bach*.
- **Speaking practice:** 39 Speaking scenes with four-part practice, Multilevel scoring and PNG reports; score explanations backed by transcript evidence; replayable Whisper word gaps; replay of timed feedback from original Telegram voice notes; paired arguments for Part 3 motions.
- **Telegram:** Streaming tutor replies, native thinking previews, interactive Speaking and vocabulary cards, a shared navigation panel and expanded channel lessons.
- **Tutor:** Source-backed private web search (five daily slots per user), tutor tables and direct Uzbek equivalents for dictionary questions.
- **Access control:** Owner-managed access by verified account ID or email, Telegram access restrictions, and an owner-only paginated user directory with activity history in analytics.
- **Onboarding:** A responsive onboarding flow with a personalized first lesson.

### <span style="color: #FFAB00; font-weight: bold;">Changed</span>
- **Access settings:** Opens as a full-window profile page with a neutral account access notice.
- **Speaking sessions:** Voice sessions are gated, and incomplete reports are recovered with transcript feedback preserved.

### <span style="color: #D50000; font-weight: bold;">Removed</span>
- **Audio Dialog and Masquerade:** Removed from WordDrop.
- **Stale assets:** Deleted unreferenced old versions of `access-control`, `stats`, the Book Studio bundle and an outdated Telegram channel image.
- **Service worker:** Dropped precache entries for files that do not exist (`favicon.svg`, `apple-touch-icon.png`).

---

## <span style="color: #6200EE; font-weight: bold;">[1.0.0]</span> — 2026-10-31

### <span style="color: #00C853; font-weight: bold;">Added</span>
- **Core Learning Engine:** 120 structured levels from A1 to C2, with spaced repetition and contextual word usage.
- **Grammar Templates:** 60+ advanced grammar patterns with full explanations and AI-checked sentence generation.
- **AI Integration:** Real-time grammar checking, pronunciation coaching (phoneme-level in Uzbek), and IELTS band estimation.
- **Competitive Play:** 1v1 real-time duels with 4 modes (vocabulary, listening, grammar, templates) and a seasonal league system.
- **IELTS Mock Exams:** Full simulation of Reading, Listening, Writing, and Speaking with timers and auto-scoring.
- **3D Virtual Room:** Personal study space with customizable furniture and items purchasable using WordCoin.
- **Authentication:** Secure login via email/password and Google OAuth 2.0.
- **Gamification:** WordCoin economy, daily streaks, level system, and 12 unlockable achievements.
- **Localization:** Fully native Uzbek interface.
- **Initial Public Release:** Launched at [worddrop-app.uz](https://www.worddrop-app.uz).

### <span style="color: #FFAB00; font-weight: bold;">Changed</span>
- **UI/UX:** Complete redesign of the onboarding flow, dashboard, and profile screens.
- **Performance:** Optimized 3D rendering and reduced initial page load time by 40%.
- **Security:** Enhanced Row-Level Security (RLS) policies for all database tables.

### <span style="color: #D50000; font-weight: bold;">Fixed</span>
- Resolved an issue where the pronunciation feedback failed to load on Safari browsers.
- Fixed a rare bug causing duels to disconnect if a player refreshed the page.
- Corrected the streak calculation logic during daylight saving time transitions.

---

## <span style="color: #6200EE; font-weight: bold;">[0.9.0]</span> — 2026-08-15

### <span style="color: #00C853; font-weight: bold;">Added</span>
- **Duel Mode Beta:** Introduced real-time 1v1 battles with the first two modes (vocabulary and grammar).
- **AI Grammar Checker:** Integrated AI-powered sentence analysis and feedback.
- **WordCoin System:** Implemented the virtual currency for the 3D room store.
- **Profile & Settings:** Added user profiles, dark mode toggle, and notification settings.

### <span style="color: #FFAB00; font-weight: bold;">Changed</span>
- **Design System:** Migrated to a new color palette and typography (Bricolage Grotesque and Plus Jakarta Sans).
- **Audio Engine:** Switched to a more reliable audio playback system for listening exercises.

### <span style="color: #D50000; font-weight: bold;">Fixed</span>
- Fixed the memory leak in the 3D room rendering loop.
- Fixed an issue where the progress bar did not update after completing a level.

---

## <span style="color: #6200EE; font-weight: bold;">[0.5.0]</span> — 2026-05-10

### <span style="color: #00C853; font-weight: bold;">Added</span>
- **Initial Prototype:** Basic vocabulary learning with 20 levels.
- **Landing Page:** Public landing page with feature overview and FAQ.
- **Authentication:** Basic email/password login and registration.

### <span style="color: #D50000; font-weight: bold;">Fixed</span>
- Various minor bugs and stability improvements.

---

## <span style="color: #6200EE; font-weight: bold;">[0.1.0]</span> — 2026-02-01

### <span style="color: #00C853; font-weight: bold;">Added</span>
- **Project Kickoff:** Initial commit and repository setup.
- **Concept Design:** Basic architecture, branding, and idea validation.

---

## <span style="color: #6200EE; font-weight: bold;">[Unreleased]</span> — Coming Soon

### <span style="color: #00C853; font-weight: bold;">Planned</span>
- **Mobile App:** Native iOS and Android applications.
- **Offline Mode:** Downloadable lessons for offline practice.
- **Speech Analysis:** Sentence-level pronunciation analysis.
- **Clubs & Groups:** Private groups for friends and study circles.
- **Localization:** Russian and Karakalpak language support.
- **Teacher Dashboard:** Tools for educators to track student progress.
- **Public API:** Open API for third-party integrations.

---

<div align="center">
  <b>WordDrop Changelog</b> · <i>From a single drop, an ocean begins.</i>
</div>
