"use client";

import { useState } from "react";

import { traderNavigation } from "@/config/navigation/trader-navigation";
import { supplierNavigation } from "@/config/navigation/supplier-navigation";
import { adminNavigation } from "@/config/navigation/admin-navigation";

import { DashboardHeader } from "./dashboard-header";
import { DashboardSidebar } from "./dashboard-sidebar";
import { MobileSidebar } from "./mobile-sidebar";

type AppShellProps = {
  role: "trader" | "supplier" | "admin";
  children: React.ReactNode;
};

export function AppShell({
  role,
  children,
}: AppShellProps) {
  const [mobileOpen, setMobileOpen] =
    useState(false);

  const groups =
    role === "admin"
      ? adminNavigation
      : role === "supplier"
        ? supplierNavigation
        : traderNavigation;

  return (
    <div className="relative flex min-h-screen overflow-hidden bg-background">
      {/* Dashboard Grid Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Lime Glow Top Right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-56 -top-56 size-[700px] rounded-full bg-primary/10 blur-3xl"
      />

      {/* Lime Glow Bottom Left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-72 -start-72 size-[800px] rounded-full bg-primary/5 blur-3xl"
      />

      {/* Desktop Sidebar */}
      <div className="relative z-20">
        <DashboardSidebar role={role} />
      </div>

      {/* Mobile Sidebar */}
      <MobileSidebar
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        groups={groups}
      />

      {/* Main Area */}
      <div className="relative z-10 flex min-h-screen flex-1 flex-col">
        <DashboardHeader
          onMenuClick={() =>
            setMobileOpen(true)
          }
        />

        <main className="flex-1 p-4 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}