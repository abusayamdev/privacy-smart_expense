# Smart Expense — Website

Public site for the Smart Expense Android app (`com.bonnadev.smart_expense`):
landing page plus every page Google Play asks for.

| Route             | What it is                                   | Used in Play Console        |
| ----------------- | -------------------------------------------- | --------------------------- |
| `/`               | Landing page                                 | Website field (store listing) |
| `/privacy`        | Privacy Policy                               | App content → Privacy policy |
| `/delete-account` | Account & data deletion                      | Data safety → Data deletion |
| `/terms`          | Terms of Service                             | Optional, recommended       |
| `/support`        | Support and contact                          | Store listing contact       |

## Step 1 — edit `src/site.ts`

Every page reads from this one file. Replace:

- `SITE_URL` — the domain the site is deployed on (no trailing slash).
- `SUPPORT_EMAIL` — real inbox. Currently `support@example.com`.
- `DEVELOPER_NAME` — must match the developer name on the Play listing.
- `PLAY_STORE_URL` — built from the package name; confirm it resolves.
- `JURISDICTION` — used in the Terms.
- `LAST_UPDATED` — date shown on each legal page.

`URLS` below them derives the exact URLs to paste into Play Console.

## Step 2 — paste the URLs into Play Console

| Play Console field                         | Value                            |
| ------------------------------------------ | -------------------------------- |
| Store listing → Contact details → Website  | `SITE_URL`                       |
| App content → Privacy policy               | `URLS.privacy`                   |
| App content → Data safety → Data deletion  | `URLS.deleteAccount`             |
| Store settings → Contact email             | `SUPPORT_EMAIL`                  |

The privacy policy must also be reachable **inside the app** — Play requires a
link or the text in-app as well. Add it to the app's Settings → About or Profile
screen pointing at `URLS.privacy`, and the deletion route at
`URLS.deleteAccount`.

## Step 3 — if you show AdMob ads

AdMob looks for `app-ads.txt` at the root of the website listed on your Play
listing. Once you know your AdMob publisher ID, add `public/app-ads.txt`:

```
google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0
```

(replace `pub-…` with your own publisher ID, no comments in that file).

## Keep the policy and the Data safety form in agreement

`/privacy` describes what the shipped app actually does: Google Sign-In, local
database + Firestore backup, AdMob with Google's consent form, Play billing,
the Gemini/OpenAI assistant, in-app support chat with 7-day retention, and
account deletion with a 7-day grace period. If the app changes, update
`/privacy` and the Data safety form together — a mismatch is the most common
cause of a policy rejection.

## Run

```bash
npm install
npm run dev    # http://localhost:3000
```

## Build

```bash
npm run lint
npm run build
```
