# Daily Schedule — PWA

A personal calendar with recurring routines, voice input, nightly planning, and reminders.
Data is saved on your device (localStorage). Installable to the iPhone Home Screen.

## Run it in ~10 minutes

```bash
npm install
npm run dev          # opens http://localhost:5173 — test it here first
```

## Deploy to Vercel (free, gives HTTPS — required for PWA install)

Option A — CLI (fastest):
```bash
npm install -g vercel
vercel               # log in, accept defaults; it detects Vite automatically
vercel --prod        # promotes to your live URL
```

Option B — GitHub:
1. `git init && git add . && git commit -m "schedule app"`
2. Push to a new GitHub repo.
3. In Vercel → New Project → import the repo. Framework preset: **Vite**. Deploy.

## Add to iPhone Home Screen
1. Open your Vercel URL in **Safari** on the iPhone.
2. Tap **Share** → **Add to Home Screen** → **Add**.
3. It launches full-screen like a real app.

## Notes
- **Voice**: uses the browser's built-in speech recognition. Allow mic access when asked. Works in Safari/Chrome.
- **Notifications**: tap "Enable notifications" in Settings. They fire while the app is open.
- **Data**: stored locally per device. To sync across devices / add real logins, swap localStorage for Supabase later (the data shapes already match your tables).

## Where things live
- `src/App.jsx` — the whole app
- `vite.config.js` — PWA manifest + service worker
- `public/` — app icons
