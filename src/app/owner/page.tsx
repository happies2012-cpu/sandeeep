"use client"

import { useSession } from "next-auth/react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { StatsCard } from "@/components/dashboard/stats"
import { Car, DollarSign, CalendarCheck, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function OwnerDashboard() {
    const { data: session } = useSession()
    const role = (session?.user as any)?.role || 'OWNER'

    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <div className="flex flex-1 container mx-auto px-4 py-8 gap-8">
                <aside className="hidden lg:block w-64 shrink-0">
                    <DashboardSidebar role={role} />
                </aside>

                <main className="flex-1 space-y-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold">Owner Dashboard</h1>
                            <p className="text-muted-foreground">Manage your fleet and track earnings.</p>
                        </div>
                        <Button asChild>
                            <Link href="/owner/vehicles/new">Add New Vehicle</Link>
                        </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <StatsCard
                            title="Total Revenue"
                            value="$4,250"
                            icon={DollarSign}
                            trend={{ value: 24, isPositive: true }}
                        />
                        <StatsCard
                            title="Active Listings"
                            value="5"
                            icon={Car}
                        />
                        <StatsCard
                            title="Pending Requests"
                            value="3"
                            icon={CalendarCheck}
                            description="Needs approval"
                        />
                        <StatsCard
                            title="New Messages"
                            value="8"
                            icon={MessageSquare}
                        />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="rounded-xl border bg-card">
                            <div className="p-6 border-b">
                                <h2 className="text-xl font-semibold">Vehicle Performance</h2>
                            </div>
                            <div className="p-6 h-64 flex items-center justify-center text-muted-foreground">
                                Performance charts will appear here
                            </div>
                        </div>

                        <div className="rounded-xl border bg-card">
                            <div className="p-6 border-b flex items-center justify-between">
                                <h2 className="text-xl font-semibold">Booking Requests</h2>
                                <Link href="/owner/bookings" className="text-sm text-primary hover:underline">View all</Link>
                            </div>
                            <div className="p-6">
                                <div className="space-y-4">
                                    {[1, 2, 3].map((i) => (
                                        <div key={i} className="flex items-center justify-between p-4 border rounded-lg">
                                            <div className="flex items-center gap-4">
                                                <div className="h-12 w-12 rounded bg-muted"></div>
                                                <div>
                                                    <p className="font-medium">Tesla Model S</p>
                                                    <p className="text-xs text-muted-foreground">Mar 20 - Mar 25</p>
                                                </div>
                                            </div>
                                            <div className="flex gap-2">
                                                <Button size="sm" variant="outline">Decline</Button>
                                                <Button size="sm">Approve</Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
            <Footer />
        </div>
    )
}
