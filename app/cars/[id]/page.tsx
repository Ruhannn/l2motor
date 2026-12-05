import Link from "next/link";
import { notFound } from "next/navigation";
import { CarDetails } from "@/components/car-details";
import { Car } from "@/@types/car";

async function getCar(id: string): Promise<Car | null> {
  const res = await fetch(`http://localhost:3000/api/cars/${id}`, { cache: "no-store" });
  if (!res.ok) return null;
  return res.json();
}

export default async function CarDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const car = await getCar(id);
  if (!car) notFound();

  return (
    <main className="mx-auto w-[calc(100%-3rem)] max-w-295 py-10 pb-32 max-[760px]:w-[calc(100%-2rem)]">
      <Link
        href="/"
        className="mb-12 inline-block font-sans font-semibold text-[11px] uppercase tracking-[0.08em] text-muted transition hover:text-ink"
      >
        ← Back to collection
      </Link>
      <CarDetails car={car} />
    </main>
  );
}
