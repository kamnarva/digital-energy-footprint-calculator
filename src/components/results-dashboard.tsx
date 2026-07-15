"use client";

import {
  BatteryCharging,
  Car,
  Download,
  FileText,
  Leaf,
  Lightbulb,
  Link as LinkIcon,
  Microwave,
  Smartphone,
  Trees,
  Zap
} from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";
import { BreakdownChart } from "@/components/breakdown-chart";
import { Button, Panel, StatCard } from "@/components/ui";
import { downloadCsv, downloadPdf } from "@/lib/export";
import {
  compactNumber,
  formatCo2,
  formatCurrency,
  formatKwh,
  formatWh
} from "@/lib/format";
import { buildShareUrl } from "@/lib/share";
import type { CalculationResult } from "@/types/energy";

export function ResultsDashboard({ result }: { result: CalculationResult }) {
  const [shareMessage, setShareMessage] = useState("");

  async function copyShareUrl() {
    const url = buildShareUrl(result.inputs);
    try {
      await navigator.clipboard.writeText(url);
      setShareMessage("Share link copied");
    } catch {
      setShareMessage("Copy blocked");
    }
    window.setTimeout(() => setShareMessage(""), 2200);
  }

  return (
    <div className="space-y-6" aria-live="polite">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Energy"
          value={formatWh(result.totalWh)}
          detail={formatKwh(result.totalKwh)}
          icon={<Zap aria-hidden="true" size={20} />}
        />
        <StatCard
          label="Cost"
          value={formatCurrency(result.costUsd)}
          detail={`Rate: ${formatCurrency(result.settings.electricityRateUsdPerKwh)}/kWh`}
          icon={<BatteryCharging aria-hidden="true" size={20} />}
        />
        <StatCard
          label="Carbon"
          value={formatCo2(result.emissionsKgCo2e)}
          detail={`${result.settings.emissionsKgCo2ePerKwh} kg CO2e/kWh`}
          icon={<Leaf aria-hidden="true" size={20} />}
        />
        <StatCard
          label="EV equivalent"
          value={`${compactNumber(result.equivalencies.evMiles, 2)} mi`}
          detail="Approximate electric driving"
          icon={<Car aria-hidden="true" size={20} />}
        />
      </div>

      <Panel
        title="Breakdown by activity category"
        action={
          <div className="hidden gap-2 sm:flex">
            <Button variant="secondary" onClick={() => downloadCsv(result)}>
              <Download aria-hidden="true" size={17} />
              CSV
            </Button>
            <Button variant="secondary" onClick={() => void downloadPdf(result)}>
              <FileText aria-hidden="true" size={17} />
              PDF
            </Button>
          </div>
        }
      >
        <BreakdownChart data={result.breakdown} />
        <div className="mt-4 flex flex-col gap-2 sm:hidden">
          <Button variant="secondary" onClick={() => downloadCsv(result)}>
            <Download aria-hidden="true" size={17} />
            CSV
          </Button>
          <Button variant="secondary" onClick={() => void downloadPdf(result)}>
            <FileText aria-hidden="true" size={17} />
            PDF
          </Button>
        </div>
      </Panel>

      <Panel title="Real-world comparisons">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          <Equivalency
            icon={<Smartphone aria-hidden="true" size={18} />}
            value={compactNumber(result.equivalencies.smartphoneCharges)}
            label="smartphone charges"
          />
          <Equivalency
            icon={<Lightbulb aria-hidden="true" size={18} />}
            value={compactNumber(result.equivalencies.ledBulbHours)}
            label="LED bulb hours"
          />
          <Equivalency
            icon={<Microwave aria-hidden="true" size={18} />}
            value={compactNumber(result.equivalencies.microwaveMinutes)}
            label="microwave minutes"
          />
          <Equivalency
            icon={<Car aria-hidden="true" size={18} />}
            value={compactNumber(result.equivalencies.evMiles, 2)}
            label="EV miles"
          />
          <Equivalency
            icon={<Trees aria-hidden="true" size={18} />}
            value={compactNumber(result.equivalencies.treesPerYear, 4)}
            label="trees for one year"
          />
        </div>
      </Panel>

      <Panel>
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold text-zinc-950 dark:text-zinc-50">
              Share this footprint
            </h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              The URL stores only your input values, not personal data.
            </p>
          </div>
          <Button variant="secondary" onClick={() => void copyShareUrl()}>
            <LinkIcon aria-hidden="true" size={17} />
            {shareMessage || "Copy share URL"}
          </Button>
        </div>
      </Panel>
    </div>
  );
}

function Equivalency({
  icon,
  value,
  label
}: {
  icon: ReactNode;
  value: string;
  label: string;
}) {
  return (
    <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900">
      <span className="mb-3 grid h-9 w-9 place-items-center rounded-md bg-white text-ocean dark:bg-zinc-800 dark:text-solar">
        {icon}
      </span>
      <div className="text-xl font-semibold text-zinc-950 dark:text-white">
        {value}
      </div>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">{label}</p>
    </div>
  );
}
