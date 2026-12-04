"use client";

import {
  useLocale,
  useTranslations,
} from "next-intl";

import { traderNavigation } from "@/config/navigation/trader-navigation";
import { supplierNavigation } from "@/config/navigation/supplier-navigation";
import { adminNavigation } from "@/config/navigation/admin-navigation";

import { SidebarGroup } from "@/components/navigation/sidebar-group";

type DashboardSidebarProps = {
  role: "trader" | "supplier" | "admin";
};

export function DashboardSidebar({
  role,
}: DashboardSidebarProps) {
  const locale = useLocale();

  const t = useTranslations("DashboardShell");

  const navigation =
    role === "admin"
      ? adminNavigation
      : role === "supplier"
        ? supplierNavigation
        : traderNavigation;

  return (
    <aside className="hidden h-screen w-[280px] shrink-0 border-e-2 border-foreground bg-card lg:flex lg:flex-col">
      {/* Brand */}
      <div className="border-b-2 border-foreground p-5">
        <div className="flex items-center gap-3">
          <span className="grid size-12 place-items-center rounded-md border-2 border-foreground bg-primary font-black text-black automart-shadow-sm">
            A
          </span>

          <div>
            <h2 className="text-xl font-black tracking-[-0.04em]">
              automart
            </h2>

            <p className="mt-1 text-[9px] font-black uppercase tracking-[0.16em] text-foreground/55">
              RIGHT PART. FIRST TIME.
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-lg border-2 border-border bg-card px-3 py-2">
          <p className="text-[10px] font-black uppercase tracking-[0.14em] text-foreground/50">
            {t("workspace")}
          </p>

          <p className="mt-1 text-sm font-black capitalize">
            {role}
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-8">
          {navigation.map((group) => (
            <SidebarGroup
              key={group.title}
              title={t(group.title)}
              items={group.items.map((item) => ({
                ...item,
                label: t(item.label),
              }))}
            />
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="border-t-2 border-foreground p-4">
        <div className="rounded-lg border-2 border-border bg-card p-3">
          <p className="text-[10px] font-black uppercase tracking-[0.14em] text-foreground/50">
            {t("locale")}
          </p>

          <p className="mt-1 text-sm font-black uppercase">
            {locale}
          </p>
        </div>
      </div>
    </aside>
  );
}