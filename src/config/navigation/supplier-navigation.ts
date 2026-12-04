import {
    BarChart3,
    Boxes,
    ClipboardList,
    LayoutDashboard,
    Percent,
    Settings,
    Upload,
} from "lucide-react";

import { SidebarGroup } from "@/types/navigation/sidebar-item";

export const supplierNavigation: SidebarGroup[] = [
    {
        title: "workspace",
        items: [
            {
                label: "dashboard",
                href: "/supplier/dashboard",
                icon: LayoutDashboard,
            },
        ],
    },

    {
        title: "catalog",
        items: [
            {
                label: "products",
                href: "/supplier/products",
                icon: Boxes,
            },
            {
                label: "imports",
                href: "/supplier/imports",
                icon: Upload,
            },
        ],
    },

    {
        title: "sales",
        items: [
            {
                label: "orders",
                href: "/supplier/orders",
                icon: ClipboardList,
            },
            {
                label: "promotions",
                href: "/supplier/promotions",
                icon: Percent,
            },
        ],
    },

    {
        title: "business",
        items: [
            {
                label: "reports",
                href: "/supplier/reports",
                icon: BarChart3,
            },
            {
                label: "settings",
                href: "/supplier/settings",
                icon: Settings,
            },
        ],
    },
];