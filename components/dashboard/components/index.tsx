"use client";

import React from "react";
import { useDashboard } from "@/context/DashboardContext";
import { mockTransactions, mockLiveCalls } from "../data/mock";
import { DollarSign, PhoneCall, Sparkles, Users } from "lucide-react";

// import PageHeader from "./PageHeader";
import StatsGrid from "./StatsGrid";
import RevenueChart from "./RevenueChart";
import AlertsPanel from "./AlertsPanel";
import RecentTransactions from "./RecentTransactions";
import LiveCallsPanel from "./LiveCallsPanel";

import type { StatItem, AlertItem, RevenueDay } from "../types/types";

// ── Static Data ─────────────────────────────────────────
const stats: StatItem[] = [
  {
    icon: DollarSign,
    label: "Today's Revenue",
    value: "$1,248",
    change: "+18%",
    trend: "up",
    color: "amber",
  },
  {
    icon: Users,
    label: "Active Customers",
    value: "2,841",
    change: "+42 today",
    trend: "up",
    color: "emerald",
  },
  {
    icon: Sparkles,
    label: "Active Readers",
    value: "128",
    change: "34 online",
    trend: "neutral",
    color: "violet",
  },
  {
    icon: PhoneCall,
    label: "Live Calls Now",
    value: "6",
    change: "148 today",
    trend: "neutral",
    color: "red",
  },
];

const revenueData: RevenueDay[] = [
  { label: "Mon", height: 45 },
  { label: "Tue", height: 60 },
  { label: "Wed", height: 40 },
  { label: "Thu", height: 75 },
  { label: "Fri", height: 55 },
  { label: "Sat", height: 85 },
  { label: "Today", height: 100 },
];

const revenueSummary = {
  weekTotal: "$8,420",
  vsLastWeek: "+$320",
  avgPerDay: "$1,203",
};

const alerts: AlertItem[] = [
  {
    text: "4 readers pending approval",
    time: "Now",
    severity: "critical",
  },
  {
    text: "3 payout requests need review",
    time: "2m",
    severity: "warning",
  },
  {
    text: "2 flagged calls need action",
    time: "15m",
    severity: "critical",
  },
  {
    text: "New reader Luna completed onboarding",
    time: "1h",
    severity: "info",
  },
];

// ── Component ───────────────────────────────────────────
const Dashboard: React.FC = () => {
  const { navigate } = useDashboard();

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Header */}
      {/* <PageHeader
        title="Dashboard"
        subtitle={`Welcome back, Super Admin · ${today}`}
        actions={
          <>
            <button
              type="button"
              // onClick={() => addToast("Report exported (demo)")}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 hover:shadow"
            >
              Export Report
            </button>
            <button
              type="button"
              // onClick={() => addToast("Announcement feature coming soon")}
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-violet-700 hover:shadow"
            >
              + New Announcement
            </button>
          </>
        }
      /> */}

      {/* KPI Stats */}
      <StatsGrid stats={stats} />

      {/* Revenue + Alerts */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-7">
        <div className="lg:col-span-4">
          <RevenueChart data={revenueData} summary={revenueSummary} />
        </div>
        <div className="lg:col-span-3">
          <AlertsPanel alerts={alerts} totalNew={5} />
        </div>
      </div>

      {/* Transactions + Live Calls */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <RecentTransactions
          transactions={mockTransactions}
          onViewAll={() => navigate("transactions")}
        />
        <LiveCallsPanel
          calls={mockLiveCalls}
          totalActive={6}
          additionalCalls={4}
        />
      </div>
    </div>
  );
};

export default Dashboard;
