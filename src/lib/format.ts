export function formatWh(value: number) {
  return `${Math.round(value).toLocaleString()} Wh`;
}

export function formatKwh(value: number) {
  return `${value.toFixed(value >= 10 ? 1 : 2)} kWh`;
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: value < 1 ? 3 : 2,
    maximumFractionDigits: value < 1 ? 3 : 2
  }).format(value);
}

export function formatCo2(value: number) {
  return `${value.toFixed(value >= 10 ? 1 : 3)} kg CO2e`;
}

export function compactNumber(value: number, maximumFractionDigits = 1) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits
  }).format(value);
}
