import {
    BarChart3,
    Boxes,
    ClipboardList,
    LayoutDashboard,
    Package,
    Settings,
    Store,
    Truck,
} from "lucide-react";

import { SidebarGroup } from "@/types/navigation/sidebar-item";

export const traderNavigation: SidebarGroup[] = [
    {
        title: "today",
        items: [
            {
                label: "dashboard",
                href: "/trader/dashboard",
                icon: LayoutDashboard,
            },
        ],
    },

    {
        title: "sell",
        items: [
            {
                label: "products",
                href: "/trader/products",
                icon: Package,
            },
            {
                label: "orders",
                href: "/trader/orders",
                icon: ClipboardList,
            },
        ],
    },

    {
        title: "stock",
        items: [
            {
                label: "inventory",
                href: "/trader/inventory",
                icon: Boxes,
            },
            {
                label: "rfqs",
                href: "/trader/rfqs",
                icon: Truck,
            },
        ],
    },

    {
        title: "shop",
        items: [
            {
                label: "suppliers",
                href: "/trader/suppliers",
                icon: Store,
            },
            {
                label: "reports",
                href: "/trader/reports",
                icon: BarChart3,
            },
            {
                label: "settings",
                href: "/trader/settings",
                icon: Settings,
            },
        ],
    },
];