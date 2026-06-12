// src/components/dashboard/Sidebar.tsx
"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useDashboard } from "@/context/DashboardContext";
import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  ChevronRight,
  CircleHelp,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Palette,
  PhoneCall,
  ScrollText,
  Settings2,
  Sparkles,
  Users,
  Wallet,
  PanelLeftClose,
  PanelLeft,
} from "lucide-react";

// ── Types ──────────────────────────────────────────────
type ChildItem = {
  id: string;
  label: string;
  count?: number;
};

type LinkItem = {
  type: "link";
  id: string;
  label: string;
  icon: LucideIcon;
  count?: number;
};

type GroupItem = {
  type: "group";
  id: string;
  label: string;
  icon: LucideIcon;
  items: ChildItem[];
};

type NavItem = LinkItem | GroupItem;

// ── Navigation Data ────────────────────────────────────
const navigation: { title: string; items: NavItem[] }[] = [
  {
    title: "Main",
    items: [
      {
        type: "link",
        id: "dashboard",
        label: "Dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "Operations",
    items: [
      {
        type: "group",
        id: "users-menu",
        label: "Users",
        icon: Users,
        items: [
          { id: "customers", label: "All Customers" },
          { id: "readers", label: "All Readers" },
          { id: "pending", label: "Pending Approval", count: 4 },
          { id: "suspended", label: "Suspended" },
        ],
      },
      {
        type: "group",
        id: "calls-menu",
        label: "Calls",
        icon: PhoneCall,
        items: [
          { id: "livecalls", label: "Live Calls", count: 6 },
          { id: "callhistory", label: "Call History" },
          { id: "flaggedcalls", label: "Flagged Calls", count: 2 },
        ],
      },
      {
        type: "group",
        id: "financials-menu",
        label: "Financials",
        icon: Wallet,
        items: [
          { id: "revenue", label: "Revenue Overview" },
          { id: "transactions", label: "Transactions" },
          { id: "payouts", label: "Payout Requests", count: 3 },
          { id: "refunds", label: "Refunds" },
        ],
      },
      {
        type: "group",
        id: "questions-menu",
        label: "Questions",
        icon: CircleHelp,
        items: [
          { id: "questions", label: "All Questions" },
          { id: "q-pending", label: "Pending" },
          { id: "q-flagged", label: "Flagged", count: 1 },
        ],
      },
      {
        type: "group",
        id: "messages-menu",
        label: "Messages",
        icon: MessageSquare,
        items: [
          { id: "msg-threads", label: "All Threads" },
          { id: "msg-flagged", label: "Flagged" },
        ],
      },
    ],
  },
  {
    title: "Analytics & Content",
    items: [
      {
        type: "group",
        id: "analytics-menu",
        label: "Analytics",
        icon: BarChart3,
        items: [
          { id: "analytics", label: "Overview" },
          { id: "rev-report", label: "Revenue Reports" },
          { id: "user-report", label: "User Reports" },
        ],
      },
      {
        type: "group",
        id: "content-menu",
        label: "Content",
        icon: Palette,
        items: [
          { id: "featured", label: "Featured Readers" },
          { id: "promotions", label: "Promotions" },
          { id: "reviews", label: "Reviews & Ratings" },
        ],
      },
    ],
  },
  {
    title: "Configuration",
    items: [
      {
        type: "group",
        id: "settings-menu",
        label: "Settings",
        icon: Settings2,
        items: [
          { id: "platform-settings", label: "Platform Settings" },
          { id: "credit-packages", label: "Credit Packages" },
          { id: "gateways", label: "Payment Gateways" },
          { id: "notif-templates", label: "Notif. Templates" },
        ],
      },
      {
        type: "link",
        id: "audit",
        label: "Audit Logs",
        icon: ScrollText,
      },
    ],
  },
];

// ── Utilities ──────────────────────────────────────────
const cn = (...classes: Array<string | false | undefined | null>) =>
  classes.filter(Boolean).join(" ");

const defaultOpenMenus: Record<string, boolean> = {
  "users-menu": true,
  "calls-menu": true,
  "financials-menu": false,
  "questions-menu": false,
  "messages-menu": false,
  "analytics-menu": false,
  "content-menu": false,
  "settings-menu": false,
};

// ── Component ──────────────────────────────────────────
const Sidebar: React.FC = () => {
  const { activeSection, navigate, logout, sidebarOpen, toggleSidebar } =
    useDashboard();

  //   const [openMenus, setOpenMenus] =
  //     useState<Record<string, boolean>>(defaultOpenMenus);

  // Auto-expand parent when a child route is active
  //   useEffect(() => {
  //     setOpenMenus((prev) => {
  //       const next = { ...prev };
  //       navigation.forEach((section) => {
  //         section.items.forEach((item) => {
  //           if (
  //             item.type === "group" &&
  //             item.items.some((sub) => sub.id === activeSection)
  //           ) {
  //             next[item.id] = true;
  //           }
  //         });
  //       });
  //       return next;
  //     });
  //   }, [activeSection]);

  const openMenus = useMemo(() => {
    const next: Record<string, boolean> = { ...defaultOpenMenus };

    navigation.forEach((section) => {
      section.items.forEach((item) => {
        if (
          item.type === "group" &&
          item.items.some((sub) => sub.id === activeSection)
        ) {
          next[item.id] = true;
        }
      });
    });

    return next;
  }, [activeSection]);

  //   const toggleMenu = (key: string) =>
  //     setOpenMenus((prev) => ({ ...prev, [key]: !prev[key] }));

  const isGroupActive = (group: GroupItem) =>
    group.items.some((item) => item.id === activeSection);

  // ── Badge ────────────────────────────────────────────
  const renderBadge = (count?: number, active?: boolean) => {
    if (count === undefined) return null;
    return (
      <span
        className={cn(
          "inline-flex min-w-[20px] items-center justify-center rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none",
          active
            ? "bg-violet-100 text-violet-700"
            : "bg-red-50 text-red-600 ring-1 ring-red-100",
        )}
      >
        {count}
      </span>
    );
  };

  // ── Link Item ────────────────────────────────────────
  const renderLink = (item: LinkItem) => {
    const active = activeSection === item.id;
    const Icon = item.icon;

    return (
      <button
        key={item.id}
        type="button"
        onClick={() => navigate(item.id)}
        aria-current={active ? "page" : undefined}
        className={cn(
          "group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition-all duration-150",
          active
            ? "bg-violet-50 text-violet-700 shadow-sm shadow-violet-100/50 ring-1 ring-violet-100"
            : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
        )}
      >
        {active && (
          <div className="absolute -left-[13px] top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-violet-600" />
        )}
        <Icon
          className={cn(
            "h-[18px] w-[18px] shrink-0 transition-colors",
            active
              ? "text-violet-600"
              : "text-slate-400 group-hover:text-slate-500",
          )}
          strokeWidth={active ? 2.2 : 1.8}
        />
        {sidebarOpen && (
          <>
            <span className="flex-1 text-left">{item.label}</span>
            {renderBadge(item.count, active)}
          </>
        )}
      </button>
    );
  };

  // ── Group Item ───────────────────────────────────────
  const renderGroup = (item: GroupItem) => {
    const Icon = item.icon;
    const active = isGroupActive(item);
    const open = openMenus[item.id];
    const totalCount = item.items.reduce(
      (sum, sub) => sum + (sub.count || 0),
      0,
    );

    return (
      <div key={item.id}>
        <button
          type="button"
          onClick={() => openMenus}
          aria-expanded={open}
          aria-controls={`${item.id}-submenu`}
          className={cn(
            "group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition-all duration-150",
            active
              ? "bg-slate-50 text-slate-900"
              : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
          )}
        >
          {active && (
            <div className="absolute -left-[13px] top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-violet-600" />
          )}
          <Icon
            className={cn(
              "h-[18px] w-[18px] shrink-0 transition-colors",
              active
                ? "text-violet-600"
                : "text-slate-400 group-hover:text-slate-500",
            )}
            strokeWidth={active ? 2.2 : 1.8}
          />
          {sidebarOpen && (
            <>
              <span className="flex-1 text-left">{item.label}</span>
              {!open && totalCount > 0 && renderBadge(totalCount, false)}
              <ChevronRight
                className={cn(
                  "h-3.5 w-3.5 text-slate-400 transition-transform duration-200",
                  open && "rotate-90",
                )}
              />
            </>
          )}
        </button>

        {open && sidebarOpen && (
          <div
            id={`${item.id}-submenu`}
            className="relative ml-[21px] mt-1 space-y-0.5 border-l border-slate-200 pl-4"
          >
            {item.items.map((subItem) => {
              const subActive = activeSection === subItem.id;

              return (
                <button
                  key={subItem.id}
                  type="button"
                  onClick={() => navigate(subItem.id)}
                  aria-current={subActive ? "page" : undefined}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-[7px] text-[13px] transition-all duration-150",
                    subActive
                      ? "bg-violet-50 font-medium text-violet-700"
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-700",
                  )}
                >
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full transition-colors",
                      subActive ? "bg-violet-500" : "bg-slate-300",
                    )}
                  />
                  <span className="flex-1 text-left">{subItem.label}</span>
                  {renderBadge(subItem.count, subActive)}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      <aside
        className={cn(
          "fixed left-0 top-0 z-50 flex h-screen flex-col border-r border-slate-200 bg-white transition-all duration-300 lg:relative lg:z-auto",
          sidebarOpen ? "w-[270px]" : "w-[70px]",
          !sidebarOpen && "items-center",
        )}
      >
        {/* ── Header ───────────────────────────────────── */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-100 px-4">
          {sidebarOpen ? (
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-md shadow-violet-200">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <div>
                <div className="text-[13px] font-bold tracking-tight text-slate-900">
                  PSYCHIFY
                </div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-400">
                  Admin Panel
                </div>
              </div>
            </div>
          ) : (
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-md shadow-violet-200">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
          )}

          <button
            type="button"
            onClick={toggleSidebar}
            className={cn(
              "hidden rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 lg:block",
              !sidebarOpen && "mt-0",
            )}
          >
            {sidebarOpen ? (
              <PanelLeftClose className="h-4 w-4" />
            ) : (
              <PanelLeft className="h-4 w-4" />
            )}
          </button>
        </div>

        {/* ── Navigation ───────────────────────────────── */}
        <nav
          className="flex-1 overflow-y-auto px-3 py-4 scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent"
          aria-label="Sidebar navigation"
        >
          <div className="space-y-6">
            {navigation.map((section) => (
              <div key={section.title}>
                {sidebarOpen && (
                  <div className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                    {section.title}
                  </div>
                )}

                {!sidebarOpen && (
                  <div className="mx-auto mb-2 h-px w-6 bg-slate-200" />
                )}

                <div className="space-y-1">
                  {section.items.map((item) =>
                    item.type === "link" ? renderLink(item) : renderGroup(item),
                  )}
                </div>
              </div>
            ))}
          </div>
        </nav>

        {/* ── Footer ───────────────────────────────────── */}
        <div className="shrink-0 border-t border-slate-100 p-3">
          <button
            type="button"
            onClick={logout}
            className={cn(
              "flex w-full items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-[13px] font-medium text-red-600 transition-all duration-150 hover:bg-red-100 hover:shadow-sm",
              !sidebarOpen && "justify-center px-2",
            )}
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
