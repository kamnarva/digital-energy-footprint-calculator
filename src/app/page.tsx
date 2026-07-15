import { Suspense } from "react";
import { CalculatorApp } from "@/components/calculator-app";

export default function HomePage() {
  return (
    <Suspense fallback={<main className="p-6">Loading calculator...</main>}>
      <CalculatorApp />
    </Suspense>
  );
}
