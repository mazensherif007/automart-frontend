"use client";

import { Bell } from "lucide-react";

export function NotificationsMenu() {
    return (
        <button
            type="button"
            className="relative grid size-10 place-items-center rounded-md border-2 border-border bg-card"
        >
            <Bell size={18} />

            <span className="absolute -end-1 -top-1 grid size-5 place-items-center rounded-full border border-black bg-primary text-[10px] font-black text-black">
                3
            </span>
        </button>
    );
}
