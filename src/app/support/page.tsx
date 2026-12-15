import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "../../components/legal-page";
import { APP_NAME, DEVELOPER_NAME, PLAY_STORE_URL, SUPPORT_EMAIL } from "../../site";

export const metadata: Metadata = {
  title: `Support — ${APP_NAME}`,
  description: `Get help with ${APP_NAME}: account, backup, subscription and bug reports.`,
};

const sections: LegalSection[] = [
  {
    title: "Contact us",
    body: (
      <>
        <p>
          Email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> for
          anything about {APP_NAME}. This is the address we read for support,
          privacy requests and billing problems.
        </p>
        <p>
          You can also reach us from inside the app, where the message is attached
          to your account automatically: open <strong>Profile → Support</strong>,
          pick a category (bug, billing, account or other) and send your message.
        </p>
      </>
    ),
  },
  {
    title: "Reporting a bug",
    body: (
      <>
        <p>To help us fix it quickly, include:</p>
        <ul>
          <li>What you expected to happen and what happened instead.</li>
          <li>The steps that reproduce it, in order.</li>
          <li>Your app version (Settings → About) and Android version.</li>
          <li>A screenshot if the problem is visual.</li>
        </ul>
        <p>
          Please never send your Google password. We will never ask for it, or for
          your Google account to be signed in on our devices.
        </p>
      </>
    ),
  },
  {
    title: "Account, data and deletion",
    body: (
      <>
        <p>
          To delete your account and all associated data, use the{" "}
          <Link href="/delete-account">account deletion page</Link> — no need to
          reinstall the app. What we store, how long we keep it and why is set out
          in the <Link href="/privacy">Privacy Policy</Link>.
        </p>
        <p>
          If your ledger looks wrong after signing in on a new device, remember
          that the device copy is the working copy and the cloud copy is the
          backup. Signing in with the same Google account restores that
          account&rsquo;s own records; a different Google account starts with a
          separate, empty ledger.
        </p>
      </>
    ),
  },
  {
    title: "Subscriptions and billing",
    body: (
      <>
        <p>
          Premium is billed by Google Play, so the actions below happen in the Play
          Store app, not in {APP_NAME}:
        </p>
        <ul>
          <li>
            <strong>Cancel:</strong> Play Store → Payments &amp; subscriptions →
            Subscriptions → {APP_NAME} → Cancel. Ads return at the end of the paid
            period.
          </li>
          <li>
            <strong>Refund:</strong> handled by Google Play under its refund policy.
            We cannot issue or reverse Play charges.
          </li>
          <li>
            <strong>Paid but ads still show:</strong> make sure you are signed in
            with the Google account that bought the subscription, then reopen the
            app so the entitlement can refresh. If it still does not work, email us
            with the approximate purchase date and we will check it with Google.
          </li>
        </ul>
        <p>
          If a subscription issue is blocking account deletion, tell us at{" "}
          {SUPPORT_EMAIL} and we will help.
        </p>
      </>
    ),
  },
  {
    title: "Backups, exports and moving phones",
    body: (
      <>
        <p>
          You can export a PDF or Excel report at any time from the reports
          section — do that before wiping a phone, changing accounts or deleting
          your account. Exports are generated on your device and leave it only when
          you choose to share them.
        </p>
        <p>
          Backup needs a connection: while offline, new entries stay on the device
          and sync when you are online again. If you have been offline for a long
          time, open the app once with a connection before switching phones.
        </p>
      </>
    ),
  },
  {
    title: "Response times",
    body: (
      <>
        <p>
          {DEVELOPER_NAME} is a small independent developer, so support is handled
          by a person rather than a queue. We aim to reply within a few working
          days, and within 30 days at the latest. Account deletion requests are
          actioned automatically 7 days after receipt, whether or not we have
          replied in between.
        </p>
        <p>
          For app updates and release notes, see the{" "}
          <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
            Google Play listing
          </a>
          .
        </p>
      </>
    ),
  },
];

export default function SupportPage() {
  return (
    <LegalPage
      title="Support"
      showContents={false}
      intro={
        <>
          <p>
            Help with <strong>{APP_NAME}</strong> — accounts, backups,
            subscriptions and bugs. Support is provided by {DEVELOPER_NAME}, the
            developer named on the Google Play listing.
          </p>
          <div className="my-6 rounded-2xl border-2 border-[#16A34A] bg-emerald-50 p-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-emerald-800">
              Email support
            </p>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-900/20 transition hover:bg-[#22C55E]"
            >
              {SUPPORT_EMAIL}
            </a>
            <p className="mt-3 text-sm text-emerald-900">
              Or use the in-app support chat: Profile → Support. Include your app
              version and a screenshot where it helps.
            </p>
          </div>
        </>
      }
      sections={sections}
    />
  );
}
