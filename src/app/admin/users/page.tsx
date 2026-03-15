"use client"

import { useSession } from "next-auth/react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { Users, Search, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function AdminUsersPage() {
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
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold">User Verification</h1>
                            <p className="text-muted-foreground">Manage user identities and verification status.</p>
                        </div>
                    </div>

                    <div className="rounded-xl border bg-card">
                        <div className="p-6 border-b flex items-center justify-between">
                            <h2 className="text-xl font-semibold">User Directory</h2>
                            <div className="relative w-64">
                                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                <input
                                    type="text"
                                    placeholder="Search users..."
                                    className="w-full pl-9 pr-4 py-1.5 text-sm border rounded-md focus:outline-none focus:ring-1 focus:ring-primary"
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
                                        <th className="px-6 py-3">Documents</th>
                                        <th className="px-6 py-3">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y">
                                    {[1, 2, 3].map((i) => (
                                        <tr key={i}>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="h-8 w-8 rounded-full bg-muted"></div>
                                                    <span>User Name {i}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-muted-foreground">Customer</td>
                                            <td className="px-6 py-4">
                                                <span className="px-2 py-1 rounded-full bg-yellow-100 text-yellow-700 text-xs font-medium">Pending</span>
                                            </td>
                                            <td className="px-6 py-4">2 Uploaded</td>
                                            <td className="px-6 py-4">
                                                <Button variant="outline" size="sm">Verify</Button>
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
