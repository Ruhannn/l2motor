import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { db } from "@/lib/db";


export async function GET() {
  try {
    const favorites = await db.collection("favorites").find().toArray();
    const carIds = favorites.map((favorite) => favorite.carId);

    const cars = await db
      .collection("cars")
      .find({ _id: { $in: carIds } }, { projection: { _id: 1, name: 1, price: 1, imageUrl: 1 } })
      .toArray();

    return NextResponse.json(cars);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}


export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!ObjectId.isValid(body.carId)) {
      return NextResponse.json({ message: "Invalid car ID" }, { status: 400 });
    }

    const carId = new ObjectId(body.carId);
    const car = await db.collection("cars").findOne({ _id: carId });

    if (!car) {
      return NextResponse.json({ message: "Car not found" }, { status: 404 });
    }

    await db.collection("favorites").updateOne(
      { carId },
      { $set: { carId } },
      { upsert: true },
    );

    return NextResponse.json({ message: "Favorite added" }, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
