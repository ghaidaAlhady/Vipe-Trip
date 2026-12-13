# CLAUDE.md — VibeTrip

Guidance for AI assistants and team members working on this repository.
Source documents: `docs/requirements/VibeTrip_Proposal.pdf` and the instructor screenshots in `docs/requirements/`.

## Project summary
VibeTrip is a university group project (25% of the final grade): a **React web app** for tourism and entertainment.
Users plan outings based on **mood** (Relax, Adventure, Fun, Culture), **city**, **available time** and **budget**,
and can create or join small **mood groups** (max 10 people) that meet in **public places**.

Team: Tarafh Al-Akor, Amal Al-Juhani, Mawaddah Al-Subhi, Ghaida Hadi.

## Grading criteria (instructor)
| Criteria | Weight | What it means for us |
|---|---|---|
| Functionality | 50% | Every core requirement works end-to-end. Prioritise this. |
| User Interface | 20% | Attractive, responsive, good UX (mobile first-class). |
| Code Quality | 10% | Clean, organised, **commented** code following best practices. |
| Innovation | 10% | Mood-based suggestions, social mood groups, weather-aware hints. |
| Presentation | 10% | Clear demo, 5–10 min video, live class demo. |

## Mandatory technical requirements
- React (latest), React Router, CSS3, React Hooks + Context API, `fetch()`.
- **Auth:** registration, login, secure passwords (Firebase Auth), session management, profile management.
- **Protected routes:** redirect unauthenticated users, navigation guards, role-based access where applicable
  (group organizer vs. member).
- **External API:** Geoapify (places + geocoding) and OpenWeather, with error handling, loading states, data processing/display.
- Form validation, loading indicators, error messages, search & filtering, data persistence (Firestore).
- Responsive design, accessibility, performance.
- Final submission: GitHub repo + README, live deploy (Vercel/Netlify), install/usage docs, video, live demo.

## Tech stack (fixed by the proposal — do not swap)
- Vite + React 19 (JavaScript, **no TypeScript**)
- React Router (`react-router-dom`)
- Firebase Authentication + Cloud Firestore (free Spark plan)
- Geoapify Places/Geocoding API (free tier), OpenWeather Current Weather API (free tier)
- Plain CSS3 (global tokens in `src/styles/global.css` + per-component `.css` files)
- Deployment: Vercel (`vercel.json`) or Netlify (`public/_redirects`)
- `lucide-react` for SVG icons (the only UI-related dependency); `playwright-core` (dev) for browser tests
- **No paid services. No Tailwind, UI frameworks or state libraries** unless the team agrees.

## Commands
```bash
npm install        # install dependencies
npm run dev        # start dev server (http://localhost:5173)
npm run build      # production build into dist/
npm run preview    # preview the production build
npm run lint       # oxlint
npm run test:unit  # pure-function tests (node --test)
npm run test:rules # Firestore security rules: profiles/plans + groups/join requests (live project, throwaway accounts)
npm run test:e2e   # all browser suites — needs `npm run dev` running; E2E_FULL=1 for 8 cities x 4 moods
npm run measure    # download size, FCP/LCP and API request counts of the production build (run `npm run build` first)
npm run screenshots # desktop + mobile screenshots into test-results/
```

## Folder structure
```
src/
  components/
    common/     Reusable UI: BrandLogo, Button, FormField, Alert, Loader, PageLoader, Toggle, MoodIcon, MoodBadge,
                PhotoCredit, ResponsivePhoto, PageHeader, ErrorBoundary
    layout/     Layout, Navbar (auth-aware), Footer, AuthLayout (login/register split screen),
                RouteEffects (tab title, scroll to top and focus on page change)
    home/       MoodCards, DestinationCard
    explore/    ExploreFilters
    groups/     GroupCard, GroupFilters, GroupForm, MeetingPlacePicker, ParticipantList,
                JoinRequestList, MembershipPanel, GroupStatusBadge, RequestStatusBadge
    profile/    ProfileEditForm, SavedPlanCard, PrivacySettings, ProfileGroups
    routing/    ProtectedRoute, GuestRoute (navigation guards)
    places/     PlaceCard, PlaceImage, PlaceIllustration + categoryVisuals (icon and scene per category),
                illustrationScenes, BowlingIcon, ObeliskIcon
    weather/    WeatherCard
  config/       firebase.js (app + auth), firestore.js (db), apiConfig.js (API URLs + keys)
  context/      authContext.js + AuthProvider.jsx
  data/         photos.js (licensed photos + credits), destinations.js (Home featured destinations)
  hooks/        useAuth, useSavedPlans, useCityWeather, useMyGroups
  pages/        One file per route
  services/     All Firebase / external API calls (no fetch or Firestore calls inside components)
  styles/       global.css (design tokens + shared classes)
  utils/        constants (moods, cities, time/budget options), validators, placeInfo (category estimates),
                placeFilters, groupUtils (Saudi time, group status, group filters), format,
                weatherAdvice, photoRules (is it really a photo of this place?), requestCache, geo,
                pageTitles, focusFirstError, error message helpers
public/images/photos/  Licensed Saudi photos as WebP, "<id>-<width>.webp" (credits in src/data/photos.js and /credits)
docs/photo-originals/  Full-size originals of those photos (not published)
firestore.rules Firestore security rules (paste into Firebase console)
tests/unit/     node --test unit tests
tests/e2e/      Browser (playwright-core) + Firestore rules tests; credentials come from .env at runtime.
                responsive.test.mjs checks every page at 5 widths and runs axe-core (dev dependency)
tests/perf/     measure.mjs - performance of the production build
designs/        Approved Google Stitch screenshots + exported HTML (design reference)
docs/requirements/  Proposal PDF and instructor screenshots
```

## Design system (approved Google Stitch design — Phase 2)
References: `designs/*.png` (home, explore, profile, login-and-register, groups, create-group,
group-details, design-system) and `designs/stitch-export-login.html`.
- **Brand colors:** Forest Green #174C43 (primary), Peach #F4A261 (accent/CTA), Warm Cream #F8F5EE (page),
  Soft Mint #B9D8CF, Dark Ink #202D29 (text), White cards, borders #D7E6DF.
- **Mood colors (bg/text):** Relax #E6EFE8/#1D422A · Adventure #FCE8D5/#7A3408 · Fun #FDF3D1/#5C4304 ·
  Culture #EDE7F6/#41296B. Each mood also has a Lucide icon (Leaf, Mountain, PartyPopper, Landmark).
- **Fonts:** Plus Jakarta Sans (UI), Spline Sans Mono (numbers: temperatures, distances, dates),
  Noto Sans Arabic / Tahoma for Arabic text (`lang="ar"`).
- **Icons:** `lucide-react` SVG icons — no emojis in the UI.
- All tokens live in `src/styles/global.css` as CSS variables (`--color-*`, `--mood-*-bg/text`, spacing,
  radii 6/12/16/20/24, shadows) with shared classes (`.btn`, `.chip`, `.badge`, `.card`, `.form-field`, type scale).
- **Content rules (the mockups contained sample data — never copy it):**
  - Never hardcode fake users, groups, temperatures, ratings, opening hours or prices.
    Cost/hours/visit length are category **estimates** and must be labelled "Est.".
  - Photos: only accurate, freely licensed images (Wikimedia Commons) with author + licence credit
    (`src/data/photos.js`, `/credits`). Never attach an unrelated photo to a real place; places without a
    verified photo get a category illustration labelled "not a photo". Photos must pass `utils/photoRules.js`: the
    Wikidata link can point to a battle, a person or an aircraft model instead of the place. Never weaken these
    rules: without them the app showed a painting depicting the Prophet (peace be upon him) for a historic site.
  - Navigation is auth-aware; organizer controls only for the real organizer, never a join button for them.
  - Never show private email addresses (except to the owner) or live locations.
  - Every visible control must work — omit features (e.g. email notifications) until implemented.

## Coding guidelines
- Audience is **undergraduate IT students**: prefer simple, readable code over clever code.
- Function components + hooks only. One component per file, `PascalCase.jsx`; helpers in `camelCase.js`.
- Every file starts with a short comment explaining its purpose; comment non-obvious logic.
- Keep API and Firestore logic in `src/services/`; pages call services and manage UI state.
- Every async action must show a **loading state** and a **friendly error message** (use `Loader` and `Alert`).
- Validate forms client-side with `src/utils/validators.js` and show inline errors via `FormField`.
- **Performance:** every page except Home is loaded with `React.lazy` in `App.jsx`. Import Firestore only in services,
  from `firebase/firestore/lite`, and never from Home, Layout or AuthProvider. Use `ResponsivePhoto` for our photos
  and `createRequestCache` for repeated API requests.
- **After rewriting a file while `npm run dev` runs,** Vite may serve an empty module ("does not provide an export").
  Save the file again.
- Use CSS variables from `global.css`; no inline hex colors in components.
- Accessibility: labels for all inputs, `alt` text, `aria-*` where needed, visible focus, keyboard-usable controls.
- Secrets only in `.env` (never committed). Only `VITE_` variables reach the browser.
- Privacy (proposal §5): profiles/plans are private by default, never show exact live locations,
  meeting suggestions are public places only, organizers approve join requests.

## Firestore data model
- `users/{uid}`: displayName, email, city, bio, favoriteMoods[], privacy {showCity, showFavoriteMoods},
  isPublic (always false), createdAt, updatedAt — owner-only read/write
- `plans/{uid}_{placeId}`: userId, placeId, name, localName, address, category, mood, city, lat, lon,
  wikidataId, plannedDate ('' or YYYY-MM-DD), note, createdAt, updatedAt — only date + note editable
- `groups/{groupId}` (Phase 3): organizerId, organizerName, title (3–80), description (10–500), mood,
  city (one of CITIES), dateTime (timestamp, future, ≤1 year), maxParticipants (2–10, incl. organizer),
  meetingPlace {name, address, category, lat, lon} (public venue from Geoapify), memberIds[], memberNames[]
  (same order; organizer first), status ('active' | 'cancelled'), createdAt, updatedAt.
  Readable by any signed-in user; "expired" and "full" are computed, not stored.
- `joinRequests/{groupId}_{uid}` (Phase 3, top-level so no index is needed): groupId, userId, organizerId,
  displayName, city ('' unless the user shares it), favoriteMoods ([] unless shared), status
  ('pending' | 'accepted' | 'declined'), createdAt, updatedAt. Private to the requester and the organizer.
- **Permissions (enforced in `firestore.rules`, not only in the UI):**
  - Organizer: edit details (capacity ≥ current members), cancel (one way), accept/decline pending requests,
    delete the group only after cancelling. Never joins their own group; can never change organizer or createdAt.
  - Requester: create one pending request per group (only for open, upcoming, non-full groups), read it,
    withdraw it while pending. Cannot accept their own request.
  - Members are added only in the SAME transaction that sets their request to "accepted"
    (`getAfter` check), at the end of the list, without duplicates and never beyond maxParticipants.
  - All timestamps must be server time (`request.time`).
- **Indexes:** none required. Every query uses equality filters (merged single-field indexes) or
  `array-contains` on memberIds; sorting happens in the browser.

## Workflow
- Track progress in `IMPLEMENTATION_PLAN.md`; tick items in `REQUIREMENTS.md` only when verified working.
- Deployment steps are in `DEPLOYMENT.md`, hand testing in `MANUAL_TEST_CHECKLIST.md`.
- Run `npm run lint` and `npm run build` before committing.
- Run `npm run test:unit` and the relevant `tests/e2e` suite after changing a feature; never put credentials in tests.
- After changing `firestore.rules`, publish them in the console and run `npm run test:rules` (profiles, plans, groups).
