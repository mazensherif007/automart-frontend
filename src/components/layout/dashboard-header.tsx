"use client";

import { Menu } from "lucide-react";

import { LocaleThemeControls } from "@/components/shared/locale-theme-controls";

import { GlobalSearch } from "@/components/navigation/global-search";
import { NotificationsMenu } from "@/components/navigation/notifications-menu";
import { ProfileMenu } from "@/components/navigation/profile-menu";

type DashboardHeaderProps = {
    onMenuClick?: () => void;
};

export function DashboardHeader({
    onMenuClick,
}: DashboardHeaderProps) {
    return (
        <header className="sticky top-0 z-40 border-b-2 border-foreground bg-background/95 backdrop-blur">
            <div className="flex min-h-20 items-center justify-between gap-4 px-4 lg:px-8">
                {/* Left Side */}
                <div className="flex min-w-0 flex-1 items-center gap-3">
                    <button
                        type="button"
                        onClick={onMenuClick}
                        className="grid size-10 place-items-center rounded-md border-2 border-border bg-card lg:hidden"
                        aria-label="Open menu"
                    >
                        <Menu size={19} />
                    </button>

                    <GlobalSearch />
                </div>

                {/* Right Side */}
                <div className="flex shrink-0 items-center gap-2">
                    <LocaleThemeControls />

                    <NotificationsMenu />

                    <ProfileMenu />
                </div>
            </div>
        </header>
    );
}