import { LucideIcon } from "lucide-react";

type StatCardProps = {
    title: string;
    value: string;
    trend?: string;
    icon?: LucideIcon;
};

export function StatCard({
    title,
    value,
    trend,
    icon: Icon,
}: StatCardProps) {
    return (
        <article className="rounded-xl border-2 border-foreground bg-card p-5 automart-shadow-sm">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <p className="text-xs font-black uppercase tracking-[0.14em] text-foreground/50">
                        {title}
                    </p>

                    <h2 className="mt-3 text-3xl font-black">
                        {value}
                    </h2>

                    {trend && (
                        <p className="mt-3 text-sm font-bold text-green-700">
                            {trend}
                        </p>
                    )}
                </div>

                {Icon && (
                    <div className="grid size-11 place-items-center rounded-lg border-2 border-foreground bg-primary text-black">
                        <Icon size={20} />
                    </div>
                )}
            </div>
        </article>
    );
}