import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-[calc(100%-3rem)] max-w-295 items-center justify-between border-b border-line py-7 max-[760px]:w-[calc(100%-2rem)]">
      <Link href="/" className="font-sans font-semibold text-[11px] uppercase tracking-[0.08em]">
        MOTOR / 2
      </Link>
      <nav className="flex gap-7 font-sans text-[13px] font-semibold text-muted max-[760px]:gap-4">
        <Link href="/" className="transition hover:text-ink">
          Collection
        </Link>
        <Link href="/favorites" className="transition hover:text-ink">
          Favorites
        </Link>
      </nav>
    </header>
  );
}
