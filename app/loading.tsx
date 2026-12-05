export default function Loading() {
  return (
    <main
      role="status"
      aria-label="Loading"
      className="flex min-h-[60vh] items-center justify-center"
    >
      <div className="flex items-center gap-3 text-muted">
        <span
          aria-hidden="true"
          className="size-4 animate-spin rounded-full border border-line border-t-ink motion-reduce:animate-none"
        />
        <span className="label text-[11px]">
          Loading
        </span>
      </div>
    </main>
  );
}
