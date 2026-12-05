import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { db } from "@/lib/db";

export async function DELETE(_request: Request, { params }: { params: Promise<{ carId: string }> }) {
  try {
    const { carId } = await params;
    if (!ObjectId.isValid(carId)) {
      return NextResponse.json(
        { message: "Favorite not found" },
        { status: 400 },
      );
    }

    const result = await db.collection("favorites").findOneAndDelete({
      carId: new ObjectId(carId),
    });

    if (!result) {
      return NextResponse.json(
        { message: "Favorite not found" },
        { status: 404 },
      );
    }

    return NextResponse.json({ message: "Favorite removed" });
  } catch {
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
