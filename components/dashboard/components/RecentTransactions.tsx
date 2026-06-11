"use client";

import React from "react";
import type { Transaction } from "../types/types";

const cn = (...classes: Array<string | false | undefined | null>) =>
  classes.filter(Boolean).join(" ");

const typeVariant: Record<string, string> = {
  Call: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
  "Top-up": "bg-blue-50 text-blue-700 ring-1 ring-blue-200",
  Refund: "bg-red-50 text-red-700 ring-1 ring-red-200",
};

interface RecentTransactionsProps {
  transactions: Transaction[];
  onViewAll: () => void;
}

const RecentTransactions: React.FC<RecentTransactionsProps> = ({
  transactions,
  onViewAll,
}) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
        <h3 className="text-base font-semibold text-slate-900">
          Recent Transactions
        </h3>
        <button
          type="button"
          onClick={onViewAll}
          className="text-xs font-semibold text-violet-600 transition-colors hover:text-violet-700"
        >
          View All →
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/50">
              {["User", "Type", "Amount", "Time", "Status"].map((h) => (
                <th
                  key={h}
                  className="px-6 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-400"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {transactions.map((t) => (
              <tr
                key={t.id}
                className="border-b border-slate-50 transition-colors hover:bg-slate-50/50"
              >
                <td className="px-6 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-slate-100 to-slate-200 text-[11px] font-bold text-slate-600">
                      {t.user
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <span className="font-medium text-slate-900">{t.user}</span>
                  </div>
                </td>
                <td className="px-6 py-3.5">
                  <span
                    className={cn(
                      "inline-flex rounded-full px-2.5 py-1 text-xs font-semibold",
                      typeVariant[t.type] || typeVariant["Call"],
                    )}
                  >
                    {t.type}
                  </span>
                </td>
                <td className="px-6 py-3.5 font-mono text-sm font-semibold text-slate-700">
                  {t.credits} cr
                </td>
                <td className="px-6 py-3.5 text-slate-500">{t.time}</td>
                <td className="px-6 py-3.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    {t.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Empty state fallback */}
      {transactions.length === 0 && (
        <div className="p-8 text-center text-sm text-slate-400">
          No recent transactions
        </div>
      )}
    </div>
  );
};

export default RecentTransactions;
