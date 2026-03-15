"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
    LayoutDashboard,
    Car,
    Calendar,
    Settings,
    User,
    LogOut,
    BarChart3,
    ShieldCheck,
    MessageSquare
} from "lucide-react"

interface SidebarProps {
    role: 'CUSTOMER' | 'OWNER' | 'ADMIN'
}

export function DashboardSidebar({ role }: SidebarProps) {
    const pathname = usePathname()

    const routes = [
        {
            label: "Overview",
            icon: LayoutDashboard,
            href: "/dashboard",
            active: pathname === "/dashboard",
            roles: ['CUSTOMER', 'OWNER', 'ADMIN']
        },
        {
            label: "My Bookings",
            icon: Calendar,
            href: "/dashboard/bookings",
            active: pathname === "/dashboard/bookings",
            roles: ['CUSTOMER']
        },
        {
            label: "My Vehicles",
            icon: Car,
            href: "/owner/vehicles",
            active: pathname === "/owner/vehicles",
            roles: ['OWNER']
        },
        {
            label: "Earnings",
            icon: BarChart3,
            href: "/owner/earnings",
            active: pathname === "/owner/earnings",
            roles: ['OWNER']
        },
        {
            label: "Fleet Management",
            icon: Car,
            href: "/admin/fleet",
            active: pathname === "/admin/fleet",
            roles: ['ADMIN']
        },
        {
            label: "User Verification",
            icon: ShieldCheck,
            href: "/admin/users",
            active: pathname === "/admin/users",
            roles: ['ADMIN']
        },
        {
            label: "Messages",
            icon: MessageSquare,
            href: "/dashboard/messages",
            active: pathname === "/dashboard/messages",
            roles: ['CUSTOMER', 'OWNER', 'ADMIN']
        },
        {
            label: "Profile",
            icon: User,
            href: "/dashboard/profile",
            active: pathname === "/dashboard/profile",
            roles: ['CUSTOMER', 'OWNER', 'ADMIN']
        },
        {
            label: "Settings",
            icon: Settings,
            href: "/dashboard/settings",
            active: pathname === "/dashboard/settings",
            roles: ['CUSTOMER', 'OWNER', 'ADMIN']
        }
    ]

    const filteredRoutes = routes.filter(route => route.roles.includes(role))

    return (
        <div className="flex h-full flex-col overflow-y-auto border-r bg-card px-3 py-4">
            <div className="space-y-1">
                {filteredRoutes.map((route) => (
                    <Link
                        key={route.href}
                        href={route.href}
                        className={cn(
                            "group flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                            route.active ? "bg-accent text-accent-foreground" : "text-muted-foreground"
                        )}
                    >
                        <route.icon className={cn("mr-3 h-5 w-5", route.active ? "text-primary" : "text-muted-foreground")} />
                        {route.label}
                    </Link>
                ))}
            </div>
            <div className="mt-auto pt-4 border-t">
                <button className="flex w-full items-center rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive">
                    <LogOut className="mr-3 h-5 w-5" />
                    Logout
                </button>
            </div>
        </div>
    )
}
