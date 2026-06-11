

import type { LucideIcon } from "lucide-react";

export interface StatItem {
  icon: LucideIcon;
  label: string;
  value: string;
  change: string;
  trend: "up" | "down" | "neutral";
  color: "violet" | "blue" | "emerald" | "amber" | "red";
}

export interface AlertItem {
  text: string;
  time: string;
  severity: "critical" | "warning" | "info";
}

export interface RevenueDay {
  label: string;
  height: number;
}

export interface Transaction {
  id: string;
  user: string;
  type: string;
  credits: number;
  time: string;
  status: string;
}

export interface LiveCall {
  customer: string;
  reader: string;
  duration: string;
  rate: string;
  creditsLeft: number;
}