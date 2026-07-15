const config = {
  settings: { electricityRateUsdPerKwh: 0.17, emissionsKgCo2ePerKwh: 0.386 },
  equivalencies: {
    smartphoneChargeWh: 12,
    ledBulbWattage: 9,
    microwaveWattage: 1100,
    evWhPerMile: 300,
    treeKgCo2ePerYear: 21.77
  },
  activities: [
    { key: "laptopHours", label: "Laptop use", unit: "hours", category: "COMPUTING", whPerUnit: 55 },
    { key: "desktopHours", label: "Desktop PC use", unit: "hours", category: "COMPUTING", whPerUnit: 160 },
    { key: "gamingPcHours", label: "Gaming PC use", unit: "hours", category: "GAMING", whPerUnit: 450 },
    { key: "smartphoneCharges", label: "Smartphone charges", unit: "charges", category: "COMPUTING", whPerUnit: 12 },
    { key: "tabletHours", label: "Tablet use", unit: "hours", category: "COMPUTING", whPerUnit: 12 },
    { key: "tvStreamingHours", label: "TV streaming", unit: "hours", category: "STREAMING", whPerUnit: 120 },
    { key: "videoStreamingHours", label: "Video streaming", unit: "hours", category: "STREAMING", whPerUnit: 80 },
    { key: "videoGameHours", label: "Video game usage", unit: "hours", category: "GAMING", whPerUnit: 200 },
    { key: "chatGptPrompts", label: "ChatGPT prompts", unit: "prompts", category: "AI_USAGE", whPerUnit: 0.4 },
    { key: "aiImageGenerations", label: "AI image generations", unit: "images", category: "AI_USAGE", whPerUnit: 3 },
    { key: "aiVideoGenerations", label: "AI video generations", unit: "videos", category: "AI_USAGE", whPerUnit: 60 },
    { key: "microwaveMinutes", label: "Microwave use", unit: "minutes", category: "HOUSEHOLD", whPerUnit: 18.33 },
    { key: "otherElectronicsHours", label: "Other electronics use", unit: "hours", category: "HOUSEHOLD", whPerUnit: 75 }
  ]
};
const defaults = {
  laptopHours: 4, desktopHours: 0, gamingPcHours: 0, smartphoneCharges: 1, tabletHours: 0,
  tvStreamingHours: 2, videoStreamingHours: 1, videoGameHours: 0, chatGptPrompts: 20,
  aiImageGenerations: 2, aiVideoGenerations: 0, microwaveMinutes: 5, otherElectronicsHours: 1
};
const groups = [
  ["Computing", ["laptopHours", "desktopHours", "smartphoneCharges", "tabletHours"]],
  ["Media and gaming", ["gamingPcHours", "tvStreamingHours", "videoStreamingHours", "videoGameHours"]],
  ["AI and household", ["chatGptPrompts", "aiImageGenerations", "aiVideoGenerations", "microwaveMinutes", "otherElectronicsHours"]]
];
const labels = { AI_USAGE: "AI usage", STREAMING: "Streaming", GAMING: "Gaming", COMPUTING: "Computing", HOUSEHOLD: "Household electronics" };
const colors = { AI_USAGE: "#116466", STREAMING: "#F2B84B", GAMING: "#D95D39", COMPUTING: "#2F855A", HOUSEHOLD: "#657786" };
let current = null;

function money(value) { return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: value < 1 ? 3 : 2 }).format(value); }
function num(value, digits = 1) { return new Intl.NumberFormat("en-US", { maximumFractionDigits: digits }).format(value); }
function wh(value) { return `${Math.round(value).toLocaleString()} Wh`; }
function kwh(value) { return `${value.toFixed(value >= 10 ? 1 : 2)} kWh`; }
function co2(value) { return `${value.toFixed(value >= 10 ? 1 : 3)} kg CO2e`; }
function encodeInputs(inputs) { return btoa(encodeURIComponent(JSON.stringify(inputs))); }
function decodeInputs(encoded) {
  try { return encoded ? { ...defaults, ...JSON.parse(decodeURIComponent(atob(encoded))) } : null; } catch { return null; }
}
function readInputs() {
  return Object.fromEntries(config.activities.map((a) => [a.key, Math.max(0, Number(document.querySelector(`[name="${a.key}"]`).value) || 0)]));
}
function calculate(inputs) {
  const activities = config.activities.map((a) => ({ ...a, amount: inputs[a.key] || 0, wh: (inputs[a.key] || 0) * a.whPerUnit }));
  const totalWh = activities.reduce((sum, a) => sum + a.wh, 0);
  const totalKwh = totalWh / 1000;
  const breakdown = Object.keys(labels).map((category) => {
    const value = activities.filter((a) => a.category === category).reduce((sum, a) => sum + a.wh, 0);
    return { category, label: labels[category], wh: value, percent: totalWh ? (value / totalWh) * 100 : 0 };
  });
  const emissionsKgCo2e = totalKwh * config.settings.emissionsKgCo2ePerKwh;
  return {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    inputs,
    activities,
    breakdown,
    totalWh,
    totalKwh,
    costUsd: totalKwh * config.settings.electricityRateUsdPerKwh,
    emissionsKgCo2e,
    equivalencies: {
      smartphoneCharges: totalWh / config.equivalencies.smartphoneChargeWh,
      ledBulbHours: totalWh / config.equivalencies.ledBulbWattage,
      microwaveMinutes: (totalWh / config.equivalencies.microwaveWattage) * 60,
      evMiles: totalWh / config.equivalencies.evWhPerMile,
      treesPerYear: emissionsKgCo2e / config.equivalencies.treeKgCo2ePerYear
    }
  };
}
function saveHistory(result) {
  const history = JSON.parse(localStorage.getItem("digital-energy-footprint-history") || "[]");
  localStorage.setItem("digital-energy-footprint-history", JSON.stringify([result, ...history.filter((h) => h.id !== result.id)].slice(0, 20)));
}
function renderFields(inputs) {
  const byKey = Object.fromEntries(config.activities.map((a) => [a.key, a]));
  document.querySelector("#fields").innerHTML = groups.map(([title, keys]) => `
    <fieldset><legend>${title}</legend><div class="grid">
      ${keys.map((key) => `<label><span>${byKey[key].label}<small>${byKey[key].unit}</small></span><input name="${key}" type="number" min="0" step="0.1" value="${inputs[key] ?? 0}" /></label>`).join("")}
    </div></fieldset>
  `).join("");
}
function render(result) {
  current = result;
  document.querySelector("#stats").innerHTML = [
    ["Energy", wh(result.totalWh), kwh(result.totalKwh)],
    ["Cost", money(result.costUsd), `Rate: ${money(config.settings.electricityRateUsdPerKwh)}/kWh`],
    ["Carbon", co2(result.emissionsKgCo2e), `${config.settings.emissionsKgCo2ePerKwh} kg CO2e/kWh`],
    ["EV equivalent", `${num(result.equivalencies.evMiles, 2)} mi`, "Approximate electric driving"]
  ].map(([label, value, detail]) => `<div class="stat"><small>${label}</small><strong>${value}</strong><p>${detail}</p></div>`).join("");
  const stops = [];
  let cursor = 0;
  result.breakdown.forEach((b) => {
    if (b.percent > 0) {
      stops.push(`${colors[b.category]} ${cursor}% ${cursor + b.percent}%`);
      cursor += b.percent;
    }
  });
  document.querySelector("#donut").style.background = stops.length ? `conic-gradient(${stops.join(",")})` : "#dce3ea";
  document.querySelector("#legend").innerHTML = result.breakdown.filter((b) => b.wh > 0).map((b) => `
    <div class="legend-row"><span><i class="swatch" style="background:${colors[b.category]}"></i><b>${b.label}</b></span><span>${b.percent.toFixed(1)}%</span></div>
  `).join("") || `<div class="legend-row">Enter usage to see contributions.</div>`;
  document.querySelector("#equivs").innerHTML = [
    [num(result.equivalencies.smartphoneCharges), "smartphone charges"],
    [num(result.equivalencies.ledBulbHours), "LED bulb hours"],
    [num(result.equivalencies.microwaveMinutes), "microwave minutes"],
    [num(result.equivalencies.evMiles, 2), "EV miles"],
    [num(result.equivalencies.treesPerYear, 4), "trees for one year"]
  ].map(([value, label]) => `<div class="equiv"><strong>${value}</strong><p>${label}</p></div>`).join("");
}
function renderHistory() {
  const history = JSON.parse(localStorage.getItem("digital-energy-footprint-history") || "[]");
  document.querySelector("#historyTable").innerHTML = history.length ? `
    <table><thead><tr><th>Date</th><th>Energy</th><th>Cost</th><th>Carbon</th><th>Top category</th><th>Open</th></tr></thead><tbody>
    ${history.map((h) => {
      const top = [...h.breakdown].sort((a, b) => b.wh - a.wh)[0];
      return `<tr><td>${new Date(h.createdAt).toLocaleString()}</td><td>${kwh(h.totalKwh)}</td><td>${money(h.costUsd)}</td><td>${co2(h.emissionsKgCo2e)}</td><td>${top?.label || "None"}</td><td><button class="secondary" onclick="loadHistory('${encodeInputs(h.inputs)}')">Load</button></td></tr>`;
    }).join("")}</tbody></table>` : `<p class="lead">No saved calculations yet. Run the calculator and results will be stored locally in this browser.</p>`;
}
window.loadHistory = (encoded) => {
  const inputs = decodeInputs(encoded) || defaults;
  renderFields(inputs);
  render(calculate(inputs));
  document.querySelector("#historyView").classList.add("hidden");
  document.querySelector("#calculatorView").classList.remove("hidden");
  document.querySelector("#resultsView").classList.remove("hidden");
};
function downloadCsv() {
  const rows = [["Metric", "Value"], ["Total Wh", current.totalWh], ["Total kWh", current.totalKwh], ["Cost USD", current.costUsd], ["CO2e kg", current.emissionsKgCo2e], [], ["Activity", "Amount", "Unit", "Wh per unit", "Total Wh", "Category"], ...current.activities.map((a) => [a.label, a.amount, a.unit, a.whPerUnit, a.wh, a.category])];
  const csv = rows.map((row) => row.map((cell) => `"${String(cell ?? "").replaceAll('"', '""')}"`).join(",")).join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  const a = document.createElement("a");
  a.href = url; a.download = `digital-energy-footprint-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
  URL.revokeObjectURL(url);
}
function init() {
  const params = new URLSearchParams(location.search);
  const inputs = decodeInputs(params.get("share")) || defaults;
  renderFields(inputs);
  render(calculate(inputs));
  document.querySelector("#form").addEventListener("submit", (event) => {
    event.preventDefault();
    const result = calculate(readInputs());
    saveHistory(result);
    render(result);
  });
  document.querySelector("#resetBtn").addEventListener("click", () => renderFields(defaults));
  document.querySelector("#themeBtn").addEventListener("click", () => {
    const dark = document.documentElement.dataset.theme !== "dark";
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("theme", dark ? "dark" : "light");
  });
  document.documentElement.dataset.theme = localStorage.getItem("theme") || "light";
  document.querySelector("#historyBtn").addEventListener("click", () => {
    renderHistory();
    document.querySelector("#historyView").classList.remove("hidden");
    document.querySelector("#calculatorView").classList.add("hidden");
    document.querySelector("#resultsView").classList.add("hidden");
  });
  document.querySelector("#backBtn").addEventListener("click", () => {
    document.querySelector("#historyView").classList.add("hidden");
    document.querySelector("#calculatorView").classList.remove("hidden");
    document.querySelector("#resultsView").classList.remove("hidden");
  });
  document.querySelector("#clearHistoryBtn").addEventListener("click", () => {
    localStorage.removeItem("digital-energy-footprint-history");
    renderHistory();
  });
  document.querySelector("#csvBtn").addEventListener("click", downloadCsv);
  document.querySelector("#pdfBtn").addEventListener("click", () => print());
  document.querySelector("#shareBtn").addEventListener("click", async () => {
    const url = new URL(location.href);
    url.searchParams.set("share", encodeInputs(current.inputs));
    try { await navigator.clipboard.writeText(url.toString()); document.querySelector("#shareBtn").textContent = "Share link copied"; }
    catch { document.querySelector("#shareBtn").textContent = url.toString(); }
    setTimeout(() => document.querySelector("#shareBtn").textContent = "Copy share URL", 2200);
  });
}
init();
