"use client"

import { useSession } from "next-auth/react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { Calendar, MapPin, Clock } from "lucide-react"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function BookingsPage() {
    const { data: session } = useSession()
    const [bookings, setBookings] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const res = await fetch("/api/bookings")
                const data = await res.json()
                setBookings(data)
            } catch (error) {
                console.error("Error:", error)
            } finally {
                setLoading(false)
            }
        }
        fetchBookings()
    }, [])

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
                        <h1 className="text-3xl font-bold">My Bookings</h1>
                        <p className="text-muted-foreground">Manage your upcoming and past rentals.</p>
                    </div>

                    {loading ? (
                        <div className="space-y-4">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="h-32 w-full animate-pulse rounded-xl border bg-muted" />
                            ))}
                        </div>
                    ) : bookings.length > 0 ? (
                        <div className="space-y-4">
                            {bookings.map((booking: any) => (
                                <div key={booking.id} className="flex flex-col md:flex-row items-center gap-6 p-4 rounded-xl border bg-card shadow-sm">
                                    <div className="h-24 w-40 rounded-lg bg-muted overflow-hidden relative">
                                        {/* Placeholder for car image */}
                                    </div>
                                    <div className="flex-1 space-y-2">
                                        <div className="flex items-center justify-between">
                                            <h3 className="text-lg font-bold">{booking.car.make} {booking.car.model}</h3>
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${booking.status === 'CONFIRMED' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                                                }`}>
                                                {booking.status}
                                            </span>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                                            <div className="flex items-center gap-1">
                                                <Calendar className="h-4 w-4" />
                                                <span>{new Date(booking.startDate).toLocaleDateString()} - {new Date(booking.endDate).toLocaleDateString()}</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <MapPin className="h-4 w-4" />
                                                <span>{booking.car.location}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <Button variant="outline" size="sm" asChild>
                                            <Link href={`/dashboard/bookings/${booking.id}`}>View Details</Link>
                                        </Button>
                                        <Button size="sm" variant="ghost" className="text-destructive">Cancel</Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-20 text-center border-2 border-dashed rounded-xl bg-muted/30">
                            <Calendar className="h-12 w-12 text-muted-foreground mb-4" />
                            <h3 className="text-lg font-medium">No bookings found</h3>
                            <p className="text-sm text-muted-foreground max-w-xs mb-6">
                                Ready for your next adventure? Browse our collection of premium cars.
                            </p>
                            <Button asChild>
                                <Link href="/cars">Explore Cars</Link>
                            </Button>
                        </div>
                    )}
                </main>
            </div>
            <Footer />
        </div>
    )
}
