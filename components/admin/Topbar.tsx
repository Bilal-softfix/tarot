// src/components/dashboard/Topbar.tsx
"use client";

import React, { useState, useRef, useEffect } from "react";
import { useDashboard } from "@/context/DashboardContext";
import {
  Bell,
  ChevronDown,
  LogOut,
  Mail,
  Menu,
  Moon,
  Search,
  Settings,
  User,
  X,
} from "lucide-react";

const cn = (...classes: Array<string | false | undefined | null>) =>
  classes.filter(Boolean).join(" ");

const Topbar: React.FC = () => {
  const { activeSection, logout, toggleSidebar, searchQuery, setSearchQuery } =
    useDashboard();
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(e.target as Node)
      ) {
        setProfileOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ⌘K keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        searchRef.current?.focus();
      }
      if (e.key === "Escape") {
        searchRef.current?.blur();
        setSearchFocused(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Section title mapping
  const sectionTitles: Record<string, string> = {
    dashboard: "Dashboard",
    customers: "All Customers",
    readers: "All Readers",
    pending: "Pending Approval",
    suspended: "Suspended Users",
    livecalls: "Live Calls",
    callhistory: "Call History",
    flaggedcalls: "Flagged Calls",
    revenue: "Revenue Overview",
    transactions: "Transactions",
    payouts: "Payout Requests",
    refunds: "Refunds",
    questions: "All Questions",
    analytics: "Analytics Overview",
    audit: "Audit Logs",
  };

  const notifications = [
    {
      id: 1,
      title: "New reader application",
      desc: "Maya Johnson submitted a profile",
      time: "2m ago",
      unread: true,
    },
    {
      id: 2,
      title: "Payout request",
      desc: "$450 payout pending approval",
      time: "15m ago",
      unread: true,
    },
    {
      id: 3,
      title: "Call flagged",
      desc: "Call #8842 flagged for review",
      time: "1h ago",
      unread: false,
    },
  ];

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center border-b border-slate-200 bg-white/80 px-4 backdrop-blur-xl lg:px-6">
      {/* ── Left: Menu + Breadcrumb ─────────────────── */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={toggleSidebar}
          className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="hidden items-center gap-1.5 text-sm lg:flex">
          <span className="text-slate-400">Admin</span>
          <span className="text-slate-300">/</span>
          <span className="font-medium text-slate-700">
            {sectionTitles[activeSection] || activeSection}
          </span>
        </div>
      </div>

      {/* ── Center: Search ──────────────────────────── */}
      <div className="mx-4 flex flex-1 justify-center">
        <div
          className={cn(
            "relative w-full max-w-md transition-all duration-200",
            searchFocused && "max-w-lg",
          )}
        >
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            ref={searchRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            placeholder="Search users, readers, transactions…"
            className={cn(
              "h-10 w-full rounded-xl border bg-slate-50 pl-10 pr-16 text-sm text-slate-700 placeholder:text-slate-400 transition-all duration-200",
              "focus:border-violet-300 focus:bg-white focus:shadow-sm focus:shadow-violet-100 focus:outline-none focus:ring-2 focus:ring-violet-100",
              searchFocused ? "border-violet-300" : "border-slate-200",
            )}
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-600"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : (
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              <kbd className="hidden rounded-md border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-slate-400 shadow-sm sm:inline-block">
                ⌘K
              </kbd>
            </div>
          )}
        </div>
      </div>

      {/* ── Right: Actions ──────────────────────────── */}
      <div className="flex items-center gap-1">
        {/* Theme toggle placeholder */}
        <button
          type="button"
          className="rounded-lg p-2.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
          title="Toggle theme"
        >
          <Moon className="h-[18px] w-[18px]" />
        </button>

        {/* Messages */}
        <button
          type="button"
          className="relative rounded-lg p-2.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
          title="Messages"
        >
          <Mail className="h-[18px] w-[18px]" />
        </button>

        {/* Notifications */}
        <div ref={notifRef} className="relative">
          <button
            type="button"
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative rounded-lg p-2.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
            title="Notifications"
          >
            <Bell className="h-[18px] w-[18px]" />
            {unreadCount > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white ring-2 ring-white">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notification dropdown */}
          {notifOpen && (
            <div className="absolute right-0 top-full mt-2 w-80 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg shadow-slate-200/50">
              <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                <span className="text-sm font-semibold text-slate-900">
                  Notifications
                </span>
                <button
                  type="button"
                  className="text-xs font-medium text-violet-600 hover:text-violet-700"
                >
                  Mark all read
                </button>
              </div>

              <div className="max-h-72 overflow-y-auto">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className={cn(
                      "flex cursor-pointer gap-3 border-b border-slate-50 px-4 py-3 transition-colors hover:bg-slate-50",
                      n.unread && "bg-violet-50/30",
                    )}
                  >
                    <div
                      className={cn(
                        "mt-0.5 h-2 w-2 shrink-0 rounded-full",
                        n.unread ? "bg-violet-500" : "bg-transparent",
                      )}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium text-slate-900">
                        {n.title}
                      </div>
                      <div className="text-xs text-slate-500">{n.desc}</div>
                      <div className="mt-1 text-[11px] text-slate-400">
                        {n.time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-slate-100 p-2">
                <button
                  type="button"
                  className="w-full rounded-lg py-2 text-center text-xs font-medium text-violet-600 transition-colors hover:bg-violet-50"
                >
                  View all notifications
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="mx-2 h-6 w-px bg-slate-200" />

        {/* Profile */}
        <div ref={profileRef} className="relative">
          <button
            type="button"
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2.5 rounded-xl px-2 py-1.5 transition-colors hover:bg-slate-50"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-xs font-bold text-white shadow-sm shadow-violet-200">
              SA
            </div>
            <div className="hidden text-left lg:block">
              <div className="text-sm font-semibold leading-tight text-slate-800">
                Super Admin
              </div>
              <div className="text-[11px] text-slate-400">
                admin@psychify.com
              </div>
            </div>
            <ChevronDown
              className={cn(
                "hidden h-4 w-4 text-slate-400 transition-transform lg:block",
                profileOpen && "rotate-180",
              )}
            />
          </button>

          {/* Profile dropdown */}
          {profileOpen && (
            <div className="absolute right-0 top-full mt-2 w-56 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg shadow-slate-200/50">
              <div className="border-b border-slate-100 px-4 py-3">
                <div className="text-sm font-semibold text-slate-900">
                  Super Admin
                </div>
                <div className="text-xs text-slate-500">admin@psychify.com</div>
              </div>

              <div className="p-1.5">
                <button
                  type="button"
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
                >
                  <User className="h-4 w-4" />
                  My Profile
                </button>
                <button
                  type="button"
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
                >
                  <Settings className="h-4 w-4" />
                  Settings
                </button>
              </div>

              <div className="border-t border-slate-100 p-1.5">
                <button
                  type="button"
                  onClick={logout}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-red-600 transition-colors hover:bg-red-50"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Topbar;
