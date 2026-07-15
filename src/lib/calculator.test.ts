import { describe, expect, it } from "vitest";
import { calculateDigitalFootprint } from "@/lib/calculator";
import { defaultInputs, type EnergyConfig } from "@/types/energy";

const testConfig: EnergyConfig = {
  settings: {
    electricityRateUsdPerKwh: 0.2,
    emissionsKgCo2ePerKwh: 0.5
  },
  equivalencies: {
    smartphoneChargeWh: 10,
    ledBulbWattage: 10,
    microwaveWattage: 1000,
    evWhPerMile: 250,
    treeKgCo2ePerYear: 20
  },
  activities: [
    {
      key: "laptopHours",
      label: "Laptop",
      unit: "hours",
      category: "COMPUTING",
      whPerUnit: 50,
      description: "Test laptop"
    },
    {
      key: "chatGptPrompts",
      label: "Prompts",
      unit: "prompts",
      category: "AI_USAGE",
      whPerUnit: 2,
      description: "Test prompt"
    }
  ]
};

describe("calculateDigitalFootprint", () => {
  it("calculates energy, cost, emissions, and equivalencies", () => {
    const result = calculateDigitalFootprint(
      {
        ...defaultInputs,
        laptopHours: 2,
        chatGptPrompts: 5
      },
      testConfig
    );

    expect(result.totalWh).toBe(110);
    expect(result.totalKwh).toBe(0.11);
    expect(result.costUsd).toBe(0.022);
    expect(result.emissionsKgCo2e).toBe(0.055);
    expect(result.equivalencies.smartphoneCharges).toBe(11);
    expect(result.equivalencies.evMiles).toBe(0.44);
  });

  it("groups category percentages", () => {
    const result = calculateDigitalFootprint(
      {
        ...defaultInputs,
        laptopHours: 2,
        chatGptPrompts: 5
      },
      testConfig
    );

    expect(result.breakdown.find((item) => item.category === "COMPUTING")?.percent).toBe(90.91);
    expect(result.breakdown.find((item) => item.category === "AI_USAGE")?.percent).toBe(9.09);
  });
});
