import { LucideIcon } from "lucide-react";

export type SidebarItem = {
    label: string;
    href: string;
    icon: LucideIcon;
    badge?: string | number;
};

export type SidebarGroup = {
    title: string;
    items: SidebarItem[];
};