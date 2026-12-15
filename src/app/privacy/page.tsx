import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SUPPORT_EMAIL } from "../../site";

export const metadata: Metadata = {
  title: "Privacy Policy — Smart Expense",
  description:
    "How Smart Expense handles your account information, financial data, ads and subscriptions.",
};

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-semibold text-[#0F172A]">{title}</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-slate-600 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <div className="flex flex-1 flex-col bg-white">
      <header className="border-b border-slate-200">
        <nav className="mx-auto flex w-full max-w-3xl items-center justify-between px-6 py-5">
          <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight text-[#0F172A]">
            <Image src="/logo.png" alt="" width={32} height={32} className="rounded-lg" aria-hidden="true" />
            Smart Expense
          </Link>
          <Link href="/" className="text-sm font-medium text-[#16A34A] underline-offset-4 hover:underline">
            ← Back to home
          </Link>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-3xl px-6 py-12">
        <h1 className="text-3xl font-bold tracking-tight text-[#0F172A]">Privacy Policy</h1>
        <p className="mt-2 text-sm text-slate-500">
          Effective: December 2026 · Last updated: December 2026
        </p>
        <p className="mt-6 leading-relaxed text-slate-600">
          This policy explains what Smart Expense (the &ldquo;app&rdquo;) does with
          information when you use it. The short version: your financial ledger
          is stored on your device first, syncs to a private cloud copy under
          your own Google account for backup, and the free version shows ads.
          We do not sell your personal information.
        </p>

        <Section title="1. Information we store">
          <ul>
            <li>
              <strong className="text-slate-800">Account information.</strong> Signing
              in with Google is required to use the app. Google provides account
              identifiers and basic profile information (such as your name and
              email address) through Firebase Authentication, which we use to
              identify your account.
            </li>
            <li>
              <strong className="text-slate-800">Financial data you enter.</strong>{" "}
              Transactions, accounts, transfers, budgets, savings goals,
              categories, currencies and exchange rates that you create in the app.
              This data is stored in a local database on your device, and mirrored
              to Cloud Firestore under your account so it can be backed up and
              restored on another device where you sign in.
            </li>
            <li>
              <strong className="text-slate-800">Subscription status.</strong> If you
              subscribe to Premium through Google Play, your purchase is verified
              by our server-side Cloud Functions and your Premium entitlement is
              stored against your account. Payment details are handled by Google
              Play — we never see or store your card number.
            </li>
            <li>
              <strong className="text-slate-800">Technical data.</strong> We use
              Firebase services (Authentication, Firestore, Remote Config and App
              Check) to operate, secure and configure the app.
            </li>
          </ul>
        </Section>

        <Section title="2. Advertising">
          <p>
            The free version shows ads served by Google AdMob. AdMob may collect
            and process an advertising identifier, device and app information,
            and ad interaction data to serve and measure ads. You can learn how
            Google uses this data in{" "}
            <a
              href="https://policies.google.com/technologies/ads"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#16A34A] underline-offset-4 hover:underline"
            >
              Google&rsquo;s advertising policies
            </a>
            . Premium subscribers do not see ads, so no ad-related processing
            happens for them beyond what is needed to manage the subscription.
          </p>
        </Section>

        <Section title="3. How we use information">
          <ul>
            <li>To provide the app: sign-in, your ledger, budgets, goals, analytics and reports.</li>
            <li>To back up and sync your data between devices where you sign in with the same Google account.</li>
            <li>To show ads in the free version and to honour your Premium subscription.</li>
            <li>To secure the service and prevent abuse (for example, verifying app integrity with Firebase App Check).</li>
            <li>To comply with legal obligations.</li>
          </ul>
          <p>
            Reports (PDF/Excel) are generated on your device and only leave it
            when you choose to share them through your phone&rsquo;s share sheet,
            to a destination you pick.
          </p>
        </Section>

        <Section title="4. Sharing">
          <p>
            We do not sell your personal information. We share data only with the
            service providers needed to run the app — Google services including
            Firebase (authentication and cloud storage), AdMob (advertising in
            the free version) and Google Play (sign-in and subscriptions) — or
            where required by law.
          </p>
        </Section>

        <Section title="5. Storage and security">
          <p>
            The database on your device is the authoritative copy; the cloud copy
            is a mirror that syncs in the background using last-write-wins rules.
            Each Google account has its own separate local database. Cloud data
            is protected by Firestore security rules so a signed-in user can only
            access their own data, and Premium entitlements can only be written
            by our server-side functions after Google Play verification. No
            method of storage is completely secure, but we apply these
            account-level restrictions to limit access to your data.
          </p>
        </Section>

        <Section title="6. Your choices and deletion">
          <ul>
            <li>
              You can delete transactions, accounts, budgets and goals inside the
              app; deletions sync to the cloud copy, including for removed items.
            </li>
            <li>
              Uninstalling the app removes the local database from that device.
            </li>
            <li>
              To request deletion of your cloud data, contact us at{" "}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="font-medium text-[#16A34A] underline-offset-4 hover:underline">
                {SUPPORT_EMAIL}
              </a>
              .
            </li>
            <li>
              You can cancel Premium at any time in your Google Play subscriptions;
              cancelling does not delete your financial data.
            </li>
          </ul>
        </Section>

        <Section title="7. Children">
          <p>
            Smart Expense is a general-audience personal finance app and is not
            directed at children under 13. We do not knowingly collect personal
            information from children under 13.
          </p>
        </Section>

        <Section title="8. Changes to this policy">
          <p>
            We may update this policy from time to time. Material changes will be
            reflected on this page with a new &ldquo;Last updated&rdquo; date.
          </p>
        </Section>

        <Section title="9. Contact us">
          <p>
            Questions about this policy or your data:{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`} className="font-medium text-[#16A34A] underline-offset-4 hover:underline">
              {SUPPORT_EMAIL}
            </a>
          </p>
        </Section>
      </main>

      <footer className="border-t border-slate-200">
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-slate-500 sm:flex-row">
          <span>© 2026 Smart Expense</span>
          <Link href="/" className="font-medium text-[#16A34A] underline-offset-4 hover:underline">
            smart-expense home
          </Link>
        </div>
      </footer>
    </div>
  );
}
