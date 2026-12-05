import Link from "next/link";
import { FavoriteButton } from "./favorite-button";
import { CarSummary } from "@/@types/car";

export function CarCard({ car, favorite = false }: { car: CarSummary; favorite?: boolean }) {
  return (
    <Link
      href={`/cars/${car._id}`}
      className="flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white transition hover:-translate-y-0.5 hover:shadow-[0_2px_8px_rgba(0,0,0,.04)]"
      aria-label={`View ${car.name}`}
    >
      <div className="relative aspect-[1.35] shrink-0 overflow-hidden bg-[#efeee9]">
        <img src={car.imageUrl} alt={car.name} className="block h-full w-full object-cover" />
        <FavoriteButton
          carId={car._id}
          initialFavorite={favorite}
          className="absolute right-3.5 top-3.5"
        />
      </div>

      <div className="flex flex-1 flex-col px-5.5 pb-6.25 pt-5.75">
        <div className="mb-2 flex items-center justify-between gap-4">
          <p className="label text-[9px] text-muted">Available now</p>
          <p className="meta m-0 shrink-0 whitespace-nowrap text-[13px] leading-none">
            ${Number(car.price).toLocaleString()}
          </p>
        </div>

        <h3
          className="line-clamp-2 min-h-[2.2em] wrap-break-word font-heading text-[26px] font-semibold leading-[1.1] tracking-tight"
          title={car.name}
        >
          {car.name}
        </h3>
      </div>
    </Link>
  );
}
