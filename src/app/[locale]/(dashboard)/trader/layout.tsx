import { AppShell } from "@/components/layout/app-shell";

export default function TraderLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <AppShell role="trader">
            {children}
        </AppShell>
    );
}