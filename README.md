# Smart Expense — Website

Marketing website for the Smart Expense Android app (local-first personal
finance tracker; every feature free, Premium removes ads).

Pages:

- `/` — landing page (hero, features, privacy-first explainer, Premium, FAQ)
- `/privacy` — privacy policy (needed for the Play Store listing)

## Run

```bash
npm install
npm run dev    # http://localhost:3000
```

## Before publishing — check these two values in `src/site.ts`

1. `PLAY_STORE_URL` — built from the app's `applicationId`
   (`com.bonnadev.smart_expense`). Confirm it resolves once the listing is live.
2. `SUPPORT_EMAIL` — currently a placeholder (`support@example.com`); replace
   with a real inbox. It appears on the Privacy page.

Also read through `/privacy` once before submitting it to Play Console — the
wording must match what the shipped app actually does.

## Build

```bash
npm run lint
npm run build
```
