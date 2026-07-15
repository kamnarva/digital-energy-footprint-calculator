import energyConfigJson from "@/config/energy-factors.json";
import type {
  ActivityCategory,
  ActivityResult,
  CalculationResult,
  CategoryBreakdown,
  EnergyConfig,
  EnergyInput
} from "@/types/energy";

export const categoryLabels: Record<ActivityCategory, string> = {
  AI_USAGE: "AI usage",
  STREAMING: "Streaming",
  GAMING: "Gaming",
  COMPUTING: "Computing",
  HOUSEHOLD: "Household electronics"
};

export const energyConfig = energyConfigJson as EnergyConfig;

function round(value: number, places = 4) {
  const factor = 10 ** places;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export function calculateDigitalFootprint(
  inputs: EnergyInput,
  config: EnergyConfig = energyConfig
): CalculationResult {
  const activities: ActivityResult[] = config.activities.map((factor) => {
    const amount = Number.isFinite(inputs[factor.key]) ? inputs[factor.key] : 0;
    const wh = Math.max(0, amount) * factor.whPerUnit;

    return {
      key: factor.key,
      label: factor.label,
      unit: factor.unit,
      category: factor.category,
      amount,
      whPerUnit: factor.whPerUnit,
      wh: round(wh, 3)
    };
  });

  const totalWh = round(
    activities.reduce((sum, activity) => sum + activity.wh, 0),
    3
  );
  const totalKwh = round(totalWh / 1000, 5);
  const costUsd = round(totalKwh * config.settings.electricityRateUsdPerKwh, 4);
  const emissionsKgCo2e = round(
    totalKwh * config.settings.emissionsKgCo2ePerKwh,
    5
  );

  const breakdown = buildBreakdown(activities, totalWh);

  return {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    inputs,
    totalWh,
    totalKwh,
    costUsd,
    emissionsKgCo2e,
    activities,
    breakdown,
    equivalencies: {
      smartphoneCharges: round(
        totalWh / config.equivalencies.smartphoneChargeWh,
        1
      ),
      ledBulbHours: round(totalWh / config.equivalencies.ledBulbWattage, 1),
      microwaveMinutes: round(
        (totalWh / config.equivalencies.microwaveWattage) * 60,
        1
      ),
      evMiles: round(totalWh / config.equivalencies.evWhPerMile, 2),
      treesPerYear: round(
        emissionsKgCo2e / config.equivalencies.treeKgCo2ePerYear,
        4
      )
    },
    settings: config.settings
  };
}

function buildBreakdown(
  activities: ActivityResult[],
  totalWh: number
): CategoryBreakdown[] {
  const categoryTotals = activities.reduce(
    (totals, activity) => {
      totals[activity.category] += activity.wh;
      return totals;
    },
    {
      AI_USAGE: 0,
      STREAMING: 0,
      GAMING: 0,
      COMPUTING: 0,
      HOUSEHOLD: 0
    } satisfies Record<ActivityCategory, number>
  );

  return Object.entries(categoryTotals).map(([category, wh]) => ({
    category: category as ActivityCategory,
    label: categoryLabels[category as ActivityCategory],
    wh: round(wh, 3),
    percent: totalWh > 0 ? round((wh / totalWh) * 100, 2) : 0
  }));
}
