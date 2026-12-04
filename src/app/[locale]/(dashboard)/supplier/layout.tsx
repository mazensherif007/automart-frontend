import { AppShell } from "@/components/layout/app-shell";

export default function SupplierLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <AppShell role="supplier">
            {children}
        </AppShell>
    );
}