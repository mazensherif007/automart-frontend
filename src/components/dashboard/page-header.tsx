type PageHeaderProps = {
    eyebrow?: string;
    title: string;
    description?: string;
    actions?: React.ReactNode;
};

export function PageHeader({
    eyebrow,
    title,
    description,
    actions,
}: PageHeaderProps) {
    return (
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
                {eyebrow && (
                    <p className="text-xs font-black uppercase tracking-[0.16em] text-foreground/50">
                        {eyebrow}
                    </p>
                )}

                <h1 className="mt-2 text-4xl font-black tracking-[-0.04em]">
                    {title}
                </h1>

                {description && (
                    <p className="mt-3 max-w-3xl text-sm leading-7 text-foreground/65">
                        {description}
                    </p>
                )}
            </div>

            {actions && (
                <div className="flex flex-wrap gap-3">
                    {actions}
                </div>
            )}
        </div>
    );
}