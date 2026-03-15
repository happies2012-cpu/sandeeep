"use client"

import { useState } from "react"
import { Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input, Label } from "@/components/ui/form-elements"
import { Car } from "@/types"
import { format } from "date-fns"
import { toast } from "react-toastify"

interface BookingFormProps {
    car: Car
}

export function BookingForm({ car }: BookingFormProps) {
    const [startDate, setStartDate] = useState("")
    const [endDate, setEndDate] = useState("")
    const [isLoading, setIsLoading] = useState(false)

    const handleBooking = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)

        try {
            const response = await fetch("/api/stripe/checkout", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    carId: car.id,
                    startDate,
                    endDate,
                    pricePerDay: car.pricePerDay,
                }),
            })

            const data = await response.json()

            if (data.url) {
                window.location.href = data.url
            } else {
                toast.error("Failed to initiate checkout")
            }
        } catch (error) {
            toast.error("An error occurred")
        } finally {
            setIsLoading(false)
        }
    }

    const calculateTotal = () => {
        if (!startDate || !endDate) return 0
        const start = new Date(startDate)
        const end = new Date(endDate)
        const diffTime = Math.abs(end.getTime() - start.getTime())
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
        return (diffDays || 1) * car.pricePerDay
    }

    return (
        <div className="rounded-xl border bg-card p-6 shadow-sm sticky top-24">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <span className="text-2xl font-bold">${car.pricePerDay}</span>
                    <span className="text-muted-foreground ml-1">/ day</span>
                </div>
                <div className="flex items-center text-sm text-yellow-500">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span>Available Now</span>
                </div>
            </div>

            <form onSubmit={handleBooking} className="space-y-4">
                <div className="grid grid-cols-1 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="start-date">Pickup Date</Label>
                        <Input
                            id="start-date"
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            required
                            min={format(new Date(), "yyyy-MM-dd")}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="end-date">Return Date</Label>
                        <Input
                            id="end-date"
                            type="date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            required
                            min={startDate || format(new Date(), "yyyy-MM-dd")}
                        />
                    </div>
                </div>

                <div className="border-t pt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                        <span>Price per day</span>
                        <span>${car.pricePerDay}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span>Service fee</span>
                        <span>$0.00</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg pt-2 border-t">
                        <span>Total</span>
                        <span>${calculateTotal()}</span>
                    </div>
                </div>

                <Button type="submit" className="w-full h-12" disabled={isLoading || !startDate || !endDate}>
                    {isLoading ? "Processing..." : "Reserve Now"}
                </Button>
            </form>

            <p className="text-xs text-center text-muted-foreground mt-4">
                You won't be charged yet
            </p>
        </div>
    )
}
