import { formatCurrency } from "@/lib/format";
import type { CalculationResult } from "@/types/energy";

function download(filename: string, blob: Blob) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function downloadCsv(result: CalculationResult) {
  const rows = [
    ["Metric", "Value"],
    ["Total Wh", result.totalWh.toString()],
    ["Total kWh", result.totalKwh.toString()],
    ["Estimated cost", result.costUsd.toString()],
    ["Estimated CO2e kg", result.emissionsKgCo2e.toString()],
    [],
    ["Activity", "Amount", "Unit", "Wh per unit", "Total Wh", "Category"],
    ...result.activities.map((activity) => [
      activity.label,
      activity.amount.toString(),
      activity.unit,
      activity.whPerUnit.toString(),
      activity.wh.toString(),
      activity.category
    ])
  ];

  const csv = rows
    .map((row) =>
      row
        .map((cell) => `"${String(cell ?? "").replaceAll('"', '""')}"`)
        .join(",")
    )
    .join("\n");

  download(
    `digital-energy-footprint-${result.createdAt.slice(0, 10)}.csv`,
    new Blob([csv], { type: "text/csv;charset=utf-8" })
  );
}

export async function downloadPdf(result: CalculationResult) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF();

  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text("Digital Energy Footprint", 16, 18);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.text(`Created: ${new Date(result.createdAt).toLocaleString()}`, 16, 28);
  doc.text(`Total energy: ${result.totalWh.toLocaleString()} Wh (${result.totalKwh} kWh)`, 16, 40);
  doc.text(`Estimated cost: ${formatCurrency(result.costUsd)}`, 16, 48);
  doc.text(`Estimated emissions: ${result.emissionsKgCo2e} kg CO2e`, 16, 56);

  doc.setFont("helvetica", "bold");
  doc.text("Activity breakdown", 16, 72);
  doc.setFont("helvetica", "normal");

  let y = 82;
  for (const activity of result.activities.filter((item) => item.wh > 0)) {
    doc.text(
      `${activity.label}: ${activity.wh.toLocaleString()} Wh (${activity.amount} ${activity.unit})`,
      16,
      y
    );
    y += 8;
    if (y > 275) {
      doc.addPage();
      y = 20;
    }
  }

  doc.save(`digital-energy-footprint-${result.createdAt.slice(0, 10)}.pdf`);
}
