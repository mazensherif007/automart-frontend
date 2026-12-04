"use client";

import { X } from "lucide-react";

import { SidebarGroup } from "@/components/navigation/sidebar-group";
import { LocaleThemeControls } from "@/components/shared/locale-theme-controls";

import { SidebarGroup as SidebarGroupType } from "@/types/navigation/sidebar-item";

type MobileSidebarProps = {
    open: boolean;
    onClose: () => void;
    groups: SidebarGroupType[];
};

export function MobileSidebar({
    open,
    onClose,
    groups,
}: MobileSidebarProps) {
    if (!open) return null;

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 z-50 bg-black/50 lg:hidden"
                onClick={onClose}
            />

            {/* Sidebar */}
            <aside className="fixed inset-y-0 start-0 z-[60] flex w-[300px] max-w-[85vw] flex-col border-e-2 border-foreground bg-background lg:hidden">
                {/* Header */}
                <div className="flex items-center justify-between border-b-2 border-foreground p-4">
                    <div>
                        <h2 className="text-xl font-black">
                            automart
                        </h2>

                        <p className="text-[9px] font-black uppercase tracking-[0.16em] text-foreground/55">
                            RIGHT PART. FIRST TIME.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="grid size-10 place-items-center rounded-md border-2 border-border bg-card"
                        aria-label="Close menu"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Controls */}
                <div className="border-b-2 border-foreground p-4">
                    <LocaleThemeControls />
                </div>

                {/* Navigation */}
                <div className="flex-1 overflow-y-auto p-4">
                    <div className="space-y-8">
                        {groups.map((group) => (
                            <SidebarGroup
                                key={group.title}
                                title={group.title}
                                items={group.items}
                            />
                        ))}
                    </div>
                </div>
            </aside>
        </>
    );
}