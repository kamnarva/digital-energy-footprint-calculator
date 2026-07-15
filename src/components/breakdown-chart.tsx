"use client";

import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  type TooltipProps
} from "recharts";
import { formatWh } from "@/lib/format";
import type { CategoryBreakdown } from "@/types/energy";

const colors = ["#116466", "#F2B84B", "#D95D39", "#2F855A", "#657786"];

function ChartTooltip({
  active,
  payload
}: TooltipProps<number, string>) {
  if (!active || !payload?.length) {
    return null;
  }

  const item = payload[0].payload as CategoryBreakdown;
  return (
    <div className="rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm shadow-lg dark:border-zinc-700 dark:bg-zinc-900">
      <p className="font-semibold text-zinc-950 dark:text-white">{item.label}</p>
      <p className="text-zinc-600 dark:text-zinc-300">
        {formatWh(item.wh)} · {item.percent.toFixed(1)}%
      </p>
    </div>
  );
}

export function BreakdownChart({ data }: { data: CategoryBreakdown[] }) {
  const visibleData = data.filter((item) => item.wh > 0);

  if (visibleData.length === 0) {
    return (
      <div className="grid h-72 place-items-center rounded-lg border border-dashed border-zinc-300 text-sm text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
        Enter usage to see category contributions.
      </div>
    );
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_16rem]">
      <div className="h-72 min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={visibleData}
              dataKey="wh"
              nameKey="label"
              innerRadius="58%"
              outerRadius="82%"
              paddingAngle={3}
            >
              {visibleData.map((item, index) => (
                <Cell key={item.category} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip content={<ChartTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <ul className="space-y-3">
        {visibleData.map((item, index) => (
          <li
            key={item.category}
            className="flex items-center justify-between gap-3 rounded-md bg-zinc-50 px-3 py-2 text-sm dark:bg-zinc-900"
          >
            <span className="flex min-w-0 items-center gap-2">
              <span
                className="h-3 w-3 shrink-0 rounded-sm"
                style={{ backgroundColor: colors[index % colors.length] }}
              />
              <span className="truncate font-medium">{item.label}</span>
            </span>
            <span className="shrink-0 text-zinc-600 dark:text-zinc-300">
              {item.percent.toFixed(1)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
