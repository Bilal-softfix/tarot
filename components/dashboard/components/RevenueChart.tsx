"use client";

import React, { useState } from "react";
import type { RevenueDay } from "../types/types";

const cn = (...classes: Array<string | false | undefined | null>) =>
  classes.filter(Boolean).join(" ");

interface RevenueSummary {
  weekTotal: string;
  vsLastWeek: string;
  avgPerDay: string;
}

interface RevenueChartProps {
  data: RevenueDay[];
  summary: RevenueSummary;
}

const RevenueChart: React.FC<RevenueChartProps> = ({ data, summary }) => {
  const [timeRange, setTimeRange] = useState("This Week");
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="mb-5 flex items-center justify-between">
        <h3 className="text-base font-semibold text-slate-900">
          Revenue — Last 7 Days
        </h3>
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 transition focus:border-violet-300 focus:outline-none focus:ring-2 focus:ring-violet-100"
        >
          <option>This Week</option>
          <option>Last Week</option>
          <option>Last Month</option>
        </select>
      </div>

      {/* Summary */}
      <div className="mb-6 flex gap-8">
        <div>
          <div className="text-2xl font-bold text-slate-900">
            {summary.weekTotal}
          </div>
          <div className="text-xs text-slate-500">Week Total</div>
        </div>
        <div>
          <div className="text-lg font-semibold text-emerald-600">
            {summary.vsLastWeek}
          </div>
          <div className="text-xs text-slate-500">vs last week</div>
        </div>
        <div>
          <div className="text-lg font-semibold text-violet-600">
            {summary.avgPerDay}
          </div>
          <div className="text-xs text-slate-500">Avg / day</div>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="flex h-36 items-end gap-2">
        {data.map((day, i) => {
          const isToday = i === data.length - 1;
          const isHovered = hoveredBar === i;

          return (
            <div
              key={i}
              className="group relative flex-1"
              onMouseEnter={() => setHoveredBar(i)}
              onMouseLeave={() => setHoveredBar(null)}
            >
              {/* Tooltip */}
              {isHovered && (
                <div className="absolute -top-8 left-1/2 z-10 -translate-x-1/2 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 shadow-md whitespace-nowrap">
                  ${Math.round(day.height * 84.2)}
                </div>
              )}

              <div
                className={cn(
                  "w-full rounded-t-lg transition-all duration-300 cursor-pointer",
                  isHovered && "opacity-90 scale-x-105",
                )}
                style={{
                  height: `${day.height}%`,
                  background: isToday
                    ? "linear-gradient(to top, #7c3aed, #a78bfa)"
                    : isHovered
                      ? "linear-gradient(to top, #c4b5fd, #a78bfa)"
                      : "linear-gradient(to top, #e2e8f0, #cbd5e1)",
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Labels */}
      <div className="mt-2 flex">
        {data.map((day, i) => (
          <div
            key={i}
            className={cn(
              "flex-1 text-center text-[11px]",
              i === data.length - 1
                ? "font-semibold text-violet-600"
                : "text-slate-400",
            )}
          >
            {day.label}
          </div>
        ))}
      </div>
    </div>
  );
};

export default RevenueChart;
