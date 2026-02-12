import {
    LayoutDashboard,
    Box,
    Users,
    FileCheck,
    CreditCard,
    Coins,
    ShieldAlert,
    Settings,
} from "lucide-react";

export type NavItem = {
    title: string;
    href: string;
    icon: any;
    role?: string[]; // Allowed roles
};

export const navItems: NavItem[] = [
    {
        title: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        title: "Stock Intake",
        href: "/stock-intake",
        icon: Box,
        role: ["ADMIN_INTAKE", "SUPER_ADMIN"],
    },
    {
        title: "Allotments",
        href: "/allotments",
        icon: FileCheck,
        role: ["ADMIN_ALLOTMENT", "SUPER_ADMIN"],
    },
    {
        title: "Billing",
        href: "/billing",
        icon: CreditCard,
        role: ["ADMIN_BILLING", "SUPER_ADMIN"],
    },
    {
        title: "Gold Collection",
        href: "/gold-collection",
        icon: Coins,
        role: ["ADMIN_COLLECTION", "SUPER_ADMIN"],
    },
    {
        title: "Customers",
        href: "/customers",
        icon: Users,
        role: ["SUPER_ADMIN", "ADMIN_ALLOTMENT"],
    },
    {
        title: "Audit Logs",
        href: "/audit-logs",
        icon: ShieldAlert,
        role: ["SUPER_ADMIN"],
    },
    {
        title: "Settings",
        href: "/settings",
        icon: Settings,
        role: ["SUPER_ADMIN"],
    },
];
