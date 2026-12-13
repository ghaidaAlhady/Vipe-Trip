# VibeTrip

Plan outings that match your mood. VibeTrip suggests places based on your **mood, city, available time and budget**,
shows the **weather**, and lets you **create or join small groups** of people who want the same kind of outing.

> University React project — Tarafh Al-Akor · Amal Al-Juhani · Mawaddah Al-Subhi · Ghaida Hadi

## Tech stack
React (Vite) · React Router · Context API · Firebase Authentication & Firestore · Geoapify Places API · OpenWeather API · CSS3

## Getting started

### 1. Requirements
- Node.js 22.12 or newer
- Free accounts: [Firebase](https://console.firebase.google.com), [Geoapify](https://myprojects.geoapify.com), [OpenWeather](https://home.openweathermap.org)

### 2. Install
```bash
git clone <repository-url>
cd vibeTrip
npm install
```

### 3. Configure environment variables
Copy `.env.example` to `.env` and fill in your keys:
```bash
cp .env.example .env
```
- **Firebase:** create a project → add a Web app → copy the config values. Enable **Authentication → Email/Password**
  and create a **Firestore Database**. Paste the contents of `firestore.rules` into Firestore → Rules.
- **Geoapify:** create a project and copy its API key.
- **OpenWeather:** copy your API key (new keys can take up to ~2 hours to activate).

### 4. Run
```bash
npm run dev       # http://localhost:5173
npm run build     # production build
npm run lint
```

## Usage
1. Sign up or log in (password: 8+ characters with letters and numbers).
2. On **Explore**, pick a mood and city, then narrow results by budget, available time, category or name.
   The weather card tells you whether it is an outdoor-friendly or indoor day.
   Cost, opening hours and visit time are **estimates** based on the place category.
3. Save places with the bookmark button; on **Profile** add a date and note, or remove them.
4. Edit your profile and privacy settings on **Profile** (profiles are always private).
5. On **Groups**, search and filter outing groups by mood, city, date and availability, or **Create Group**:
   pick a mood, city, date and time (Saudi time), capacity (2–10 including you) and a **public meeting place**
   suggested from real map data.
6. Open a group to **request to join**. The organizer accepts or declines; accepted people appear in the
   participant list. Organizers can edit or cancel their group. Your groups and requests are on your **Profile**.

## Testing
Test scripts never contain credentials: they read `.env` at runtime and use throwaway
`@example.com` accounts that are deleted afterwards. Browser tests use `playwright-core` with the
installed Microsoft Edge (Windows) or Chrome — no extra browser download.
```bash
npm run test:unit    # validators, weather advice, place estimates/filters, photo rules, request cache
npm run test:rules   # Firestore security rules (publish firestore.rules first)
npm run dev          # keep running in another terminal, then:
npm run test:e2e     # rules + group rules + auth + explore + profile + groups + responsive/accessibility tests
npm run screenshots  # desktop + mobile screenshots in test-results/screenshots
```
Set `E2E_FULL=1` to search all 8 cities x 4 moods, `E2E_HEADED=1` to watch the browser, or `E2E_SHOTS=1` to save
screenshots of every page at 5 widths.

To measure the production build (download size, loading times, API requests): `npm run build`, then `npm run measure`.
To test by hand, follow [MANUAL_TEST_CHECKLIST.md](MANUAL_TEST_CHECKLIST.md).

## Credits
Photos are from Wikimedia Commons under free licences; authors and licences are listed on the
in-app **Photo credits** page (`/credits`). Drawings on place cards are our own. Place data © OpenStreetMap contributors via Geoapify.

## Project structure
New teammates: start with [HANDOVER.md](HANDOVER.md) (setup, features, test results, next tasks).
See [CLAUDE.md](CLAUDE.md) for folder structure and coding guidelines,
[REQUIREMENTS.md](REQUIREMENTS.md) for the feature checklist and
[IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md) for progress.

## Deployment
See [DEPLOYMENT.md](DEPLOYMENT.md) for Vercel and Netlify. The app is not deployed yet.
