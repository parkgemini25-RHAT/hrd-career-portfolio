import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-black/10 bg-[var(--paper)]">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-10 text-sm text-[var(--muted-ink)] md:flex-row md:items-center md:justify-between md:px-10">
        <div>
          <p className="font-display text-2xl text-[var(--ink)]">Park Changyoon</p>
          <p>Career-led portfolio operating system for HRD, transformation, and vibe-coded artifacts.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link href="mailto:thefullmoon@kakao.com" className="rounded-full border border-black/10 px-4 py-2 hover:border-[var(--accent-strong)] hover:text-[var(--ink)]">
            Contact
          </Link>
          <Link href="/portfolio" className="rounded-full border border-black/10 px-4 py-2 hover:border-[var(--accent-strong)] hover:text-[var(--ink)]">
            Portfolio
          </Link>
          <Link href="/admin" className="rounded-full border border-black/10 px-4 py-2 hover:border-[var(--accent-strong)] hover:text-[var(--ink)]">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
