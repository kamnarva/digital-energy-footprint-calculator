import { z } from "zod";

export const activityKeys = [
  "laptopHours",
  "desktopHours",
  "gamingPcHours",
  "smartphoneCharges",
  "tabletHours",
  "tvStreamingHours",
  "videoStreamingHours",
  "videoGameHours",
  "chatGptPrompts",
  "aiImageGenerations",
  "aiVideoGenerations",
  "microwaveMinutes",
  "otherElectronicsHours"
] as const;

export type ActivityKey = (typeof activityKeys)[number];

export type ActivityCategory =
  | "AI_USAGE"
  | "STREAMING"
  | "GAMING"
  | "COMPUTING"
  | "HOUSEHOLD";

export type EnergyInput = Record<ActivityKey, number>;

export interface EnergyFactor {
  key: ActivityKey;
  label: string;
  unit: string;
  category: ActivityCategory;
  whPerUnit: number;
  description: string;
}

export interface EnergySettings {
  electricityRateUsdPerKwh: number;
  emissionsKgCo2ePerKwh: number;
}

export interface EquivalencySettings {
  smartphoneChargeWh: number;
  ledBulbWattage: number;
  microwaveWattage: number;
  evWhPerMile: number;
  treeKgCo2ePerYear: number;
}

export interface EnergyConfig {
  settings: EnergySettings;
  equivalencies: EquivalencySettings;
  activities: EnergyFactor[];
}

export interface ActivityResult {
  key: ActivityKey;
  label: string;
  unit: string;
  category: ActivityCategory;
  amount: number;
  whPerUnit: number;
  wh: number;
}

export interface CategoryBreakdown {
  category: ActivityCategory;
  label: string;
  wh: number;
  percent: number;
}

export interface EnergyEquivalencies {
  smartphoneCharges: number;
  ledBulbHours: number;
  microwaveMinutes: number;
  evMiles: number;
  treesPerYear: number;
}

export interface CalculationResult {
  id: string;
  createdAt: string;
  inputs: EnergyInput;
  totalWh: number;
  totalKwh: number;
  costUsd: number;
  emissionsKgCo2e: number;
  activities: ActivityResult[];
  breakdown: CategoryBreakdown[];
  equivalencies: EnergyEquivalencies;
  settings: EnergySettings;
}

const nonNegativeNumber = () =>
  z.coerce
    .number({ invalid_type_error: "Enter a valid number." })
    .min(0, "Value cannot be negative.")
    .max(100000, "Value is too large for a daily estimate.");

export const energyInputSchema = z.object({
  laptopHours: nonNegativeNumber().max(24, "Hours cannot exceed 24."),
  desktopHours: nonNegativeNumber().max(24, "Hours cannot exceed 24."),
  gamingPcHours: nonNegativeNumber().max(24, "Hours cannot exceed 24."),
  smartphoneCharges: nonNegativeNumber().max(50, "Charges cannot exceed 50."),
  tabletHours: nonNegativeNumber().max(24, "Hours cannot exceed 24."),
  tvStreamingHours: nonNegativeNumber().max(24, "Hours cannot exceed 24."),
  videoStreamingHours: nonNegativeNumber().max(24, "Hours cannot exceed 24."),
  videoGameHours: nonNegativeNumber().max(24, "Hours cannot exceed 24."),
  chatGptPrompts: nonNegativeNumber().max(10000, "Prompts cannot exceed 10,000."),
  aiImageGenerations: nonNegativeNumber().max(10000, "Images cannot exceed 10,000."),
  aiVideoGenerations: nonNegativeNumber().max(1000, "Videos cannot exceed 1,000."),
  microwaveMinutes: nonNegativeNumber().max(1440, "Minutes cannot exceed 1,440."),
  otherElectronicsHours: nonNegativeNumber().max(24, "Hours cannot exceed 24.")
});

export const defaultInputs: EnergyInput = {
  laptopHours: 4,
  desktopHours: 0,
  gamingPcHours: 0,
  smartphoneCharges: 1,
  tabletHours: 0,
  tvStreamingHours: 2,
  videoStreamingHours: 1,
  videoGameHours: 0,
  chatGptPrompts: 20,
  aiImageGenerations: 2,
  aiVideoGenerations: 0,
  microwaveMinutes: 5,
  otherElectronicsHours: 1
};
