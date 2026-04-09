import Link from "next/link";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/career", label: "Career" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/admin", label: "Admin" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-black/6 bg-[color:rgba(247,243,236,0.82)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 md:px-10">
        <Link href="/" className="group flex items-center gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white font-display text-xl font-semibold text-[var(--ink)] transition-transform duration-500 group-hover:-rotate-12">
            P
          </div>
          <div>
            <p className="font-display text-2xl font-semibold leading-none text-[var(--ink)]">
              Park Changyoon
            </p>
            <p className="text-xs uppercase tracking-[0.28em] text-[var(--muted-ink)]">
              HRD Architect Portfolio
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full border border-black/10 px-4 py-2 text-sm text-[var(--muted-ink)] transition duration-300 hover:border-[var(--accent)] hover:bg-white hover:text-[var(--ink)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
