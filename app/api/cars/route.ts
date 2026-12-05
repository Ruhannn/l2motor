import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const cars = await db
      .collection("cars")
      .find({}, { projection: { _id: 1, name: 1, price: 1, imageUrl: 1 } })
      .toArray();

    return NextResponse.json(cars);
  } catch (err) {
    console.log(err);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
