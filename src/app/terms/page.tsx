import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "../../components/legal-page";
import {
  APP_NAME,
  DEVELOPER_NAME,
  JURISDICTION,
  PACKAGE_NAME,
  SUPPORT_EMAIL,
} from "../../site";

export const metadata: Metadata = {
  title: `Terms of Service — ${APP_NAME}`,
  description: `The rules for using ${APP_NAME}: accounts, free features, ads, the Premium subscription, the AI assistant and liability.`,
};

const sections: LegalSection[] = [
  {
    title: "Agreement",
    body: (
      <>
        <p>
          These terms are an agreement between you and {DEVELOPER_NAME}
          (&ldquo;we&rdquo;, &ldquo;us&rdquo;), the developer of {APP_NAME}. By
          installing or using the app, you accept them. If you do not accept them,
          do not use the app.
        </p>
        <p>
          Our <Link href="/privacy">Privacy Policy</Link> is part of these terms
          and explains how your data is handled.
        </p>
      </>
    ),
  },
  {
    title: "The service",
    body: (
      <>
        <p>
          {APP_NAME} is a personal finance record-keeping app. You record income,
          expenses, accounts, transfers, budgets, savings goals, debts and notes.
          Records are stored on your device first and, while you are signed in,
          backed up to a private cloud copy under your own Google account.
        </p>
        <p>
          A Google account is required to use the app. The app is provided for
          personal, non-commercial record-keeping unless we agree otherwise in
          writing.
        </p>
      </>
    ),
  },
  {
    title: "Your licence to use the app",
    body: (
      <>
        <p>
          We grant you a personal, non-exclusive, non-transferable, revocable
          licence to install and use {APP_NAME} on devices you control, for your
          own use. You may not copy, modify, distribute, sell, rent, reverse
          engineer or attempt to extract the source code of the app, except where
          the law expressly permits it. The app, its name, logo and content remain
          our property or that of our licensors.
        </p>
      </>
    ),
  },
  {
    title: "Your account and its security",
    body: (
      <>
        <p>
          You sign in with Google. You are responsible for keeping access to your
          Google account secure, and for the activity that happens under your
          account. Keep your device protected with a lock screen, and tell us
          immediately at {SUPPORT_EMAIL} if you believe someone else has access to
          your account. Each Google account keeps its own separate ledger.
        </p>
      </>
    ),
  },
  {
    title: "Free features, ads and Premium",
    body: (
      <>
        <p>
          <strong>Free.</strong> All of the app&rsquo;s tools are available without
          payment. The free version shows advertising and gives the AI assistant a
          smaller daily quota; advertising is how the app is funded.
        </p>
        <p>
          <strong>Premium.</strong> Premium is an optional auto-renewing
          subscription that removes advertising and raises the daily limits of the
          AI assistant, including access to premium models. All other tools are
          available without it.
          Subscriptions are sold and billed by Google Play, not by us: the price,
          currency, billing period and renewal date are shown on the purchase
          screen and in your Google Play account, and prices may change as Google
          Play allows.
        </p>
        <p>
          <strong>Cancelling and refunds.</strong> You can cancel at any time in
          Google Play (Payments &amp; subscriptions). Cancelling stops future
          charges; access to an ad-free app continues until the end of the period
          you already paid for. Refunds are handled by Google Play under Google
          Play&rsquo;s refund policy — we cannot issue, refuse or reverse Play
          charges ourselves. If a purchase does not unlock Premium, contact{" "}
          {SUPPORT_EMAIL} and we will investigate with Google.
        </p>
        <p>
          <strong>Your consumer rights.</strong> Nothing in these terms limits
          rights you have under mandatory consumer protection law in your country.
        </p>
      </>
    ),
  },
  {
    title: "Your records",
    body: (
      <>
        <p>
          The financial records you enter are yours. You are responsible for their
          accuracy and for having a lawful reason to record information about other
          people (for example, a person named in a debt you record). You are also
          responsible for keeping your own copy of anything you need — you can
          export PDF and Excel reports at any time.
        </p>
        <p>
          We provide cloud backup as a convenience. Backup is not a guarantee
          against every form of data loss, and we are not liable for records lost
          because a device is lost, reset, damaged or because you chose not to
          export them.
        </p>
      </>
    ),
  },
  {
    title: "Acceptable use",
    body: (
      <>
        <p>You agree not to:</p>
        <ul>
          <li>Use the app for anything unlawful, including fraud, money laundering or tax evasion.</li>
          <li>Attempt to access another person&rsquo;s account or data, or probe, scan or breach our systems.</li>
          <li>Interfere with the app&rsquo;s security features, rate limits or subscription verification, or fake purchases.</li>
          <li>Use automated means to overload the service, resell access to it, or use it to distribute malware.</li>
          <li>Use the AI assistant for illegal content, or to attempt to extract its underlying instructions or third-party credentials.</li>
        </ul>
        <p>
          We may suspend or close accounts that break these rules, and we may
          report serious abuse to the authorities.
        </p>
      </>
    ),
  },
  {
    title: "AI assistant",
    body: (
      <>
        <p>
          The AI assistant generates answers using third-party AI providers. Its
          output can be wrong, incomplete or out of date, and it is not a
          substitute for professional advice. Questions you submit are processed
          as described in our <Link href="/privacy">Privacy Policy</Link>. Free and
          Premium accounts have different daily limits, which we may change to keep
          the service affordable. The assistant may be unavailable at times, and
          we may change or withdraw it.
        </p>
      </>
    ),
  },
  {
    title: "Not financial, tax, legal or investment advice",
    body: (
      <>
        <p>
          {APP_NAME} is a record-keeping tool. Reports, totals, currency
          conversions, budgets and assistant answers are based on what you enter
          and on rates you set yourself, and are provided as information only. We
          are not a bank, a payment service, an investment adviser or a financial
          adviser, and nothing in the app is advice or a recommendation. Take
          professional advice for decisions that matter.
        </p>
      </>
    ),
  },
  {
    title: "Third-party services",
    body: (
      <>
        <p>
          The app depends on services provided by Google — including Google Sign-In,
          Firebase, Google Play and AdMob — and, for some AI features, OpenAI.
          Their availability and their own terms are outside our control, and
          outages or changes on their side may affect the app. Your use of Google
          Play is governed by Google&rsquo;s terms.
        </p>
      </>
    ),
  },
  {
    title: "Availability and changes",
    body: (
      <>
        <p>
          We aim to keep the app working, but we do not promise uninterrupted or
          error-free service. We may update, change or remove features, and we may
          discontinue the app. If we discontinue the app, we will give reasonable
          notice where we can and keep the deletion routes described in the{" "}
          <Link href="/delete-account">account deletion page</Link> available for a
          reasonable period.
        </p>
      </>
    ),
  },
  {
    title: "Disclaimers and limitation of liability",
    body: (
      <>
        <p>
          To the extent the law allows, the app is provided &ldquo;as is&rdquo; and
          we exclude implied warranties of merchantability, fitness for a
          particular purpose and non-infringement. We are not liable for indirect,
          incidental, special or consequential loss, or for loss of profits, data
          or goodwill.
        </p>
        <p>
          Where liability cannot be excluded, our total liability for all claims
          relating to the app is limited to the greater of the amount you paid us
          in the 12 months before the claim (for most users, zero, because the app
          is free) or the minimum amount the law requires. Nothing here excludes
          liability for fraud, for death or personal injury caused by negligence,
          or for anything else that cannot lawfully be excluded.
        </p>
      </>
    ),
  },
  {
    title: "Ending this agreement",
    body: (
      <>
        <p>
          You can stop using the app at any time and delete your account from
          inside the app or through our{" "}
          <Link href="/delete-account">deletion page</Link>. We may suspend or end
          your access if you materially breach these terms or if we are required to
          by law. Sections that by their nature should survive — including your
          records, disclaimers, liability and governing law — continue to apply.
        </p>
      </>
    ),
  },
  {
    title: "Governing law and disputes",
    body: (
      <>
        <p>
          These terms are governed by the laws of {JURISDICTION}, without regard to
          conflict-of-law rules, and the courts of {JURISDICTION} have
          jurisdiction. If you are a consumer, this does not take away the
          protection of the mandatory consumer law of the country where you live,
          or your right to bring proceedings there.
        </p>
        <p>
          Before starting formal proceedings, please write to {SUPPORT_EMAIL} — we
          will try to resolve the issue directly.
        </p>
      </>
    ),
  },
  {
    title: "Changes to these terms",
    body: (
      <>
        <p>
          We may update these terms when the app changes. The current version is
          always on this page, with the date at the top. If a change is material,
          we will make it clear in the app or on this page. Continuing to use the
          app after a change means you accept the updated terms.
        </p>
      </>
    ),
  },
  {
    title: "Contact",
    body: (
      <>
        <p>
          {DEVELOPER_NAME} — developer of {APP_NAME} (<code>{PACKAGE_NAME}</code>).
          Questions about these terms: {SUPPORT_EMAIL}.
        </p>
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      intro={
        <p>
          These terms apply to the <strong>{APP_NAME}</strong> Android app and this
          website. They cover your licence to use the app, the free and Premium
          versions, and the limits of what we promise.
        </p>
      }
      sections={sections}
    />
  );
}
