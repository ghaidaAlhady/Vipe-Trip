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
- **No paid services. No extra UI frameworks or state libraries** unless the team agrees.

## Commands
```bash
npm install        # install dependencies
npm run dev        # start dev server (http://localhost:5173)
npm run build      # production build into dist/
npm run preview    # preview the production build
npm run lint       # oxlint
```

## Folder structure
```
src/
  components/
    common/     Reusable UI: Button, FormField, Alert, Loader, PageHeader, MoodSelector
    layout/     Layout, Navbar, Footer
    routing/    ProtectedRoute, GuestRoute (navigation guards)
    places/     Place-related components
    weather/    Weather-related components
  config/       firebase.js (auth/db instances), apiConfig.js (API URLs + keys)
  context/      authContext.js + AuthProvider.jsx
  hooks/        Custom hooks (useAuth)
  pages/        One file per route
  services/     All Firebase / external API calls (no fetch or Firestore calls inside components)
  styles/       global.css (design tokens + shared classes)
  utils/        constants (moods, cities), validators, error message helpers
firestore.rules Firestore security rules (paste into Firebase console)
docs/requirements/  Proposal PDF and instructor screenshots
```

## Coding guidelines
- Audience is **undergraduate IT students**: prefer simple, readable code over clever code.
- Function components + hooks only. One component per file, `PascalCase.jsx`; helpers in `camelCase.js`.
- Every file starts with a short comment explaining its purpose; comment non-obvious logic.
- Keep API and Firestore logic in `src/services/`; pages call services and manage UI state.
- Every async action must show a **loading state** and a **friendly error message** (use `Loader` and `Alert`).
- Validate forms client-side with `src/utils/validators.js` and show inline errors via `FormField`.
- Use CSS variables from `global.css`; no inline hex colors in components.
- Accessibility: labels for all inputs, `alt` text, `aria-*` where needed, visible focus, keyboard-usable controls.
- Secrets only in `.env` (never committed). Only `VITE_` variables reach the browser.
- Privacy (proposal §5): profiles/plans are private by default, never show exact live locations,
  meeting suggestions are public places only, organizers approve join requests.

## Firestore data model (planned)
- `users/{uid}`: displayName, email, city, bio, favoriteMood, isPublic (false), createdAt
- `plans/{planId}`: userId, title, mood, city, place {name, address, lat, lon}, date, createdAt
- `groups/{groupId}`: organizerId, organizerName, title, mood, city, date, maxParticipants (≤10),
  description, memberIds[], meetingPlace {name, address}, createdAt
- `groups/{groupId}/requests/{uid}`: userId, displayName, status (pending | accepted | declined), createdAt

## Workflow
- Track progress in `IMPLEMENTATION_PLAN.md`; tick items in `REQUIREMENTS.md` only when verified working.
- Run `npm run lint` and `npm run build` before committing.
- Visual identity (colors, fonts, logo) is **not final** — do not over-invest in styling until the design phase.
