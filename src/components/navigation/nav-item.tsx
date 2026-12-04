"use client";

import { LucideIcon } from "lucide-react";
import { usePathname } from "next/navigation";

import { Link } from "@/i18n/navigation";

type NavItemProps = {
    label: string;
    href: string;
    icon: LucideIcon;
    badge?: string | number;
};

export function NavItem({
    label,
    href,
    icon: Icon,
    badge,
}: NavItemProps) {
    const pathname = usePathname();

    const isActive =
        pathname === href ||
        pathname.startsWith(`${href}/`);

    return (
        <Link
            href={href}
            className={[
                "group flex min-h-11 items-center gap-3 rounded-lg border-2 px-3 py-2 text-sm font-bold transition-all",
                isActive
                    ? "border-foreground bg-primary text-black automart-shadow-sm"
                    : "border-transparent hover:border-border hover:bg-card",
            ].join(" ")}
        >
            <Icon
                size={18}
                className="shrink-0"
                aria-hidden="true"
            />

            <span className="flex-1 truncate">
                {label}
            </span>

            {badge && (
                <span className="rounded-full border border-foreground/20 bg-background px-2 py-0.5 text-[10px] font-black">
                    {badge}
                </span>
            )}
        </Link>
    );
}