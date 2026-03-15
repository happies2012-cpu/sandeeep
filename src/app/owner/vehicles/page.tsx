"use client"

import { useSession } from "next-auth/react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { Car, Plus, Settings, Trash2 } from "lucide-react"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export default function OwnerVehiclesPage() {
    const { data: session } = useSession()
    const [vehicles, setVehicles] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchVehicles = async () => {
            try {
                const res = await fetch("/api/owner/vehicles")
                const data = await res.json()
                setVehicles(data)
            } catch (error) {
                console.error("Error:", error)
            } finally {
                setLoading(false)
            }
        }
        fetchVehicles()
    }, [])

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
                            <h1 className="text-3xl font-bold">My Vehicles</h1>
                            <p className="text-muted-foreground">Manage and track your vehicle listings.</p>
                        </div>
                        <Button asChild>
                            <Link href="/owner/vehicles/new">
                                <Plus className="mr-2 h-4 w-4" /> Add Vehicle
                            </Link>
                        </Button>
                    </div>

                    {loading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="h-64 animate-pulse rounded-xl border bg-muted" />
                            ))}
                        </div>
                    ) : vehicles.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {vehicles.map((vehicle: any) => (
                                <div key={vehicle.id} className="group overflow-hidden rounded-xl border bg-card shadow-sm hover:shadow-md transition-all">
                                    <div className="relative h-40 w-full bg-muted">
                                        {vehicle.images?.[0] && (
                                            <Image
                                                src={vehicle.images[0]}
                                                alt={vehicle.model}
                                                fill
                                                className="object-cover"
                                            />
                                        )}
                                    </div>
                                    <div className="p-4">
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h3 className="font-bold">{vehicle.make} {vehicle.model}</h3>
                                                <p className="text-sm text-muted-foreground">{vehicle.year}</p>
                                            </div>
                                            <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${vehicle.isAvailable ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                                }`}>
                                                {vehicle.isAvailable ? 'Active' : 'Inactive'}
                                            </span>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button variant="outline" size="sm" className="flex-1" asChild>
                                                <Link href={`/owner/vehicles/${vehicle.id}/edit`}>
                                                    <Settings className="mr-2 h-4 w-4" /> Edit
                                                </Link>
                                            </Button>
                                            <Button variant="ghost" size="icon" className="text-destructive">
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-20 text-center border-2 border-dashed rounded-xl bg-muted/30">
                            <Car className="h-12 w-12 text-muted-foreground mb-4" />
                            <h3 className="text-lg font-medium">No vehicles listed</h3>
                            <p className="text-sm text-muted-foreground max-w-xs mb-6">
                                Start earning today by listing your car on our premium marketplace.
                            </p>
                            <Button asChild>
                                <Link href="/owner/vehicles/new">List Your First Car</Link>
                            </Button>
                        </div>
                    )}
                </main>
            </div>
            <Footer />
        </div>
    )
}
