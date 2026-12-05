import { CarSummary } from "@/@types/car";
import { CarCard} from "@/components/car-card";
import { EmptyState } from "@/components/shared/empty-state";

async function getFavorites(): Promise<CarSummary[]> {
  const res = await fetch(`http://localhost:3000/api/favorites`, { cache: "no-store" });
  if (!res.ok) return [];
  return res.json();
}

export default async function FavoritesPage() {
  const items = await getFavorites();

  return (
    <>
      <main className="mx-auto w-[calc(100%-3rem)] max-w-245 max-[760px]:w-[calc(100%-2rem)]">
        <section className="max-w-182.5 pb-20 pt-32 max-[760px]:pt-22">
          <p className="label mb-4.5 text-[11px] text-muted">
            Your shortlist
          </p>
          <h1 className="mb-7 font-heading text-[clamp(58px,9vw,112px)] font-semibold leading-none tracking-tight">
            Favorites.
          </h1>
          <p className="max-w-117.5 text-lg leading-[1.65] text-muted">
            A quiet place for the cars you want to come back to.
          </p>
        </section>
        <section className="pb-32" aria-labelledby="favorites-heading">
          <div className="mb-7 flex items-end justify-between border-b border-line pb-6 max-[760px]:flex-col max-[760px]:items-start max-[760px]:gap-4">
            <div>
              <p className="label mb-2 text-[11px] text-muted">
                Saved cars
              </p>
              <h2
                id="favorites-heading"
                className="font-heading text-[44px] font-semibold leading-none tracking-tight"
              >
                Your selection
              </h2>
            </div>
            <p className="meta mb-1 uppercase tracking-[0.08em] text-muted">
              {items.length ? `${items.length} saved` : "Nothing saved"}
            </p>
          </div>

          {items.length === 0 ? (
            <EmptyState favorites />
          ) : (
            <div className="grid grid-cols-3 gap-4.5 max-[760px]:grid-cols-1">
              {items.map((car) => (
                <CarCard key={car._id} car={car} favorite />
              ))}
            </div>
          )}
        </section>
      </main>
    </>
  );
}
