import { EmptyState } from "@/components/shared/empty-state";
import { CarCard } from "../components/car-card";
import { CarSummary } from "@/@types/car";


async function getCars(): Promise<CarSummary[]> {
  const res = await fetch("http://localhost:3000/api/cars", { cache: "no-store" });
  if (!res.ok) return [];
  return res.json();
}

export default async function Home() {
  const items = await getCars();

  return (
    <>
      <main className="mx-auto w-[calc(100%-3rem)] max-w-295 max-[760px]:w-[calc(100%-2rem)]">
        <section className="max-w-182.5 py-32 max-[760px]:py-22">
          <p className="label mb-4.5 text-[11px] text-muted">
            ~~~~~~
          </p>
          <h1 className="mb-7 font-heading text-[clamp(58px,9vw,112px)] font-semibold leading-none tracking-tight">
            Cars with a point of view.
          </h1>
          <p className="max-w-117.5 text-lg leading-[1.65] text-muted">
            A considered collection of current models, selected for how they drive, feel, and fit
            into everyday life.
          </p>
        </section>

        <section className="pb-32">
          <div className="mb-7 flex items-end justify-between border-b border-line pb-6 max-[760px]:flex-col max-[760px]:items-start max-[760px]:gap-4">
            <div>
              <p className="label mb-2 text-[11px] text-muted">
                The collection
              </p>
              <h2
                id="collection-heading"
                className="font-heading text-[44px] font-semibold leading-none tracking-tight"
              >
                Available cars
              </h2>
            </div>
            <p className="meta mb-1 uppercase tracking-[0.08em] text-muted">
              {items.length ? `${items.length} models` : "Curated inventory"}
            </p>
          </div>
          {items.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="grid grid-cols-3 gap-4.5 max-[760px]:grid-cols-1">
              {items.map((car) => (
                <CarCard key={car._id} car={car} />
              ))}
            </div>
          )}
        </section>
      </main>
    </>
  );
}
