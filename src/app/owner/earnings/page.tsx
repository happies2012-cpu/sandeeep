"use client"

import { useSession } from "next-auth/react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { DollarSign, TrendingUp, Download, Calendar } from "lucide-react"
import { StatsCard } from "@/components/dashboard/stats"
import { Button } from "@/components/ui/button"

export default function EarningsPage() {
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
                            <h1 className="text-3xl font-bold">Earnings Dashboard</h1>
                            <p className="text-muted-foreground">Track your revenue and manage payouts.</p>
                        </div>
                        <Button variant="outline">
                            <Download className="mr-2 h-4 w-4" /> Export Report
                        </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <StatsCard
                            title="Total Earnings"
                            value="$12,450.00"
                            icon={DollarSign}
                            trend={{ value: 15, isPositive: true }}
                        />
                        <StatsCard
                            title="Current Balance"
                            value="$1,240.50"
                            icon={TrendingUp}
                            description="Available for payout"
                        />
                        <StatsCard
                            title="Active Bookings"
                            value="4"
                            icon={Calendar}
                        />
                    </div>

                    <div className="rounded-xl border bg-card">
                        <div className="p-6 border-b flex items-center justify-between">
                            <h2 className="text-xl font-semibold">Transaction History</h2>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="text-xs uppercase bg-muted/50 text-muted-foreground">
                                    <tr>
                                        <th className="px-6 py-3">Date</th>
                                        <th className="px-6 py-3">Vehicle</th>
                                        <th className="px-6 py-3">Amount</th>
                                        <th className="px-6 py-3">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y">
                                    {[1, 2, 3, 4, 5].map((i) => (
                                        <tr key={i}>
                                            <td className="px-6 py-4">Mar {15 - i}, 2024</td>
                                            <td className="px-6 py-4 font-medium">Tesla Model S</td>
                                            <td className="px-6 py-4 text-green-600 font-bold">+$340.00</td>
                                            <td className="px-6 py-4">
                                                <span className="px-2 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-medium">Paid</span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </main>
            </div>
            <Footer />
        </div>
    )
}
