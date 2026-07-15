"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { FootprintForm } from "@/components/footprint-form";
import { ResultsDashboard } from "@/components/results-dashboard";
import { Panel } from "@/components/ui";
import { calculateDigitalFootprint } from "@/lib/calculator";
import { decodeInputs } from "@/lib/share";
import { saveHistoryItem } from "@/lib/storage";
import { defaultInputs, type CalculationResult, type EnergyInput } from "@/types/energy";

export function CalculatorApp() {
  const searchParams = useSearchParams();
  const sharedInputs = useMemo(
    () => decodeInputs(searchParams.get("share")),
    [searchParams]
  );
  const [initialInputs, setInitialInputs] = useState<EnergyInput>(
    sharedInputs ?? defaultInputs
  );
  const [result, setResult] = useState<CalculationResult>(() =>
    calculateDigitalFootprint(sharedInputs ?? defaultInputs)
  );

  useEffect(() => {
    if (sharedInputs) {
      setInitialInputs(sharedInputs);
      const next = calculateDigitalFootprint(sharedInputs);
      setResult(next);
      saveHistoryItem(next);
    }
  }, [sharedInputs]);

  function handleCalculate(inputs: EnergyInput) {
    const next = calculateDigitalFootprint(inputs);
    setResult(next);
    saveHistoryItem(next);
  }

  return (
    <main className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[28rem_minmax(0,1fr)] lg:px-8">
      <div className="space-y-6">
        <Panel>
          <p className="text-sm font-semibold uppercase tracking-wide text-ocean dark:text-solar">
            Daily estimate
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-normal text-zinc-950 dark:text-white sm:text-4xl">
            Calculate your digital energy footprint.
          </h1>
          <p className="mt-3 text-base leading-7 text-zinc-600 dark:text-zinc-300">
            Enter one day of device, streaming, gaming, AI, and household use to estimate electricity, cost, carbon, and practical comparisons.
          </p>
        </Panel>
        <FootprintForm
          initialValues={initialInputs}
          onCalculate={handleCalculate}
        />
      </div>
      <ResultsDashboard result={result} />
    </main>
  );
}
