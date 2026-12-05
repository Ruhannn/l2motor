import Image from "next/image";
import { FavoriteButton } from "./favorite-button";
import { Car } from "@/@types/car";

export function CarDetails({ car }: { car: Car }) {
  return (
    <article className="grid grid-cols-[minmax(0,1.25fr)_minmax(320px,.75fr)] items-center gap-[clamp(42px,8vw,120px)] max-[760px]:grid-cols-1 max-[760px]:gap-10">
      <div className="aspect-[1.25] overflow-hidden rounded-lg bg-[#efeee9]">
        <Image
          width={500}
          height={500}
          src={car.imageUrl}
          alt={car.name}
          className="block h-full w-full object-cover"
        />
      </div>
      <div>
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="label mb-4.5 text-[11px] text-muted">
              {car.year} / {car.bodyType}
            </p>
            <h1 className="mb-6 font-heading text-[clamp(52px,6vw,86px)] font-semibold leading-none tracking-tight max-[760px]:text-[60px]">
              {car.name}
            </h1>
          </div>
          <FavoriteButton carId={car._id} className="static mt-1 shrink-0" />
        </div>
        <p className="meta m-0 mb-9 whitespace-nowrap text-base">{car.price}</p>
        <p className="max-w-107.5 text-[17px] leading-[1.7] text-muted">{car.description}</p>
        <dl className="mt-12 border-t border-line">
          <div className="flex justify-between border-b border-line py-3.5">
            <dt className="label text-[11px] text-muted">
              Body type
            </dt>
            <dd className="m-0 text-sm">{car.bodyType}</dd>
          </div>
          <div className="flex justify-between border-b border-line py-3.5">
            <dt className="label text-[11px] text-muted">Fuel</dt>
            <dd className="m-0 text-sm">{car.fuelType}</dd>
          </div>
          <div className="flex justify-between border-b border-line py-3.5">
            <dt className="label text-[11px] text-muted">
              Model year
            </dt>
            <dd className="m-0 text-sm">{car.year}</dd>
          </div>
        </dl>
        <p className="mt-7 text-xs text-muted">
          Prices shown are suggested retail and may vary by market, configuration, and availability.
        </p>
      </div>
    </article>
  );
}
