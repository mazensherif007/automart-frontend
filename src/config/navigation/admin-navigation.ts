import {
    BarChart3,
    LayoutDashboard,
    ShieldCheck,
    ShieldAlert,
    Database,
    Users,
    Settings,
} from "lucide-react";

import { SidebarGroup } from "@/types/navigation/sidebar-item";

export const adminNavigation: SidebarGroup[] = [
    {
        title: "review",
        items: [
            {
                label: "dashboard",
                href: "/admin/dashboard",
                icon: LayoutDashboard,
            },
            {
                label: "verification",
                href: "/admin/verification",
                icon: ShieldCheck,
            },
        ],
    },

    {
        title: "trust",
        items: [
            {
                label: "sellerRisk",
                href: "/admin/seller-risk",
                icon: ShieldAlert,
            },
        ],
    },

    {
        title: "platform",
        items: [
            {
                label: "referenceData",
                href: "/admin/reference-data",
                icon: Database,
            },
            {
                label: "staff",
                href: "/admin/staff",
                icon: Users,
            },
            {
                label: "reports",
                href: "/admin/reports",
                icon: BarChart3,
            },
            {
                label: "settings",
                href: "/admin/settings",
                icon: Settings,
            },
        ],
    },
];