"use client"

import { useSession } from "next-auth/react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { StatsCard } from "@/components/dashboard/stats"
import { Calendar, Car, CreditCard, Star } from "lucide-react"

export default function CustomerDashboard() {
    const { data: session } = useSession()
    const role = (session?.user as any)?.role || 'CUSTOMER'

    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <div className="flex flex-1 container mx-auto px-4 py-8 gap-8">
                <aside className="hidden lg:block w-64 shrink-0">
                    <DashboardSidebar role={role} />
                </aside>

                <main className="flex-1 space-y-8">
                    <div>
                        <h1 className="text-3xl font-bold">Welcome back, {session?.user?.name || 'User'}!</h1>
                        <p className="text-muted-foreground">Here's what's happening with your rentals.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <StatsCard
                            title="Active Bookings"
                            value="2"
                            icon={Calendar}
                            description="Upcoming this week"
                        />
                        <StatsCard
                            title="Total Spent"
                            value="$1,240"
                            icon={CreditCard}
                            trend={{ value: 12, isPositive: true }}
                        />
                        <StatsCard
                            title="Cars Rented"
                            value="15"
                            icon={Car}
                        />
                        <StatsCard
                            title="Average Rating"
                            value="4.9"
                            icon={Star}
                        />
                    </div>

                    <div className="rounded-xl border bg-card">
                        <div className="p-6 border-b">
                            <h2 className="text-xl font-semibold">Recent Bookings</h2>
                        </div>
                        <div className="p-6">
                            <div className="flex flex-col items-center justify-center py-12 text-center border-2 border-dashed rounded-lg">
                                <Calendar className="h-12 w-12 text-muted-foreground mb-4" />
                                <h3 className="text-lg font-medium">No recent bookings</h3>
                                <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                                    You haven't made any bookings yet. Start exploring available cars now!
                                </p>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
            <Footer />
        </div>
    )
}
