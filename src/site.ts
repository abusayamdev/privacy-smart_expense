// ─────────────────────────────────────────────────────────────────────────────
// EDIT THIS FILE ONLY. Every page reads from here.
// Replace each value, then the whole site is consistent.
// ─────────────────────────────────────────────────────────────────────────────

/** Public URL where this site is deployed, no trailing slash. */
export const SITE_URL = "https://smart-expense.example.com";

export const APP_NAME = "Smart Expense";

/** Must match the developer name on your Play Store listing, word for word. */
export const DEVELOPER_NAME = "BonnaDev";

export const PACKAGE_NAME = "com.bonnadev.smart_expense";

/** Support inbox — required on the Privacy Policy and the deletion page. */
export const SUPPORT_EMAIL = "support.bonnadev@gmail.com";

/** Used by the Terms' governing-law clause. */
export const JURISDICTION = "Bangladesh";

/** Play Console → Store settings → Store listing contact details. */
export const PLAY_STORE_URL =
  `https://play.google.com/store/apps/details?id=${PACKAGE_NAME}`;

/** Date shown at the top of each legal page. */
export const LAST_UPDATED = "16 December 2026";

/**
 * URLs to paste into Play Console. Paths are fixed by the pages in src/app,
 * so these only change if you move the site to another domain.
 */
export const URLS = {
  privacy: `${SITE_URL}/privacy`,
  terms: `${SITE_URL}/terms`,
  deleteAccount: `${SITE_URL}/delete-account`,
  support: `${SITE_URL}/support`,
} as const;
