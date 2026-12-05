import Link from "next/link";

export function EmptyState({ favorites = false }: { favorites?: boolean }) {
  return (
    <div className="border-t border-line py-20 text-center text-muted">
      <span className="text-[42px] text-muted">—</span>
      <h2 className="my-4 font-heading text-[38px] font-semibold leading-none tracking-tight text-ink">
        {favorites ? "No saved cars yet" : "No cars found"}
      </h2>
      <p>
        {favorites
          ? "Save a car from its details page and it will appear here."
          : "Try again in a moment."}
      </p>
      {favorites && (
        <Link
          href="/"
          className="mt-3 inline-block border-b border-ink font-sans font-semibold text-[11px] uppercase tracking-[0.08em] text-ink"
        >
          Browse the collection
        </Link>
      )}
    </div>
  );
}
