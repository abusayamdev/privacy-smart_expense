import Image from "next/image";
import Link from "next/link";
import { PLAY_STORE_URL, APP_NAME, DEVELOPER_NAME, PACKAGE_NAME, SUPPORT_EMAIL } from "../site";

const features = [
  {
    title: "Dashboard & transactions",
    text: "Balance, monthly income and expenses, budget and goal progress at a glance. Record income or expenses with category, account, date and note — then search and filter anytime.",
    icon: "M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z",
  },
  {
    title: "Accounts & transfers",
    text: "Cash, bank, card, savings and investment accounts with opening balances. Transfer between same-currency accounts with a before/after preview — and undo from history if you mistype.",
    icon: "M3 7a2 2 0 0 1 2-2h13v3M3 7v10a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1H5a2 2 0 0 1-2-2zM16 14h.01",
  },
  {
    title: "Multi-currency",
    text: "Over 60 currencies to choose from, per-account currencies, and totals converted into your main currency using rates you set yourself — no live-rate surprises.",
    icon: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18",
  },
  {
    title: "Budgets & savings goals",
    text: "Weekly, monthly or yearly budgets per category or for all spending, with progress and what's left. Set a target and deadline for savings goals and watch contributions add up.",
    icon: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
  },
  {
    title: "Analytics & reports",
    text: "See where money goes with category breakdowns and monthly trend charts. Export clean PDF or Excel reports and share them straight from your phone.",
    icon: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  },
  {
    title: "Categories your way",
    text: "Sensible defaults to start with, plus custom categories with your own icon and colour — so the app matches how you actually spend, not someone else's chart of accounts.",
    icon: "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7zM9 12l2 2 4-4",
  },
  {
    title: "Debts and reminders",
    text: "Record money you lent or borrowed, with escalating reminders before a due date, plus a daily nudge to log the day's spending and a reminder before each savings goal deadline.",
    icon: "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",
  },
  {
    title: "Built-in AI assistant",
    text: "Ask questions about your own spending and get answers in the app, with a daily free quota and higher limits for Premium. Questions are never stored on our servers.",
    icon: "M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  },
];

const faqs = [
  {
    q: "Is Smart Expense really free?",
    a: "Yes. Budgets, goals, analytics, reports, multi-currency and cloud backup are all free. The free version shows ads to cover running costs and gives the AI assistant a smaller daily quota. Premium is an optional subscription that removes the ads and raises those limits.",
  },
  {
    q: "Does it work offline?",
    a: "Your ledger lives on your device first, so tracking works without a connection. Sign-in with Google is required to open the app, and cloud backup syncs in the background when you're online.",
  },
  {
    q: "What if I get a new phone?",
    a: "Sign in with the same Google account and pull down your cloud backup from Firestore — your accounts, transactions, budgets and goals come with you. Each Google account keeps its own separate local database.",
  },
  {
    q: "How do currencies and exchange rates work?",
    a: "Pick a main currency (the app suggests your device country's) and add accounts in other currencies. You set the exchange rates manually, so totals are estimates based on your rates — not live market quotes. Cross-currency transfers are blocked rather than silently mispriced.",
  },
  {
    q: "Can I export my data?",
    a: "Yes — generate PDF or Excel reports and share them through your phone's share sheet, for taxes, records or just a monthly money review.",
  },
  {
    q: "What does Premium actually do?",
    a: "It removes every ad and raises the AI assistant's daily limits, including access to the premium models. Everything else in the app works the same without it. The subscription is managed through Google Play.",
  },
];

function PlayButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={PLAY_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-3 rounded-full bg-[#16A34A] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-900/30 transition hover:bg-[#22C55E] ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M4 3v18c0 .5.6.8 1 .5l9.5-9c.3-.3.3-.7 0-1L5 2.5C4.6 2.2 4 2.5 4 3zm12.4 8.6-2.8-2.5 3-1.7 3.3 1.9c.7.4.7 1.3 0 1.7l-3.5.6zM13.6 12.4 16 15l-3 1.7-9.6 5.5c-.4.3-1 0-1-.5v-1.5l11.2-7.8zm-11.2-3v-6c0-.5.6-.8 1-.5l9.6 5.4-11.2 2.1z" transform="scale(0.92) translate(1 1)" />
      </svg>
      Get it on Google Play
    </a>
  );
}

function PhoneMockup() {
  const txns = [
    { label: "Salary", cat: "Income", amount: "+$3,200.00", color: "#10B981" },
    { label: "Groceries", cat: "Food", amount: "-$86.50", color: "#EF4444" },
    { label: "Transfer to savings", cat: "Transfer", amount: "-$300.00", color: "#38BDF8" },
    { label: "Bus pass", cat: "Transport", amount: "-$42.00", color: "#F59E0B" },
  ];
  return (
    <div
      className="mx-auto w-[270px] max-w-full rounded-[2.2rem] border border-white/15 bg-[#0B1220] p-3 shadow-2xl shadow-black/50 sm:w-[290px]"
      aria-label="Smart Expense dashboard preview"
      role="img"
    >
      <div className="rounded-[1.7rem] bg-[#111827] px-5 py-6 text-left">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-slate-400">Total balance</span>
          <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-400">
            USD
          </span>
        </div>
        <p className="mt-1 text-3xl font-bold tracking-tight text-white">$2,450.00</p>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-white/5 p-3">
            <p className="text-[11px] text-slate-400">Income · Dec</p>
            <p className="mt-0.5 text-sm font-semibold text-emerald-400">+$3,200.00</p>
          </div>
          <div className="rounded-2xl bg-white/5 p-3">
            <p className="text-[11px] text-slate-400">Expenses · Dec</p>
            <p className="mt-0.5 text-sm font-semibold text-red-400">-$750.00</p>
          </div>
        </div>

        <div className="mt-4 rounded-2xl bg-white/5 p-3">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-slate-400">Monthly budget</span>
            <span className="font-medium text-slate-200">62% used</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-[62%] rounded-full bg-gradient-to-r from-[#16A34A] to-[#22C55E]" />
          </div>
          <p className="mt-1.5 text-[11px] text-slate-500">$750 of $1,200</p>
        </div>

        <p className="mt-5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          Recent transactions
        </p>
        <ul className="mt-2 space-y-2.5">
          {txns.map((t) => (
            <li key={t.label} className="flex items-center gap-3">
              <span
                className="h-8 w-8 shrink-0 rounded-full"
                style={{ backgroundColor: `${t.color}26` }}
              >
                <span
                  className="block h-2 w-2 translate-x-[12px] translate-y-[12px] rounded-full"
                  style={{ backgroundColor: t.color }}
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] font-medium text-slate-100">{t.label}</span>
                <span className="block text-[11px] text-slate-500">{t.cat}</span>
              </span>
              <span
                className={`text-[13px] font-semibold ${t.amount.startsWith("+") ? "text-emerald-400" : "text-slate-200"}`}
              >
                {t.amount}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      {/* Hero */}
      <header className="bg-[#0B1220] bg-[radial-gradient(60rem_30rem_at_80%_-10%,#064E3B_0%,transparent_60%)] text-white">
        <nav className="mx-auto w-full max-w-6xl px-5 pt-4 pb-3 sm:px-6 sm:py-5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2.5 font-semibold tracking-tight">
              <Image src="/logo.png" alt="Smart Expense logo" width={32} height={32} className="rounded-lg sm:h-9 sm:w-9" />
              Smart Expense
            </span>
            <span className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
              <a href="#features" className="transition hover:text-white">Features</a>
              <a href="#premium" className="transition hover:text-white">Premium</a>
              <a href="#faq" className="transition hover:text-white">FAQ</a>
              <Link href="/privacy" className="transition hover:text-white">Privacy</Link>
              <Link href="/support" className="transition hover:text-white">Support</Link>
            </span>
          </div>
          {/* Mobile: a scrollable link row instead of a hidden menu. */}
          <div className="-mx-5 mt-3 overflow-x-auto px-5 md:hidden">
            <ul className="flex gap-5 whitespace-nowrap text-sm text-slate-300">
              <li><a href="#features" className="transition hover:text-white">Features</a></li>
              <li><a href="#premium" className="transition hover:text-white">Premium</a></li>
              <li><a href="#faq" className="transition hover:text-white">FAQ</a></li>
              <li><Link href="/privacy" className="transition hover:text-white">Privacy</Link></li>
              <li><Link href="/support" className="transition hover:text-white">Support</Link></li>
            </ul>
          </div>
        </nav>

        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 pt-8 pb-14 sm:px-6 sm:pt-10 sm:pb-20 lg:grid-cols-2 lg:gap-14 lg:pt-16">
          <div className="text-center lg:text-left">
            <p className="inline-block rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
              Local-first · Free to use
            </p>
            <h1 className="mt-5 text-[2rem] font-bold leading-tight tracking-tight sm:text-5xl">
              Your money, tracked on your device first.
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-slate-300 lg:mx-0">
              Smart Expense tracks income, expenses, budgets, savings goals and
              accounts — with analytics and PDF/Excel reports included. Every tool
              is free to use; Premium removes the ads and raises the AI
              assistant&rsquo;s daily limits.
            </p>
            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-4 lg:justify-start">
              <PlayButton />
              <a href="#features" className="text-center text-sm font-medium text-slate-200 underline-offset-4 transition hover:text-white hover:underline">
                See how it works ↓
              </a>
            </div>
            <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-400 lg:justify-start">
              <li>✓ Every tool free</li>
              <li>✓ Works offline</li>
              <li>✓ 60+ currencies</li>
              <li>✓ Cloud backup</li>
            </ul>
          </div>
          <PhoneMockup />
        </div>
      </header>

      <main className="flex flex-1 flex-col">
        {/* Features */}
        <section id="features" className="bg-[#F8FAFC]">
          <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-6 sm:py-20">
            <h2 className="text-center text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Everything a money tracker should do
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
              Not a free trial with the good stuff hidden. The full app is here
              from day one.
            </p>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((f) => (
                <article
                  key={f.title}
                  className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/10">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-6 w-6 text-[#16A34A]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d={f.icon} />
                    </svg>
                  </span>
                  <h3 className="text-lg font-semibold text-[#0F172A]">{f.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{f.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Privacy-first */}
        <section className="bg-white">
          <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-6 sm:py-20">
            <h2 className="text-center text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Private by design, backed up by cloud
            </h2>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                {
                  step: "1",
                  title: "Stored on your device first",
                  text: "Your ledger lives in a local database on your phone and the app reads from it — fast, and fully usable offline. The device copy is always the source of truth.",
                },
                {
                  step: "2",
                  title: "Synced with your Google account",
                  text: "After you sign in with Google, changes mirror in the background to a private cloud copy tied to your account, so a new phone isn't a fresh start.",
                },
                {
                  step: "3",
                  title: "Separate per account",
                  text: "Each Google account gets its own local database. Signing in with a second account never mixes one person's ledger with another's on the same device.",
                },
              ].map((s) => (
                <article key={s.step} className="rounded-3xl border border-slate-200 p-6">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0B1220] text-sm font-bold text-white">
                    {s.step}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-[#0F172A]">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{s.text}</p>
                </article>
              ))}
            </div>
            <p className="mt-8 text-center text-sm text-slate-500">
              Read the details in our{" "}
              <Link href="/privacy" className="font-medium text-[#16A34A] underline-offset-4 hover:underline">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Premium */}
        <section id="premium" className="bg-[#F8FAFC]">
          <div className="mx-auto w-full max-w-4xl px-5 py-14 sm:px-6 sm:py-20">
            <h2 className="text-center text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Free means free
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-slate-600">
              Ads keep the free app running. Premium removes them and raises the
              AI assistant&rsquo;s daily limits.
            </p>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <article className="rounded-3xl border border-slate-200 bg-white p-8">
                <h3 className="text-lg font-semibold text-[#0F172A]">Free</h3>
                <p className="mt-1 text-4xl font-bold text-[#0F172A]">$0</p>
                <ul className="mt-6 space-y-3 text-slate-600">
                  <li>✓ Every tool, unlocked</li>
                  <li>✓ Budgets, goals, analytics, reports</li>
                  <li>✓ Multi-currency &amp; cloud backup</li>
                  <li className="text-slate-500">Ads shown · smaller AI quota</li>
                </ul>
                <PlayButton className="mt-8 w-full justify-center" />
              </article>
              <article className="relative rounded-3xl bg-[#0B1220] p-8 text-white shadow-xl">
                <span className="absolute right-6 top-6 rounded-full bg-[#22C55E] px-3 py-1 text-xs font-bold text-[#064E3B]">
                  PREMIUM
                </span>
                <h3 className="text-lg font-semibold">Premium</h3>
                <p className="mt-1 text-4xl font-bold">
                  Monthly <span className="text-base font-medium text-slate-400">via Google Play</span>
                </p>
                <ul className="mt-6 space-y-3 text-slate-200">
                  <li>✓ Everything in Free</li>
                  <li>✓ No ads, ever</li>
                  <li>✓ Higher AI limits and premium models</li>
                  <li>✓ Cancel anytime in Google Play</li>
                </ul>
                <PlayButton className="mt-8 w-full justify-center" />
              </article>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="bg-white">
          <div className="mx-auto w-full max-w-3xl px-5 py-14 sm:px-6 sm:py-20">
            <h2 className="text-center text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Questions, answered
            </h2>
            <div className="mt-10 divide-y divide-slate-200 rounded-3xl border border-slate-200">
              {faqs.map((f) => (
                <details key={f.q} className="group px-6 py-5">
                  <summary className="flex cursor-pointer items-center justify-between font-medium text-[#0F172A] marker:hidden [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="ml-4 text-xl leading-none text-slate-400 transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-slate-600">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-[#0B1220] bg-[radial-gradient(50rem_24rem_at_50%_120%,#064E3B_0%,transparent_65%)] text-white">
          <div className="mx-auto w-full max-w-3xl px-5 py-14 sm:px-6 sm:py-20 text-center">
            <Image src="/logo.png" alt="" width={64} height={64} className="mx-auto rounded-2xl" aria-hidden="true" />
            <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
              Start tracking today — no subscription needed.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-300">
              No paywall waiting for you after the first week. Just your money,
              organized.
            </p>
            <div className="mt-8">
              <PlayButton />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0B1220] text-slate-400">
        <div className="mx-auto w-full max-w-6xl border-t border-white/10 px-5 py-10 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-8 sm:flex-row">
            <div>
              <span className="flex items-center gap-2 text-slate-200">
                <Image src="/logo.png" alt="" width={26} height={26} className="rounded" aria-hidden="true" />
                {APP_NAME}
              </span>
              <p className="mt-3 max-w-xs text-sm leading-relaxed">
                A local-first personal finance tracker for Android. Every feature
                free; Premium removes ads.
              </p>
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="mt-3 inline-block text-sm text-slate-300 underline-offset-4 hover:text-white hover:underline"
              >
                {SUPPORT_EMAIL}
              </a>
            </div>
            <nav aria-label="Site" className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm sm:gap-x-12">
              <Link href="/privacy" className="transition hover:text-white">Privacy Policy</Link>
              <Link href="/terms" className="transition hover:text-white">Terms of Service</Link>
              <Link href="/delete-account" className="transition hover:text-white">Delete account</Link>
              <Link href="/support" className="transition hover:text-white">Support</Link>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                Google Play
              </a>
            </nav>
          </div>
          <p className="mt-8 border-t border-white/10 pt-6 text-xs">
            © 2026 {APP_NAME} · {DEVELOPER_NAME} · Package {PACKAGE_NAME}
          </p>
        </div>
      </footer>
    </div>
  );
}
