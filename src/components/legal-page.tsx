import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { APP_NAME, LAST_UPDATED } from "../site";

export type LegalSection = { title: string; body: ReactNode };

const legalLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/delete-account", label: "Delete Account" },
  { href: "/support", label: "Support" },
];

export function LegalPage({
  title,
  intro,
  sections,
  showContents = true,
}: {
  title: string;
  intro?: ReactNode;
  sections: LegalSection[];
  showContents?: boolean;
}) {
  return (
    <div className="flex flex-1 flex-col bg-white">
      <header className="border-b border-slate-200">
        <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-6 sm:py-5">
          <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight text-[#0F172A]">
            <Image src="/logo.png" alt="" width={32} height={32} className="rounded-lg" aria-hidden="true" />
            {APP_NAME}
          </Link>
          <Link href="/" className="text-sm font-medium text-[#16A34A] underline-offset-4 hover:underline">
            ← Back to home
          </Link>
        </div>
        <nav className="mx-auto w-full max-w-3xl overflow-x-auto px-5 pb-3 sm:px-6">
          <ul className="flex gap-5 whitespace-nowrap text-sm text-slate-500">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="underline-offset-4 hover:text-[#0F172A] hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-6 sm:py-12">
        <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">{title}</h1>
        <p className="mt-2 text-sm text-slate-500">Last updated: {LAST_UPDATED}</p>
        {intro ? <div className="mt-6 space-y-3 break-words leading-relaxed text-slate-600">{intro}</div> : null}

        {showContents ? (
          <nav aria-label="Contents" className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Contents</p>
            <ol className="mt-3 grid gap-1.5 text-sm text-slate-600 sm:grid-cols-2">
              {sections.map((section, index) => (
                <li key={section.title}>
                  <a href={`#s${index + 1}`} className="underline-offset-4 hover:text-[#16A34A] hover:underline">
                    {index + 1}. {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <div className="mt-10">
          {sections.map((section, index) => (
            <section key={section.title} id={`s${index + 1}`} className="mt-9 scroll-mt-6">
              <h2 className="text-lg font-semibold text-[#0F172A]">
                {index + 1}. {section.title}
              </h2>
              <div className="mt-3 space-y-3 break-words leading-relaxed text-slate-600 [&_a]:font-medium [&_a]:text-[#16A34A] [&_a]:underline-offset-4 [&_a:hover]:underline [&_li]:mb-1.5 [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-5 [&_strong]:text-slate-800 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
                {section.body}
              </div>
            </section>
          ))}
        </div>
      </main>

      <footer className="border-t border-slate-200">
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm text-slate-500 sm:flex-row sm:px-6">
          <span>© 2026 {APP_NAME}</span>
          <span className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {legalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-[#0F172A]">
                {link.label}
              </Link>
            ))}
          </span>
        </div>
      </footer>
    </div>
  );
}
