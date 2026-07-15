"use client";

import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { Trash2, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { Button, Panel } from "@/components/ui";
import { formatCo2, formatCurrency, formatKwh } from "@/lib/format";
import { encodeInputs } from "@/lib/share";
import { clearHistory, readHistory } from "@/lib/storage";
import type { CalculationResult } from "@/types/energy";

export function HistoryPage() {
  const [history, setHistory] = useState<CalculationResult[]>([]);

  useEffect(() => {
    setHistory(readHistory());
  }, []);

  function handleClear() {
    clearHistory();
    setHistory([]);
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <Panel
        title="Saved calculations"
        action={
          history.length ? (
            <Button variant="secondary" onClick={handleClear}>
              <Trash2 aria-hidden="true" size={17} />
              Clear
            </Button>
          ) : null
        }
      >
        {history.length === 0 ? (
          <div className="rounded-lg border border-dashed border-zinc-300 p-8 text-center dark:border-zinc-700">
            <h1 className="text-xl font-semibold text-zinc-950 dark:text-white">
              No saved calculations yet
            </h1>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Run the calculator and results will be stored locally in this browser.
            </p>
            <Link
              href="/"
              className="mt-5 inline-flex h-11 items-center justify-center rounded-md bg-ocean px-4 text-sm font-semibold text-white shadow-sm hover:bg-ocean/90 focus:outline-none focus:ring-2 focus:ring-ocean focus:ring-offset-2 dark:focus:ring-offset-zinc-950"
            >
              Open calculator
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-200 text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                  <th className="py-3 pr-4 font-semibold">Date</th>
                  <th className="py-3 pr-4 font-semibold">Energy</th>
                  <th className="py-3 pr-4 font-semibold">Cost</th>
                  <th className="py-3 pr-4 font-semibold">Carbon</th>
                  <th className="py-3 pr-4 font-semibold">Top category</th>
                  <th className="py-3 font-semibold">Open</th>
                </tr>
              </thead>
              <tbody>
                {history.map((item) => {
                  const topCategory = [...item.breakdown].sort(
                    (a, b) => b.wh - a.wh
                  )[0];
                  return (
                    <tr
                      key={item.id}
                      className="border-b border-zinc-100 dark:border-zinc-800"
                    >
                      <td className="py-4 pr-4 text-zinc-700 dark:text-zinc-200">
                        {formatDistanceToNow(new Date(item.createdAt), {
                          addSuffix: true
                        })}
                      </td>
                      <td className="py-4 pr-4 font-medium">
                        {formatKwh(item.totalKwh)}
                      </td>
                      <td className="py-4 pr-4">
                        {formatCurrency(item.costUsd)}
                      </td>
                      <td className="py-4 pr-4">{formatCo2(item.emissionsKgCo2e)}</td>
                      <td className="py-4 pr-4">{topCategory?.label ?? "None"}</td>
                      <td className="py-4">
                        <Link
                          href={`/?share=${encodeURIComponent(encodeInputs(item.inputs))}`}
                          className="inline-flex h-9 items-center gap-2 rounded-md border border-zinc-200 px-3 text-sm font-medium hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-ocean dark:border-zinc-700 dark:hover:bg-zinc-800"
                        >
                          <RotateCcw aria-hidden="true" size={16} />
                          Load
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
    </main>
  );
}
