export default function TraderDashboardPage() {
    return (
        <div className="space-y-8">
            <section>
                <p className="text-xs font-black uppercase tracking-[0.16em] text-foreground/50">
                    Trader Workspace
                </p>

                <h1 className="mt-2 text-4xl font-black tracking-[-0.04em]">
                    Dashboard
                </h1>

                <p className="mt-3 max-w-2xl text-sm leading-7 text-foreground/65">
                    Dashboard Shell Test Page
                </p>
            </section>

            <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-xl border-2 border-foreground bg-card p-5">
                    <h2 className="text-xs font-black uppercase text-foreground/50">
                        Products
                    </h2>

                    <p className="mt-3 text-3xl font-black">
                        1,248
                    </p>
                </div>

                <div className="rounded-xl border-2 border-foreground bg-card p-5">
                    <h2 className="text-xs font-black uppercase text-foreground/50">
                        Orders
                    </h2>

                    <p className="mt-3 text-3xl font-black">
                        286
                    </p>
                </div>

                <div className="rounded-xl border-2 border-foreground bg-card p-5">
                    <h2 className="text-xs font-black uppercase text-foreground/50">
                        Suppliers
                    </h2>

                    <p className="mt-3 text-3xl font-black">
                        38
                    </p>
                </div>

                <div className="rounded-xl border-2 border-foreground bg-card p-5">
                    <h2 className="text-xs font-black uppercase text-foreground/50">
                        Revenue
                    </h2>

                    <p className="mt-3 text-3xl font-black">
                        EGP 124K
                    </p>
                </div>
            </section>
        </div>
    );
}