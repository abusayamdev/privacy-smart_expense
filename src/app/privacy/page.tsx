import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "../../components/legal-page";
import { APP_NAME, DEVELOPER_NAME, PACKAGE_NAME, SUPPORT_EMAIL } from "../../site";

export const metadata: Metadata = {
  title: `Privacy Policy — ${APP_NAME}`,
  description: `How ${APP_NAME} collects, uses, stores and deletes your information, including Google Sign-In, cloud backup, ads and the AI assistant.`,
};

const mail = (
  <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
);

const sections: LegalSection[] = [
  {
    title: "Who we are",
    body: (
      <>
        <p>
          {APP_NAME} (package name <code>{PACKAGE_NAME}</code>) is a personal
          finance app for Android, published on Google Play by{" "}
          <strong>{DEVELOPER_NAME}</strong> (&ldquo;we&rdquo;, &ldquo;us&rdquo;).
          This privacy policy explains what we do with information when you use
          the app and this website.
        </p>
        <p>
          Privacy contact: {mail}. This is the address to use for any question,
          request or complaint about your data.
        </p>
      </>
    ),
  },
  {
    title: "Scope",
    body: (
      <p>
        This policy covers the {APP_NAME} Android app and the pages on this
        website. It does not cover Google Play itself or any other service you
        reach from a link — those have their own privacy policies. It applies to
        everyone who installs the app, in every country, and describes the same
        practices worldwide.
      </p>
    ),
  },
  {
    title: "Summary of the data we handle",
    body: (
      <>
        <p>
          This table is a summary. The sections that follow describe each item in
          full and are the authoritative version.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-300 text-slate-700">
                <th className="py-2 pr-3 font-semibold">Data</th>
                <th className="py-2 pr-3 font-semibold">Why</th>
                <th className="py-2 font-semibold">Shared with</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b border-slate-200">
                <td className="py-2 pr-3">Google account: name, email, profile photo, account ID</td>
                <td className="py-2 pr-3">Sign-in, identifying your own data, support</td>
                <td className="py-2">Google Firebase</td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="py-2 pr-3">Financial records you enter: transactions, accounts, transfers, categories, budgets, savings goals, recurring entries, debts, notes</td>
                <td className="py-2 pr-3">The app&rsquo;s core function; backup and restore</td>
                <td className="py-2">Google Firebase (your own account only)</td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="py-2 pr-3">Support messages and email</td>
                <td className="py-2 pr-3">Answering your request</td>
                <td className="py-2">Google Firebase</td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="py-2 pr-3">Questions you type in the AI assistant</td>
                <td className="py-2 pr-3">Generating an answer</td>
                <td className="py-2">Google (Gemini) or OpenAI</td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="py-2 pr-3">Advertising ID and ad interaction data</td>
                <td className="py-2 pr-3">Showing and measuring ads in the free version</td>
                <td className="py-2">Google AdMob</td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="py-2 pr-3">Purchase and subscription status</td>
                <td className="py-2 pr-3">Verifying Premium and removing ads</td>
                <td className="py-2">Google Play</td>
              </tr>
              <tr>
                <td className="py-2 pr-3">App version, language, time zone, last-active time</td>
                <td className="py-2 pr-3">Reminders, currency suggestion, security, aggregate usage counts</td>
                <td className="py-2">Google Firebase</td>
              </tr>
            </tbody>
          </table>
        </div>
      </>
    ),
  },
  {
    title: "Information you give us",
    body: (
      <>
        <p>
          <strong>Google account.</strong> Signing in with Google is required to
          use the app. Through Google Sign-In and Firebase Authentication we
          receive your Google account identifier, name, email address and profile
          photo URL. We store these in your profile record so the app can tell
          whose data is whose, and so support can find your account if you write
          to us. We never receive your Google password.
        </p>
        <p>
          <strong>Financial records.</strong> Everything you enter is stored: accounts
          and opening balances, transactions, transfers, categories, budgets,
          savings goals and contributions, recurring transactions, debts you
          record, notes, your chosen currency and the exchange rates you set.
        </p>
        <p>
          <strong>Other people&rsquo;s names.</strong> If you record a debt or a
          note that mentions someone by name, that name is stored as part of your
          records. You are responsible for having a lawful reason to record
          information about another person.
        </p>
        <p>
          <strong>Support messages.</strong> If you contact us through the
          in-app support chat or by email, we receive the message, the category
          you pick (bug, billing, account, other) and your email address.
        </p>
        <p>
          <strong>AI assistant questions.</strong> If you use the AI assistant, the
          text you send — plus the short recent conversation the app keeps for
          context — is transmitted to our server and on to the AI provider, as
          described in section 11.
        </p>
      </>
    ),
  },
  {
    title: "Information collected automatically",
    body: (
      <>
        <ul>
          <li>
            <strong>App and device context:</strong> app version, language,
            device time zone (used to schedule reminders at the right local time)
            and your device country (used only to suggest a starting currency).
          </li>
          <li>
            <strong>Activity timestamps:</strong> an approximate &ldquo;last
            active&rdquo; time, written at most once a day, so we can count daily
            and monthly active users without any analytics SDK.
          </li>
          <li>
            <strong>Advertising data:</strong> your advertising identifier, and
            information about ad requests, impressions and clicks — see section 10.
          </li>
          <li>
            <strong>Ad campaign counters:</strong> when an in-app campaign banner is
            shown or tapped, the app sends a counter to our server. Counters are
            stored in aggregate buckets, and your account ID is used only to pick a
            bucket — it is not stored alongside the counts, and no name or email is
            kept with them.
          </li>
          <li>
            <strong>Security signals:</strong> Firebase App Check attestation data is
            used to confirm that requests come from a genuine, unmodified copy of
            the app.
          </li>
        </ul>
        <p>
          The app contains no third-party analytics SDK and no crash-reporting
          SDK. We do not collect your location, contacts, calendar, SMS, call
          logs or microphone audio.
        </p>
      </>
    ),
  },
  {
    title: "Information we do not collect",
    body: (
      <>
        <ul>
          <li>Bank credentials, card numbers, account logins or statements — the app never connects to your bank.</li>
          <li>Payment card details — subscriptions are billed by Google Play, which we never see.</li>
          <li>Your photos, camera or files during normal use. Only an administrator, inside the app&rsquo;s hidden admin console, can pick an image for an in-app campaign banner; such images are uploaded to our storage and contain no user content.</li>
          <li>Precise or background location, contacts, calendar, SMS, call logs or microphone.</li>
          <li>Health data or biometric data.</li>
        </ul>
      </>
    ),
  },
  {
    title: "How we use your information",
    body: (
      <>
        <ul>
          <li>To sign you in and keep your data separate from other accounts.</li>
          <li>To run the app: balances, budgets, goals, transfers, analytics, reports and reminders.</li>
          <li>To back up your records to your own cloud copy and restore them on another device.</li>
          <li>To answer AI assistant questions and enforce per-user daily limits.</li>
          <li>To answer support requests and investigate reports of abuse.</li>
          <li>To show ads in the free version and measure them, and to verify and honour Premium so ads stop.</li>
          <li>To protect the service: rate limiting, fraud and abuse prevention, and secure server-side checks of subscription entitlements.</li>
          <li>To produce aggregate usage counts (for example, how many people used the app this month) that cannot identify you.</li>
          <li>To meet legal obligations and enforce our Terms of Service.</li>
        </ul>
        <p>
          We do not use your financial records to build advertising profiles, and
          we do not sell personal information.
        </p>
      </>
    ),
  },
  {
    title: "Legal bases (EEA, UK and Switzerland)",
    body: (
      <>
        <p>Where data protection law requires a legal basis, we rely on:</p>
        <ul>
          <li><strong>Performance of a contract</strong> — to provide the app you asked for, including sign-in, local recording and cloud backup.</li>
          <li><strong>Legitimate interests</strong> — keeping the service secure, preventing abuse and fraud, and understanding aggregate usage in a way that does not identify you.</li>
          <li><strong>Consent</strong> — for personalised advertising and other ad-related processing where the law requires it. You can change or withdraw this at any time through the &ldquo;Privacy options&rdquo; entry in the app&rsquo;s Settings, which opens Google&rsquo;s consent form.</li>
          <li><strong>Legal obligation</strong> — where we must keep or disclose data to comply with the law.</li>
        </ul>
      </>
    ),
  },
  {
    title: "Local-first storage and cloud backup",
    body: (
      <>
        <p>
          Your ledger is stored first in a database on your device, and the app
          reads from that copy, which is why it works offline. When you are signed
          in, changes are also mirrored to a private cloud copy in Cloud Firestore
          under your own account, so that signing in on a new device can restore
          them.
        </p>
        <p>
          The device copy stays authoritative while you use the app; the cloud
          copy is kept in step in the background. Each Google account gets its own
          separate local database, so signing in with a second account on the same
          device never shows the first account&rsquo;s ledger. Cloud data is
          protected by Firestore security rules that let a signed-in user reach
          only their own records.
        </p>
      </>
    ),
  },
  {
    title: "Advertising and your choices",
    body: (
      <>
        <p>
          The free version of {APP_NAME} shows ads served by{" "}
          <strong>Google AdMob</strong>. AdMob and its partners may process your
          advertising identifier, device and app information, approximate region
          and ad interaction data to select, deliver and measure ads.
        </p>
        <p>
          Where the law requires consent (for example in the EEA and the UK), the
          app asks for it through Google&rsquo;s consent management platform
          before personalised ads are shown. You can review or change those
          choices at any time in the app: <strong>Settings → Privacy options</strong>.
          On Android you can also reset or delete your advertising ID in your
          device settings.
        </p>
        <p>
          Premium removes ads, so no ad requests are made for Premium
          subscribers. Learn how Google uses data from apps that use its
          advertising services at{" "}
          <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
            policies.google.com/technologies/partner-sites
          </a>
          .
        </p>
      </>
    ),
  },
  {
    title: "AI assistant",
    body: (
      <>
        <p>
          The AI assistant sends the question you type, together with a short
          recent conversation kept only in the app&rsquo;s memory, to our server,
          which forwards it to a third-party AI provider — <strong>Google
          (Gemini)</strong> by default, and <strong>OpenAI</strong> for models
          offered to Premium users. The answer is returned to your device.
        </p>
        <p>
          We do not store your questions or answers in our database. We keep a
          daily usage counter per account so the free quota can be enforced, and
          that counter is deleted with your account. Do not type anything into the
          assistant that you would not send to a third-party AI service; the
          provider&rsquo;s handling of the request is governed by its own terms.
        </p>
      </>
    ),
  },
  {
    title: "Support conversations",
    body: (
      <>
        <p>
          Messages you send through in-app support are stored with your account ID
          and email address so we can reply and keep a record of the thread.
          Support threads and their messages are automatically deleted{" "}
          <strong>7 days</strong> after the conversation is closed. If you would
          rather not use the in-app chat, email {mail} instead.
        </p>
      </>
    ),
  },
  {
    title: "Staff access and audit logging",
    body: (
      <>
        <p>
          A small number of administrators can access account-level information —
          your profile record (name, email, photo URL, sign-up date, last-active
          time, suspension status) and, where relevant, support threads and
          deletion requests — to provide support, handle subscription problems and
          investigate abuse. Administrators cannot read the contents of your
          ledger from the admin console.
        </p>
        <p>
          Every administrative action is written to an audit log recording which
          administrator did what and when. Access is limited by role and
          enforced on the server.
        </p>
      </>
    ),
  },
  {
    title: "Service providers and other sharing",
    body: (
      <>
        <p>
          We do not sell your personal information and we do not share it for
          cross-context behavioural advertising outside the ad services described
          above. We share data only with the providers needed to run the app:
        </p>
        <ul>
          <li>
            <strong>Google Firebase</strong> (Authentication, Cloud Firestore, Cloud
            Functions, Cloud Storage, Remote Config, App Check) — sign-in, storage,
            server logic and security.{" "}
            <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer">
              Firebase privacy information
            </a>
            .
          </li>
          <li>
            <strong>Google AdMob and Google&rsquo;s consent management platform</strong> — ads and ad consent in the free version.
          </li>
          <li>
            <strong>Google Play</strong> — app distribution, sign-in and subscription billing.
          </li>
          <li>
            <strong>Google (Gemini API)</strong> and, for some Premium models,{" "}
            <strong>OpenAI</strong> — generating AI assistant answers.
          </li>
        </ul>
        <p>
          We may also disclose data if the law requires it, if it is necessary to
          protect someone&rsquo;s safety, to investigate fraud or abuse, or as part
          of a merger or sale of the business (in which case this policy continues
          to apply until a new one is published).
        </p>
      </>
    ),
  },
  {
    title: "International data transfers",
    body: (
      <>
        <p>
          Our providers operate globally, so your data may be stored or processed
          in a country other than yours, including the United States. Where data
          leaves the EEA, the UK or Switzerland, our providers rely on recognised
          safeguards such as the European Commission&rsquo;s Standard Contractual
          Clauses and the EU–US Data Privacy Framework. You can ask us for more
          detail using the contact address in section 25.
        </p>
      </>
    ),
  },
  {
    title: "How long we keep data",
    body: (
      <>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[20rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-300 text-slate-700">
                <th className="py-2 pr-3 font-semibold">Data</th>
                <th className="py-2 font-semibold">Kept for</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b border-slate-200">
                <td className="py-2 pr-3">Financial records on your device and in your cloud copy</td>
                <td className="py-2">Until you delete them or delete your account</td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="py-2 pr-3">Account and profile record</td>
                <td className="py-2">Until your account is deleted</td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="py-2 pr-3">Deleted items (kept as a deletion marker so the deletion can sync to your other devices)</td>
                <td className="py-2">Until your account is deleted</td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="py-2 pr-3">Support threads</td>
                <td className="py-2">7 days after the thread is closed</td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="py-2 pr-3">AI usage counters and quotas</td>
                <td className="py-2">Deleted with your account</td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="py-2 pr-3">Ad campaign impression and click counters</td>
                <td className="py-2">Aggregate only; not linked to your name or email</td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="py-2 pr-3">Deletion request record</td>
                <td className="py-2">Kept as a record that the request was completed</td>
              </tr>
              <tr>
                <td className="py-2 pr-3">Administrative audit logs</td>
                <td className="py-2">Retained for security and accountability</td>
              </tr>
            </tbody>
          </table>
        </div>
      </>
    ),
  },
  {
    title: "Account and data deletion",
    body: (
      <>
        <p>
          You can request deletion of your account and all associated data from
          inside the app, or from this website if you no longer have the app.
          Requests are processed <strong>7 days</strong> after you submit them, so
          that a mistaken tap can be undone. You can cancel a pending request by
          signing in and cancelling it before the 7 days are up.
        </p>
        <p>
          When a request completes, we delete your financial records, your profile
          record, your subscription entitlement and stored purchase token, your AI
          usage counters and your Firebase Authentication account. Data held by
          Google Play about your purchases stays with Google under Google&rsquo;s
          own policies, and audit logs are retained for security. Full detail and
          the request route are on the{" "}
          <Link href="/delete-account">account deletion page</Link>.
        </p>
      </>
    ),
  },
  {
    title: "Security",
    body: (
      <>
        <p>
          Data moves over encrypted connections (HTTPS/TLS). Cloud records are
          protected by security rules that limit every signed-in user to their own
          data, and Premium entitlements can only be written by our server after
          Google Play verification — never by the app. Requests from the app are
          checked with Firebase App Check, and sensitive operations are rate
          limited.
        </p>
        <p>
          No system is perfectly secure. Your device&rsquo;s own lock screen is
          the main protection for the copy stored locally, so keep your device
          protected and your Google account secured with a strong password and
          two-step verification.
        </p>
      </>
    ),
  },
  {
    title: "Your rights",
    body: (
      <>
        <p>
          Depending on where you live, you may have the right to access, correct,
          download, delete, restrict or object to the processing of your data, and
          to withdraw consent for personalised ads. Many of these are available
          directly in the app — you can edit any record, export reports, and
          delete your account.
        </p>
        <p>
          To make a request, email {mail}. We will respond within the time your
          law requires, usually 30 days, and we may need to verify that the
          account is yours first. If you are in the EEA or the UK you may also
          complain to your local data protection authority. We do not sell
          personal information or share it for cross-context behavioural
          advertising, so there is nothing to opt out of under &ldquo;Do Not
          Sell&rdquo; rules, but you can still contact us about any California or
          other US state privacy right, including the right to know and the right
          to delete.
        </p>
      </>
    ),
  },
  {
    title: "Children",
    body: (
      <>
        <p>
          {APP_NAME} is a general-audience personal finance app and is not
          directed to children. We do not knowingly collect personal information
          from children under 13 (or the minimum age in your country). If you
          believe a child has created an account, contact us and we will delete it.
        </p>
      </>
    ),
  },
  {
    title: "Third-party links and services",
    body: (
      <>
        <p>
          This website and the app may link to services we do not control, such as
          Google Play or Google&rsquo;s advertising policies. Their handling of your
          data is governed by their own privacy policies, which we recommend
          reading.
        </p>
      </>
    ),
  },
  {
    title: "Google API Services — Limited Use",
    body: (
      <>
        <p>
          {APP_NAME}&rsquo;s use of information received from Google APIs adheres
          to the{" "}
          <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer">
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements. Google user data obtained
          through sign-in is used only to operate the features described in this
          policy. It is not sold, not used for advertising, and not used to train
          generalised AI or machine-learning models.
        </p>
      </>
    ),
  },
  {
    title: "Not financial advice",
    body: (
      <>
        <p>
          The app, its reports and the AI assistant provide record-keeping and
          information, not financial, tax, legal or investment advice. Figures are
          based on what you enter, and currency conversions use rates you set
          yourself, so they are estimates.
        </p>
      </>
    ),
  },
  {
    title: "Changes to this policy",
    body: (
      <>
        <p>
          We may update this policy as the app changes. The current version is
          always on this page, with the date at the top. If a change materially
          affects how we use your data, we will make that clear in the app or on
          this page before it takes effect.
        </p>
      </>
    ),
  },
  {
    title: "Contact us",
    body: (
      <>
        <p>
          Questions, requests or complaints about privacy: {mail}.
        </p>
        <p>
          {DEVELOPER_NAME} — developer of {APP_NAME} ({PACKAGE_NAME}).
        </p>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={
        <>
          <p>
            <strong>{APP_NAME}</strong> is a local-first personal finance tracker.
            Your ledger is stored on your device first, backed up to a private
            cloud copy under your own Google account, and the free version shows
            ads. This policy sets out exactly what that means.
          </p>
          <p>
            This policy is published by {DEVELOPER_NAME}, the developer named on
            the {APP_NAME} Google Play listing, and applies to the app and this
            website.
          </p>
        </>
      }
      sections={sections}
    />
  );
}
