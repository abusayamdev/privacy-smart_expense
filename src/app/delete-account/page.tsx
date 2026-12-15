import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "../../components/legal-page";
import { APP_NAME, DEVELOPER_NAME, PACKAGE_NAME, SUPPORT_EMAIL } from "../../site";

export const metadata: Metadata = {
  title: `Delete your account — ${APP_NAME}`,
  description: `How to request deletion of your ${APP_NAME} account and all associated data, with or without the app installed.`,
};

const requestHref = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
  `${APP_NAME} account deletion request`,
)}&body=${encodeURIComponent(
  "Please delete my account and all associated data.\n\nGoogle account email: \n",
)}`;

const sections: LegalSection[] = [
  {
    title: "How long it takes",
    body: (
      <>
        <p>
          Deletion requests are processed <strong>7 days</strong> after we receive
          them, so a request made by mistake can still be undone. Your account is
          locked out from the moment you request deletion. If you change your
          mind, sign in to the app before the 7 days are up and cancel the request
          — nothing has been deleted yet at that point.
        </p>
        <p>
          If you request deletion by email, we reply to confirm receipt, and we
          reply again once deletion is complete. If the request came from an email
          address we cannot match to an account, we will ask you to confirm from
          the Google account used in the app.
        </p>
      </>
    ),
  },
  {
    title: "Delete your account from inside the app",
    body: (
      <>
        <ol>
          <li>Open {APP_NAME} and make sure you are signed in.</li>
          <li>
            Go to <strong>Profile</strong> (the account section reached from the
            bottom navigation) and choose <strong>Delete account</strong>.
          </li>
          <li>
            Enter a reason if you want to (optional), confirm, and the request is
            registered immediately.
          </li>
        </ol>
        <p>
          The same option is available while the account is signed in even if the
          app is reinstalled, because the request is tied to your Google account,
          not the device.
        </p>
      </>
    ),
  },
  {
    title: "Request deletion without the app",
    body: (
      <>
        <p>
          Use the <strong>Request account deletion</strong> button above. It opens
          an email to {SUPPORT_EMAIL} with the subject and message already filled
          in — just add the Google account email address you used to sign in, and
          send it. You do not need to install or reopen the app, and you do not
          need to remember any account details beyond that email address.
        </p>
        <p>
          If you prefer, you can write to {SUPPORT_EMAIL} yourself with the subject
          &ldquo;{APP_NAME} account deletion request&rdquo;, and tell us the Google
          account email address you signed in with.
        </p>
      </>
    ),
  },
  {
    title: "What we delete",
    body: (
      <>
        <p>When a request completes, we delete:</p>
        <ul>
          <li>All financial records in your local ledger and in your cloud copy — accounts, transactions, transfers, categories, budgets, savings goals and contributions, recurring transactions, debts and notes.</li>
          <li>Your profile record (name, email address, profile photo URL, sign-up date and last-active time).</li>
          <li>Your Premium entitlement record and the Google Play purchase token stored for verification.</li>
          <li>Your AI assistant usage counts and quota.</li>
          <li>Your Firebase Authentication account, so you can no longer sign in to {APP_NAME} with it.</li>
        </ul>
        <p>
          The local copy is removed when you sign out or uninstall the app; we
          delete the cloud copy for you.
        </p>
      </>
    ),
  },
  {
    title: "What we keep, and why",
    body: (
      <>
        <ul>
          <li>
            <strong>Deletion request record</strong> — the fact that a request was
            made and completed, kept so we can answer &ldquo;did you delete
            it?&rdquo; questions. It does not include your ledger.
          </li>
          <li>
            <strong>Administrative audit logs</strong> — kept for security and
            accountability, as required to investigate abuse.
          </li>
          <li>
            <strong>Purchase records held by Google Play</strong> — Google keeps
            billing records for your subscription under Google&rsquo;s own
            policies. Deleting your {APP_NAME} account does not cancel the
            subscription itself; see the next section.
          </li>
          <li>
            <strong>Aggregate ad counters</strong> — impressions and clicks already
            counted are kept only as totals, with no name, email or account link.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "Before you delete: subscription and backup",
    body: (
      <>
        <p>
          <strong>Cancel Premium first.</strong> If you have the Premium
          subscription, cancel it in Google Play (Play Store → Payments &amp;
          subscriptions → Subscriptions) before or after requesting deletion.
          Deleting your {APP_NAME} account removes our record of the entitlement,
          but only Google Play can stop the recurring charge. If a subscription
          problem blocks your deletion, email {SUPPORT_EMAIL} and we will help.
        </p>
        <p>
          <strong>Keep a copy if you want one.</strong> Deletion is permanent and
          cannot be undone once processed. Export a PDF or Excel report from the
          app before you request deletion if you want to keep your records — after
          deletion we have nothing left to restore.
        </p>
      </>
    ),
  },
  {
    title: "Delete some data but keep your account",
    body: (
      <>
        <p>
          You do not have to delete your whole account to remove records. Inside
          the app you can delete individual transactions, accounts, budgets,
          goals, categories and notes, and those deletions sync to your cloud
          copy. If you want your ledger emptied but the account kept, email{" "}
          {SUPPORT_EMAIL} and ask for your financial data to be erased while the
          account stays active.
        </p>
      </>
    ),
  },
  {
    title: "Contact",
    body: (
      <>
        <p>
          {DEVELOPER_NAME}, developer of {APP_NAME} (<code>{PACKAGE_NAME}</code>).
          Deletion requests and questions: {SUPPORT_EMAIL}.
        </p>
        <p>
          See also the <Link href="/privacy">Privacy Policy</Link> for the full
          description of what we store and for how long.
        </p>
      </>
    ),
  },
];

export default function DeleteAccountPage() {
  return (
    <LegalPage
      title={`Delete your ${APP_NAME} account`}
      intro={
        <>
          <p>
            This page explains how to delete your <strong>{APP_NAME}</strong>{" "}
            account and all data associated with it, published by{" "}
            <strong>{DEVELOPER_NAME}</strong>. You can do it from inside the app
            or from this page — you do not need the app installed to request
            deletion.
          </p>
          <div className="my-6 rounded-2xl border-2 border-[#16A34A] bg-emerald-50 p-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-emerald-800">
              Request deletion without the app
            </p>
            <a
              href={requestHref}
              className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-900/20 transition hover:bg-[#22C55E]"
            >
              Request account deletion
            </a>
            <p className="mt-3 text-sm text-emerald-900">
              Opens an email to {SUPPORT_EMAIL} with the subject filled in. Add the
              Google account email you signed in with and send it. We confirm
              receipt and reply again when deletion is complete.
            </p>
          </div>
          <p className="text-sm text-slate-500">
            Deletion removes your account and the financial records attached to
            it. It is permanent once processed, and requests are actioned 7 days
            after receipt so mistakes can be undone.
          </p>
        </>
      }
      sections={sections}
    />
  );
}
