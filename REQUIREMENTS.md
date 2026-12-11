# VibeTrip — Requirements Checklist

Legend: `[x]` done and verified · `[~]` foundation in place, needs completion · `[ ]` not started.
Sources: instructor project guidelines (screenshots) and the VibeTrip proposal (`docs/requirements/`).

## 1. Instructor core requirements (mandatory)

### User Authentication
- [x] User registration (Firebase email/password) with validation — verified end-to-end
- [x] Login system (friendly errors, redirect back to requested page) — verified
- [x] Secure password handling (delegated to Firebase Auth; never stored by the app)
- [x] Session management (session survives page reload) — verified
- [ ] User profile management (view + edit name, city, bio, favorite mood, privacy)
- [x] Logout — verified

### Protected Routes
- [x] Route protection based on authentication (`ProtectedRoute`)
- [x] Redirect unauthenticated users to `/login` (and back after login)
- [ ] Role-based access control: only the group organizer can accept/decline requests and edit the group
- [x] Proper navigation guards (`GuestRoute` keeps signed-in users away from login/register)

### External API Integration
- [x] Geoapify Places + Geocoding API — verified live for 4 moods × 8 Saudi cities (all return results)
- [x] OpenWeather Current Weather API (by coordinates) — verified live for all 8 Saudi cities
- [x] Error handling for API calls — verified: network failure, 400, 401 invalid key, 429 rate limit, city not found; one API failing does not hide the other
- [x] Loading states and user feedback — verified (spinner, disabled "Searching..." button)
- [x] Data processing and display (places → cards with English/local name + matched category; weather → temp, feels-like, humidity, wind, indoor/outdoor advice)

## 2. Instructor technical specifications
- [x] React (latest), React Router, CSS3, Hooks + Context API, fetch()
- [x] Well-organized component hierarchy and folder structure
- [x] Separate files for components, styles and utilities
- [x] Clear naming conventions, modular reusable components
- [~] Clean, readable, well-commented code (maintain throughout)
- [~] Proper error handling (maintain throughout)
- [~] Responsive design for mobile (base layout + mobile navbar done; full pass pending)
- [ ] Performance optimization (route code-splitting / lazy loading; bundle currently > 500 kB)
- [~] Accessibility considerations (labels, aria, focus styles; full audit pending)
- [~] Form validation (auth forms done; group/profile forms pending)
- [x] Loading indicators
- [x] Error messages and user feedback
- [ ] Search and filtering capabilities
- [~] Data persistence (Firestore): private `users` profile doc created on sign-up and protected by rules — verified; plans/groups pending

## 3. Proposal features (VibeTrip-specific)
- [~] User accounts: register, log in, log out verified; profile editing pending
- [x] Mood selection: Relax, Adventure, Fun, Culture (Home → Explore preselects mood)
- [ ] Personalized outing suggestions by **mood, city, available time and budget** (mood + city done)
- [ ] Social mood groups: create group with mood, city, date, max participants (≤10), description
- [ ] Find and join groups: browse by mood/city, see available spots, request to join
- [ ] Organizer accepts or declines join requests
- [ ] Group meeting suggestions: recommend public meeting places (Geoapify)
- [ ] Saved plans: save outings; view saved plans in profile
- [ ] View groups the user created or joined
- [x] Weather information with indoor/outdoor recommendation and reason (heat, cold, wind, dust, sand, rain…) — verified
- [ ] Search and filters for places and groups (mood, location, date, other)
- [ ] Privacy: profiles/plans private by default, no live locations, public meeting places only

## 4. Pages (proposal §7)
- [~] Home — intro, mood options, discover places/groups buttons
- [~] Explore — suggested places with search, filters and details
- [ ] Groups — list with mood, date, city, available spots (placeholder exists)
- [ ] Create Group — form (placeholder exists)
- [ ] Group Details — requests, participants, meeting place (placeholder exists)
- [~] Profile — user details, saved outings, joined/created groups
- [x] Login / Register / 404

## 5. Final deliverables (Week 15)
- [ ] GitHub repository with complete source code and README
- [ ] Live demo deployed (Vercel or Netlify)
- [~] Documentation: installation and usage instructions (README started)
- [ ] Video demo (5–10 minutes)
- [ ] Live presentation in class
- [ ] Individual contributions documented
