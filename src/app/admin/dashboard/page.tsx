"use client"

import { useSession } from "next-auth/react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { StatsCard } from "@/components/dashboard/stats"
import { Users, Car, ShieldAlert, BarChart3 } from "lucide-react"

export default function AdminDashboard() {
    const { data: session } = useSession()
    const role = (session?.user as any)?.role || 'ADMIN'

    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <div className="flex flex-1 container mx-auto px-4 py-8 gap-8">
                <aside className="hidden lg:block w-64 shrink-0">
                    <DashboardSidebar role={role} />
                </aside>

                <main className="flex-1 space-y-8">
                    <div>
                        <h1 className="text-3xl font-bold">Platform Oversight</h1>
                        <p className="text-muted-foreground">Comprehensive analytics and management.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <StatsCard
                            title="Total Users"
                            value="1,240"
                            icon={Users}
                            trend={{ value: 8, isPositive: true }}
                        />
                        <StatsCard
                            title="Platform Fleet"
                            value="450"
                            icon={Car}
                        />
                        <StatsCard
                            title="Pending Verifications"
                            value="12"
                            icon={ShieldAlert}
                            description="High priority"
                        />
                        <StatsCard
                            title="Monthly Revenue"
                            value="$45,200"
                            icon={BarChart3}
                            trend={{ value: 15, isPositive: true }}
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-8">
                        <div className="rounded-xl border bg-card">
                            <div className="p-6 border-b flex items-center justify-between">
                                <h2 className="text-xl font-semibold">User Management</h2>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        placeholder="Search users..."
                                        className="px-3 py-1 text-sm border rounded-md"
                                    />
                                </div>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm text-left">
                                    <thead className="text-xs uppercase bg-muted/50 text-muted-foreground">
                                        <tr>
                                            <th className="px-6 py-3">User</th>
                                            <th className="px-6 py-3">Role</th>
                                            <th className="px-6 py-3">Status</th>
                                            <th className="px-6 py-3">Joined</th>
                                            <th className="px-6 py-3">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y">
                                        {[1, 2, 3, 4, 5].map((i) => (
                                            <tr key={i}>
                                                <td className="px-6 py-4 flex items-center gap-3">
                                                    <div className="h-8 w-8 rounded-full bg-muted"></div>
                                                    <span>User Name {i}</span>
                                                </td>
                                                <td className="px-6 py-4 text-muted-foreground">Owner</td>
                                                <td className="px-6 py-4">
                                                    <span className="px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium">Verified</span>
                                                </td>
                                                <td className="px-6 py-4 text-muted-foreground">Mar 10, 2024</td>
                                                <td className="px-6 py-4">
                                                    <button className="text-primary hover:underline">Edit</button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
            <Footer />
        </div>
    )
}
