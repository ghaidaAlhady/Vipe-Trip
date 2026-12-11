# VibeTrip

Plan outings that match your mood. VibeTrip suggests places based on your **mood, city, available time and budget**,
shows the **weather**, and lets you **create or join small groups** of people who want the same kind of outing.

> University React project — Tarafh Al-Akor · Amal Al-Juhani · Mawaddah Al-Subhi · Ghaida Hadi

## Tech stack
React (Vite) · React Router · Context API · Firebase Authentication & Firestore · Geoapify Places API · OpenWeather API · CSS3

## Getting started

### 1. Requirements
- Node.js 20 or newer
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
1. Sign up or log in.
2. Choose a mood and city on **Explore** to see suggested places and current weather.
3. *(Coming soon)* Save plans, create groups and request to join groups.

## Project structure
See [CLAUDE.md](CLAUDE.md) for folder structure and coding guidelines,
[REQUIREMENTS.md](REQUIREMENTS.md) for the feature checklist and
[IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md) for progress.

## Deployment
Deploy to Vercel or Netlify, add the same `VITE_*` environment variables in the hosting dashboard,
and add the deployed domain to Firebase → Authentication → Settings → Authorized domains.
SPA routing is handled by `vercel.json` / `public/_redirects`.
