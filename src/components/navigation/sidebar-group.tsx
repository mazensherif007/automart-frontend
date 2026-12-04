import { NavItem } from "./nav-item";
import { LucideIcon } from "lucide-react";


type SidebarGroupItem = {
    label: string;
    href: string;
    icon: LucideIcon;
    badge?: string | number;
};

type SidebarGroupProps = {
    title: string;
    items: SidebarGroupItem[];
};

export function SidebarGroup({
    title,
    items,
}: SidebarGroupProps) {
    return (
        <div>
            <p className="mb-3 px-2 text-[10px] font-black uppercase tracking-[0.14em] text-foreground/45">
                {title}
            </p>

            <div className="space-y-1">
                {items.map((item) => (
                    <NavItem
                        key={item.href}
                        label={item.label}
                        href={item.href}
                        icon={item.icon}
                        badge={item.badge}
                    />
                ))}
            </div>
        </div>
    );
}