# VibeTrip — Implementation Plan

Phases follow the proposal timeline (Weeks 11–15). Update the status column as work progresses.

| Phase | Week | Focus | Status |
|---|---|---|---|
| 1. Foundation | 11 | Project setup, routing, auth, API services | ✅ Done — all integrations verified (2026-12-11) |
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
- [x] OpenWeather key added; weather by coordinates verified live for all 8 cities (2026-12-11)
- [x] Indoor/outdoor advice (`utils/weatherAdvice.js`) — 19 rule tests incl. boundaries; indoor card verified in UI
- [x] Explore end-to-end: 4 moods × 8 cities with places + weather; loading states; error handling
      (network, 400, 401, 429, geocode failure, one API failing alone); 390px mobile layout

### Phase 1 verification summary (2026-12-11)
| Suite | Result |
|---|---|
| Auth + Firestore browser test (register, login, logout, session, guards, profile doc, rules) | 21/21 |
| Explore browser test (places + weather, loading, errors, mobile) | 14/14 |
| Weather advice rule tests | 19/19 |
| `npm run lint` / `npm run build` | clean / passes (bundle-size warning only) |

## Phase 2 — Personalized suggestions, saved plans & profile (Week 12)
Goal: complete the proposal's "personalized outing suggestions" (mood + city + **time + budget**),
saved plans, and the instructor's **profile management** requirement.
- [ ] **Profile management** (instructor core): edit name, city, bio, favorite mood, privacy toggle;
      form validation; create the profile doc if missing (older accounts)
- [ ] **Available time filter** (e.g. ≤2h / half day / full day): limits search radius/distance and number of stops
- [ ] **Budget filter** (free / low / medium): maps to category groups (e.g. parks & sights = free,
      cafés/cinemas = low, theme parks = medium); shown as an estimate, not a real price
- [ ] **Weather-aware suggestions**: on "Indoor day", prefer indoor categories (museums, malls, cinemas)
- [ ] **Search & filter within results**: text search by name, filter by category, sort by distance
- [ ] **Place details**: distance from city centre, "open in map" link (OpenStreetMap), public-place label
- [ ] **Save plan** to Firestore `plans` (place, mood, date, note); list + delete on Profile;
      tighten `firestore.rules` field validation
- [ ] **Free-text city search** (any city, not only the preset list) with "city not found" handling
- [ ] **Data-quality fixes** (see Known data limitations below)
- [ ] Tests: extend browser tests for filters, saved plans and profile editing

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
  Prophet's Mosque doors are tagged as city gates (Culture in Madinah). **Phase 2:** consider a small
  exclusion rule (e.g. skip sites inside the Haram areas for Adventure) or user-facing category filters.
- Jeddah "Culture" includes roundabout monuments (tagged as memorials) — real, but lower value.
- Some restaurants/cafés appear in parks/relax via fallback in small cities; duplicates of chains (e.g. two "Kudu").
- Small cities (AlUla) have few results for some moods (3–4); fallback categories top them up.
- OpenWeather may name a location by district/region (e.g. "Al Khālidīyah", "Tabuk"); we display the user's chosen city.
- OpenWeather city-name lookup is unreliable ("Makkah" → 404, "AlUla" → Somalia), so we always use coordinates.

## Decisions log
- 2026-12-11: Weather is fetched by coordinates from Geoapify geocoding; Explore geocodes once, then loads places and weather in parallel.
- 2026-12-11: Indoor/outdoor rule uses feels-like 12–35°C, wind ≤ 10 m/s, and bad conditions (dust, sand, rain…).
- 2026-12-11: Moods use main + fallback Geoapify categories, 20 km radius, `conditions=named`.
  Avoided `tourism.attraction` (mostly street artwork) and generic `tourism.sights` as main categories.
- 2026-12-11: Auth actions (register/login/logout) live in AuthProvider; sign-up publishes the user only after display name + Firestore profile are saved.
- 2026-12-11: JavaScript (not TypeScript), plain CSS3, no UI framework — matches proposal and student audience.
- 2026-12-11: Protected pages: Explore, Groups, Create Group, Group Details, Profile. Public: Home, Login, Register.
- 2026-12-11: Visual styles are placeholders (CSS variables in `global.css`) until Phase 4.
