"use client";

import React from "react";
import type { LiveCall } from "../types/types";
import { PhoneCall } from "lucide-react";

interface LiveCallsPanelProps {
  calls: LiveCall[];
  totalActive: number;
  additionalCalls?: number;
}

const LiveCallsPanel: React.FC<LiveCallsPanelProps> = ({
  calls,
  totalActive,
  additionalCalls = 0,
}) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <PhoneCall className="h-4 w-4 text-slate-400" />
          <h3 className="text-base font-semibold text-slate-900">Live Calls</h3>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
          {totalActive} active
        </span>
      </div>

      {/* Call Cards */}
      <div className="space-y-3">
        {calls.map((call, i) => (
          <div
            key={i}
            className="group flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/50 p-4 transition-all duration-200 hover:border-slate-200 hover:bg-white hover:shadow-sm"
          >
            {/* Pulse indicator */}
            <div className="relative">
              <div className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <div className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-30" />
            </div>

            {/* Call info */}
            <div className="min-w-0 flex-1">
              <div className="text-sm font-medium text-slate-900">
                {call.customer}
                <span className="mx-1.5 text-slate-300">→</span>
                {call.reader}
              </div>
              <div className="mt-0.5 text-xs text-slate-500">
                {call.rate} · {call.creditsLeft} cr remaining
              </div>
            </div>

            {/* Duration */}
            <div className="rounded-lg bg-violet-50 px-3 py-1.5 font-mono text-sm font-bold text-violet-700">
              {call.duration}
            </div>
          </div>
        ))}
      </div>

      {/* Additional calls indicator */}
      {additionalCalls > 0 && (
        <button
          type="button"
          className="mt-4 w-full rounded-xl py-2.5 text-center text-xs font-medium text-violet-600 transition-colors hover:bg-violet-50"
        >
          + {additionalCalls} more active calls →
        </button>
      )}

      {/* Empty state */}
      {calls.length === 0 && (
        <div className="flex flex-col items-center py-8 text-center">
          <PhoneCall className="mb-2 h-8 w-8 text-slate-300" />
          <p className="text-sm text-slate-400">No active calls right now</p>
        </div>
      )}
    </div>
  );
};

export default LiveCallsPanel;
