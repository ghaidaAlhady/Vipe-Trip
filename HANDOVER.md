# VibeTrip — Team Handover (end of Phase 3)

Everything you need to run, understand and continue VibeTrip.
Status on 2026-12-12: **Phases 1–3 are done and tested.** Phase 4 (quality and deployment) and
Phase 5 (delivery) are next.

> **Private handover.** This package includes our real `.env` file (Firebase, Geoapify and OpenWeather
> keys). Share it only with teammates. Never commit `.env`, post it in a chat group or upload it anywhere
> public. `.gitignore` already keeps it out of Git.

---

## 1. Run it on your computer (about 5 minutes)

**You need:**
- **Node.js 20.19+ or 22.12+.** Check with `node -v`; any current LTS works.
- **npm.** It comes with Node.

**Steps:**
1. Unzip the folder anywhere. Avoid paths with unusual characters.
2. Open a terminal in the project folder and install the exact dependency versions:
   ```bash
   npm ci
   ```
   Newer npm versions may warn that an install script for `protobufjs` was skipped. That is safe to ignore:
   the app, tests and build all work without it.
3. Start the app:
   ```bash
   npm run dev
   ```
4. Open http://localhost:5173 and register a new account (any email format works).

The `.env` file is already in the folder, so no setup is needed. If it ever goes missing, copy
`.env.example` to `.env` and ask the team for the values.

Other commands:

| Command | What it does |
|---|---|
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Code checks (oxlint) |
| `npm run test:unit` | Fast unit tests (no browser, no internet) |
| `npm run test:rules` | Firestore security-rule tests against the live project |
| `npm run test:e2e` | All browser tests (keep `npm run dev` running in another terminal) |
| `npm run screenshots` | Desktop and mobile screenshots into `test-results/` |

---

## 2. What is finished

### Phase 1 — Foundation
- Vite + React 19 (JavaScript), React Router, and Context API auth (`AuthProvider`, `useAuth`).
- Firebase Authentication:
  - register, login and logout;
  - the session survives a reload;
  - friendly error messages.
- Protected routes (`ProtectedRoute`) and guest-only routes (`GuestRoute`), with a redirect back to the page you asked for.
- Geoapify places and geocoding, plus OpenWeather by coordinates. Both have loading states and friendly
  errors (network, 401, 404, 429).

### Phase 2 — Design system, Explore, Profile
- **Design:** the approved Google Stitch design, in plain CSS tokens (`src/styles/global.css`) with Lucide icons.
  - Fonts: Plus Jakarta Sans, Spline Sans Mono, Noto Sans Arabic.
  - Pages: Home, Login, Register, Explore, Profile, 404, and Photo credits (`/credits`).
- **Explore:**
  - Search places by English or Arabic name.
  - Filter by mood, city (8 Saudi cities), budget, available time and category.
  - Live weather with indoor/outdoor advice.
  - Cost, hours and visit time are labelled **estimates**.
- **Saved plans:** save from Explore. On Profile, add a date and note or remove the plan.
- **Profile:** edit name, city, bio and favourite moods; privacy switches; profiles always private.
- **Photos:** only correctly licensed Wikimedia Commons photos, with credits. Places without a verified photo get a labelled
  generic illustration.

### Phase 3 — Social mood groups
- **Groups page:**
  - Shows real groups from Firestore.
  - Search by title or description.
  - Filter by mood, city, date and availability.
  - Shows Open/Full status, spots left and the organizer.
- **Create Group:**
  - Fields: title, description, mood, city, date and time (Saudi time), 2–10 participants including the
    organizer, and a **public meeting place**.
  - The meeting place is chosen from real Geoapify suggestions, each with a map link.
  - Full validation.
- **Group Details** changes with your role:
  - **Organizer:** edit the group (capacity can't go below the current members), cancel it with a
    confirmation, and accept or decline join requests. Never sees a join button.
  - **Participant:** sees their membership; cannot manage requests.
  - **Requester:** sees Pending or Declined, and can withdraw a pending request.
  - **Visitor:** "Request to Join" only for open, upcoming groups that aren't full.
- **Join workflow:**
  1. A request is created as pending, one per person per group.
  2. The organizer accepts or declines it.
  3. Accepting adds the member in a Firestore **transaction**, so capacity can never be exceeded, even
     when two approvals race for the last spot.
- **Profile:** created groups (with pending counts), joined groups, and my join requests with status.
- **Privacy:**
  - Join requests are visible only to the requester and the organizer.
  - City and favourite moods are shared with an organizer only if the user switches them on.
  - Other users only ever see display names, never emails.

All of these rules are enforced in `firestore.rules`, not just by hiding buttons.

---

## 3. Test results (last full run: 2026-12-12)

Browser tests ran in Microsoft Edge at desktop (1366px) and mobile (390px) widths.

| Suite | Result |
|---|---|
| Firestore rules — profiles and saved plans (`tests/e2e/rules.test.mjs`) | 39/39 |
| Firestore rules — groups and join requests (`tests/e2e/groups-rules.test.mjs`, 4 accounts) | 66/66 |
| Auth (`auth.test.mjs`) | 18/18 |
| Explore, all 8 cities × 4 moods (`explore.test.mjs`, `E2E_FULL=1`) | 27/27 |
| Profile and saved plans (`profile.test.mjs`) | 17/17 |
| Groups workflow (`groups.test.mjs`, 5 accounts) | 51/51 |
| Unit tests (`tests/unit/`) | 21/21 |
| Lint / production build | clean / passes (only a bundle-size warning) |

**About the tests:**
- **Browsers:** they use `playwright-core` with the browser already on your computer: Edge on Windows,
  Chrome elsewhere. Set `E2E_BROWSER=chrome` to choose, or `E2E_HEADED=1` to watch the browser.
- **Accounts:** each run creates throwaway `@example.com` accounts and deletes everything afterwards. Every
  account prints `CLEANUP OK` when its profile, plans, groups and join requests are confirmed removed.
- **Credentials:** the tests read `.env` at runtime. No keys are written into test files.

---

## 4. Firebase notes

**Project setup:**
- The Firebase project uses Email/Password sign-in and Cloud Firestore in production mode.
- **Security rules:** the current `firestore.rules` is **published**. If you change it:
  1. Paste it into Firebase console → Firestore Database → Rules → Publish.
  2. Run `npm run test:rules`.
- **Indexes:** none are needed. All queries use equality filters or `array-contains`, and sorting
  happens in the browser.

**Data model:** see `CLAUDE.md` → "Firestore data model" for every field.

| Collection | What it holds | Who can access it |
|---|---|---|
| `users/{uid}` | Private profiles | Owner only |
| `plans/{uid}_{placeId}` | Saved plans | Owner only; only date and note can change |
| `groups/{groupId}` | Outing groups | Any signed-in user can read; only the organizer can change |
| `joinRequests/{groupId}_{uid}` | Join requests | Requester and organizer only |

---

## 5. Where things are

```
src/pages/        one file per page (Home, Explore, Groups, CreateGroup, GroupDetails, Profile, ...)
src/components/   reusable UI, grouped by feature (common, layout, explore, groups, profile, ...)
src/services/     ALL Firebase / Geoapify / OpenWeather calls (pages never call them directly)
src/utils/        constants, validators, group/time helpers, place estimates, filters
src/styles/       global.css design tokens and shared classes
firestore.rules   security rules (published)
tests/unit/       node --test unit tests
tests/e2e/        browser + Firestore rule tests (helpers.mjs has shared setup/cleanup)
designs/          approved Google Stitch screenshots (our visual reference)
docs/requirements proposal PDF and instructor requirement screenshots
```

**Docs to read:**
- `CLAUDE.md`: coding rules and design system. Read it before changing anything.
- `REQUIREMENTS.md`: the requirement checklist.
- `IMPLEMENTATION_PLAN.md`: phase-by-phase progress, decisions and detailed test results.

---

## 6. Known limitations

- **Places data:**
  - Cost, opening hours and visit length are category **estimates**; the Geoapify free plan has no prices.
  - Most places have no photo of their own, so they show a labelled generic illustration.
- **Groups:**
  - No live updates or notifications: a request's new status shows when the group or Profile page is opened.
  - Members can't leave a group, and organizers can't remove an accepted member.
  - Participants' display names are visible to signed-in users who open the group. Users are told this
    before requesting.
  - The organizer's name is saved when the group is created and doesn't follow later profile renames.
- **Meeting places:** they must be picked from the suggestions, by design, so they stay public. Small
  cities such as AlUla have only 2–3.
- **Scale:** the Groups page loads all active groups at once, with no paging.
- **Cities:** only the 8 preset Saudi cities; free-text city search was deferred.
- **Performance:** the JavaScript bundle is about 960 KB and the hero photo about 1 MB (Phase 4).
- **Git history:** the GitHub repository is not published yet. This ZIP has no history, so **don't start a
  separate repository**. Wait for the shared repo, then commit there.

---

## 7. Remaining work

### Phase 4 — Quality and deployment (Week 14)
- [ ] Lazy-load routes (`React.lazy`) to shrink the bundle, and serve a smaller hero photo.
- [ ] Responsive pass on tablet widths, and a final mobile check of every page.
- [ ] Accessibility audit: keyboard-only use, colour contrast, screen-reader labels, especially on the group pages.
- [ ] Manual test checklist for every feature, run by each teammate.
- [ ] Deploy to Vercel or Netlify:
  - Add the 8 `VITE_*` variables in the hosting dashboard.
  - Add the live domain to Firebase → Authentication → Settings → Authorized domains.
  - Restrict the API keys to that domain where the provider allows it.
- [ ] Optional, if time allows: free-text city search, leaving a group, and live status updates.

### Phase 5 — Delivery (Week 15)
- [ ] README: final screenshots, the live link, team roles and individual contributions.
- [ ] 5–10 minute video demo. Suggested flow: register → Explore with filters and weather → save a plan →
      create a group → second account requests → organizer accepts → Profile sections.
- [ ] Live class presentation and rehearsal.
- [ ] Final GitHub repository with complete source and README.
