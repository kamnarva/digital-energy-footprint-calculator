import { defaultInputs, energyInputSchema, type EnergyInput } from "@/types/energy";

export function encodeInputs(inputs: EnergyInput) {
  const json = JSON.stringify(inputs);
  return btoa(encodeURIComponent(json));
}

export function decodeInputs(encoded: string | null): EnergyInput | null {
  if (!encoded) {
    return null;
  }

  try {
    const decoded = decodeURIComponent(atob(encoded));
    const parsed = energyInputSchema.safeParse({
      ...defaultInputs,
      ...JSON.parse(decoded)
    });
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}

export function buildShareUrl(inputs: EnergyInput) {
  const url = new URL(window.location.href);
  url.pathname = "/";
  url.search = "";
  url.searchParams.set("share", encodeInputs(inputs));
  return url.toString();
}
