import { NextResponse } from "next/server";
import { calculateDigitalFootprint } from "@/lib/calculator";
import { energyInputSchema } from "@/types/energy";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = energyInputSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid calculator input.", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    return NextResponse.json(calculateDigitalFootprint(parsed.data));
  } catch {
    return NextResponse.json(
      { error: "Unable to calculate digital footprint." },
      { status: 500 }
    );
  }
}
