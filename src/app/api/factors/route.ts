import { NextResponse } from "next/server";
import { energyConfig } from "@/lib/calculator";

export function GET() {
  return NextResponse.json(energyConfig);
}
