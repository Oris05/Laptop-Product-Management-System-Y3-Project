import { NextRequest, NextResponse } from "next/server";
import { db, authenticate } from "@/lib/database";

export async function PUT(request: NextRequest) {
  await authenticate();

  const id = request.nextUrl.searchParams.get("id");

  if (!id) {
    return NextResponse.json(
      { error: "ID is required" },
      { status: 400 }
    );
  }

  const body = await request.json();

  const product = await db.collection("products").update(id, {
    brand: body.brand,
    model: body.model,
    description: body.description,
    price: body.price,
  });

  return NextResponse.json(product);
}