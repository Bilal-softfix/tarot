"use client";

import React from "react";
import type { AlertItem } from "../types/types";

const cn = (...classes: Array<string | false | undefined | null>) =>
  classes.filter(Boolean).join(" ");

const severityDot: Record<AlertItem["severity"], string> = {
  critical: "bg-red-500",
  warning: "bg-amber-500",
  info: "bg-blue-500",
};

const severityBg: Record<AlertItem["severity"], string> = {
  critical: "hover:bg-red-50/50",
  warning: "hover:bg-amber-50/50",
  info: "hover:bg-blue-50/50",
};

interface AlertsPanelProps {
  alerts: AlertItem[];
  totalNew: number;
}

const AlertsPanel: React.FC<AlertsPanelProps> = ({ alerts, totalNew }) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="mb-5 flex items-center justify-between">
        <h3 className="text-base font-semibold text-slate-900">Alerts</h3>
        {totalNew > 0 && (
          <span className="inline-flex items-center rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-600 ring-1 ring-red-100">
            {totalNew} new
          </span>
        )}
      </div>

      {/* Alert List */}
      <div className="space-y-1">
        {alerts.map((alert, i) => (
          <div
            key={i}
            className={cn(
              "flex items-start gap-3 rounded-xl px-3 py-3 transition-colors cursor-pointer",
              severityBg[alert.severity],
            )}
          >
            <div
              className={cn(
                "mt-1.5 h-2 w-2 shrink-0 rounded-full",
                severityDot[alert.severity],
              )}
            />
            <span className="flex-1 text-sm text-slate-700">{alert.text}</span>
            <span className="shrink-0 text-xs text-slate-400">
              {alert.time}
            </span>
          </div>
        ))}
      </div>

      {/* View All */}
      <button
        type="button"
        className="mt-4 w-full rounded-xl py-2.5 text-center text-xs font-medium text-violet-600 transition-colors hover:bg-violet-50"
      >
        View all alerts →
      </button>
    </div>
  );
};

export default AlertsPanel;
