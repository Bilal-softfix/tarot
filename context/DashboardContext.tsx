"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { tokenService } from "@/components/login/services/token.service";

interface DashboardContextType {
  activeSection: string;
  sidebarOpen: boolean;
  searchQuery: string;
  navigate: (section: string) => void;
  toggleSidebar: () => void;
  setSearchQuery: (query: string) => void;
  logout: () => void;
}

const DashboardContext = createContext<DashboardContextType | null>(null);

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error("useDashboard must be used within DashboardProvider");
  }
  return context;
};

export const DashboardProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const router = useRouter();
  const [activeSection, setActiveSection] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const navigate = useCallback((section: string) => {
    setActiveSection(section);
  }, []);

  const toggleSidebar = useCallback(() => {
    setSidebarOpen((prev) => !prev);
  }, []);

  const logout = useCallback(() => {
    tokenService.removeAccessToken();
    router.push("/auth/login");
  }, [router]);

  return (
    <DashboardContext.Provider
      value={{
        activeSection,
        sidebarOpen,
        searchQuery,
        navigate,
        toggleSidebar,
        setSearchQuery,
        logout,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};
