"use client";

import React from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { StatItem } from "../types/types";

const cn = (...classes: Array<string | false | undefined | null>) =>
  classes.filter(Boolean).join(" ");

const colorMap: Record<StatItem["color"], { bg: string; icon: string }> = {
  violet: { bg: "bg-violet-50", icon: "text-violet-600" },
  blue: { bg: "bg-blue-50", icon: "text-blue-600" },
  emerald: { bg: "bg-emerald-50", icon: "text-emerald-600" },
  amber: { bg: "bg-amber-50", icon: "text-amber-600" },
  red: { bg: "bg-red-50", icon: "text-red-600" },
};

interface StatsGridProps {
  stats: StatItem[];
}

const StatsGrid: React.FC<StatsGridProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        const colors = colorMap[stat.color];

        return (
          <div
            key={stat.label}
            className="group relative overflow-hidden rounded-2xl border border-purple-200/50 bg-gradient-to-br from-white via-purple-50/70 to-violet-100/80 p-5 shadow-lg shadow-purple-500/10 transition-all duration-300 before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/30 before:to-transparent before:opacity-0 hover:before:opacity-100
"
          >
            <div className="flex items-center justify-between">
              <div
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105",
                  colors.bg,
                )}
              >
                <Icon className={cn("h-5 w-5", colors.icon)} />
              </div>

              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold",
                  stat.trend === "up" && "bg-emerald-50 text-emerald-700",
                  stat.trend === "down" && "bg-red-50 text-red-600",
                  stat.trend === "neutral" && "bg-slate-100 text-slate-600",
                )}
              >
                {stat.trend === "up" && <ArrowUpRight className="h-3 w-3" />}
                {stat.trend === "down" && (
                  <ArrowDownRight className="h-3 w-3" />
                )}
                {stat.change}
              </span>
            </div>

            <div className="mt-4">
              <div className="text-2xl font-bold text-slate-900">
                {stat.value}
              </div>
              <div className="mt-0.5 text-sm text-slate-500">{stat.label}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatsGrid;
