# VibeTrip — Implementation Plan

Phases follow the proposal timeline (Weeks 11–15). Update the status column as work progresses.

| Phase | Week | Focus | Status |
|---|---|---|---|
| 1. Foundation | 11 | Project setup, routing, auth, API services | 🔄 Firebase verified; Geoapify/OpenWeather keys pending |
| 2. Places & weather | 12 | Mood-based search, filters, saved plans | ⏳ Next |
| 3. Social groups | 13 | Groups, join requests, meeting places | ⬜ |
| 4. Design & quality | 14 | Visual identity, responsive, a11y, performance, deploy | ⬜ |
| 5. Delivery | 15 | README, video, presentation, final fixes | ⬜ |

## Phase 1 — Foundation ✅
- [x] Analyse proposal + instructor requirements; write CLAUDE.md, REQUIREMENTS.md, this plan
- [x] Vite + React (JavaScript) project; dependencies: react-router-dom, firebase
- [x] Folder structure (components/pages/services/context/hooks/utils/config/styles)
- [x] React Router with shared Layout, Navbar (responsive), Footer, 404
- [x] ProtectedRoute + GuestRoute navigation guards with redirect-back
- [x] AuthProvider (Context API) + `useAuth` hook; Firebase config guarded when keys are missing
- [x] Register / Login / Logout with validation, loading and friendly errors
- [x] Firestore `users` profile document created on sign-up (private by default)
- [x] Geoapify + OpenWeather services with shared `fetchJson` error handling
- [x] Basic Explore page (mood + city → places + weather) to prove integration
- [x] `.env.example`, `.gitignore`, `firestore.rules`, `vercel.json`, `public/_redirects`
- [x] Git initialised; lint + build + dev server verified
- [x] Firebase project, Email/Password auth, Firestore (production mode) + rules — verified with a 21-check browser test (2026-12-11)
- [x] Geoapify key added; mood categories tuned and verified across 8 Saudi cities (2026-12-11)
- [ ] **Needs team:** OpenWeather free API key in `.env`; verify weather card

## Phase 2 — Places, weather & plans (Week 12)
- [ ] Explore filters: available time (e.g. 1–2h, half day, full day) and budget (free / low / medium)
      mapped to place categories/conditions
- [ ] Free-text city search + text search/filter within results
- [ ] Place details (address, category, link to map), "public place" labelling
- [ ] Save plan to Firestore (`plans`), list/delete saved plans on Profile
- [ ] Weather-aware suggestions (prefer indoor categories in bad weather)
- [ ] Profile management: edit name, city, bio, favorite mood, privacy toggle

## Phase 3 — Social mood groups (Week 13)
- [ ] `groupService.js`: create, list, get, update groups; join requests subcollection
- [ ] Create Group form (mood, city, date, max ≤ 10, description) with validation
- [ ] Groups list with filters (mood, city, date) and available spots
- [ ] Group Details: participants, request to join, organizer accept/decline (role-based access)
- [ ] Meeting place suggestions (public places via Geoapify for group city + mood)
- [ ] Profile: groups I created / joined
- [ ] Refine and deploy `firestore.rules` (membership, spot limits)

## Phase 4 — Design, quality & deployment (Week 14)
- [ ] Final visual identity (colors, typography, logo, imagery) — review with team first
- [ ] Responsive pass on all pages (mobile, tablet, desktop)
- [ ] Accessibility audit (keyboard, contrast, screen reader labels)
- [ ] Performance: lazy-load routes (`React.lazy`), reduce bundle size (currently ~810 kB)
- [ ] Manual test checklist for every feature
- [ ] Deploy to Vercel/Netlify with environment variables; add domain to Firebase authorized domains

## Phase 5 — Delivery (Week 15)
- [ ] README: features, screenshots, setup, env vars, usage, team roles and contributions
- [ ] 5–10 minute video demo
- [ ] Live presentation rehearsal

## Known data limitations (Geoapify / OpenStreetMap)
- Many place names exist only in Arabic; we show the English name when available plus the local name.
- Some tags are imperfect: e.g. Safa/Marwa are tagged as mountain peaks (Adventure in Makkah), and
  Prophet's Mosque doors are tagged as city gates (Culture in Madinah). Revisit in Phase 2 if needed.
- Small cities (AlUla) have few results for some moods; fallback categories top them up.

## Decisions log
- 2026-12-11: Moods use main + fallback Geoapify categories, 20 km radius, `conditions=named`.
  Avoided `tourism.attraction` (mostly street artwork) and generic `tourism.sights` as main categories.
- 2026-12-11: Auth actions (register/login/logout) live in AuthProvider; sign-up publishes the user only after display name + Firestore profile are saved.
- 2026-12-11: JavaScript (not TypeScript), plain CSS3, no UI framework — matches proposal and student audience.
- 2026-12-11: Protected pages: Explore, Groups, Create Group, Group Details, Profile. Public: Home, Login, Register.
- 2026-12-11: Visual styles are placeholders (CSS variables in `global.css`) until Phase 4.
