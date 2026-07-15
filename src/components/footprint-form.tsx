"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Calculator, RotateCcw } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { energyConfig } from "@/lib/calculator";
import { Button, NumberField, Panel } from "@/components/ui";
import {
  defaultInputs,
  energyInputSchema,
  type EnergyInput
} from "@/types/energy";

const fieldGroups = [
  {
    title: "Computing",
    keys: ["laptopHours", "desktopHours", "smartphoneCharges", "tabletHours"]
  },
  {
    title: "Media and gaming",
    keys: ["gamingPcHours", "tvStreamingHours", "videoStreamingHours", "videoGameHours"]
  },
  {
    title: "AI and household",
    keys: [
      "chatGptPrompts",
      "aiImageGenerations",
      "aiVideoGenerations",
      "microwaveMinutes",
      "otherElectronicsHours"
    ]
  }
] as const;

const factorByKey = Object.fromEntries(
  energyConfig.activities.map((factor) => [factor.key, factor])
);

export function FootprintForm({
  initialValues,
  onCalculate
}: {
  initialValues: EnergyInput;
  onCalculate: (inputs: EnergyInput) => void;
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<EnergyInput>({
    resolver: zodResolver(energyInputSchema),
    defaultValues: initialValues
  });

  useEffect(() => {
    reset(initialValues);
  }, [initialValues, reset]);

  return (
    <Panel title="Daily technology usage">
      <form
        className="space-y-6"
        onSubmit={handleSubmit((values) => onCalculate(values))}
      >
        {fieldGroups.map((group) => (
          <fieldset key={group.title} className="space-y-3">
            <legend className="mb-3 text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              {group.title}
            </legend>
            <div className="grid gap-4 sm:grid-cols-2">
              {group.keys.map((key) => {
                const factor = factorByKey[key];
                return (
                  <NumberField
                    key={key}
                    label={factor.label}
                    description={factor.unit}
                    error={errors[key]?.message}
                    {...register(key, { valueAsNumber: true })}
                  />
                );
              })}
            </div>
          </fieldset>
        ))}

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button type="submit" disabled={isSubmitting} className="flex-1">
            <Calculator aria-hidden="true" size={18} />
            Calculate My Digital Footprint
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={() => reset(defaultInputs)}
          >
            <RotateCcw aria-hidden="true" size={18} />
            Reset
          </Button>
        </div>
      </form>
    </Panel>
  );
}
