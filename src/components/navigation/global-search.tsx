"use client";

import { Search } from "lucide-react";

export function GlobalSearch() {
    return (
        <div className="relative hidden w-full max-w-lg md:block">
            <Search
                size={18}
                className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-foreground/40"
            />

            <input
                type="text"
                placeholder="Search..."
                className="h-11 w-full rounded-lg border-2 border-border bg-card ps-10 pe-4 text-sm font-medium outline-none transition focus:border-foreground"
            />
        </div>
    );
}