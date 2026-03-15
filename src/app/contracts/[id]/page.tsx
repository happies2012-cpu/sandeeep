"use client"

import { useState, useRef } from "react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { FileText, Signature, CheckCircle, Download, Printer } from "lucide-react"
import { toast } from "react-toastify"

export default function ContractPage({ params }: { params: { id: string } }) {
    const [isSigned, setIsSigned] = useState(false)
    const [signature, setSignature] = useState("")
    const [isSigning, setIsSigning] = useState(false)

    const handleSign = () => {
        if (!signature.trim()) {
            toast.error("Please enter your name to sign")
            return
        }
        setIsSigning(true)
        setTimeout(() => {
            setIsSigned(true)
            setIsSigning(false)
            toast.success("Contract signed successfully!")
        }, 1500)
    }

    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1 bg-muted/30 py-12">
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-primary/10 text-primary">
                                <FileText className="h-6 w-6" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold">Rental Agreement</h1>
                                <p className="text-sm text-muted-foreground">Booking ID: {params.id}</p>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                                <Printer className="h-4 w-4 mr-2" /> Print
                            </Button>
                            <Button variant="outline" size="sm">
                                <Download className="h-4 w-4 mr-2" /> PDF
                            </Button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 space-y-6">
                            <div className="bg-card border rounded-xl p-8 shadow-sm font-serif text-sm leading-relaxed space-y-6">
                                <h2 className="text-center text-xl font-bold mb-8">VEHICLE RENTAL CONTRACT</h2>

                                <section>
                                    <h3 className="font-bold border-b pb-1 mb-2 uppercase">1. PARTIES</h3>
                                    <p>This Rental Agreement is made between <strong>Sandeeep Platform (on behalf of Vehicle Owner)</strong> and <strong>The Renter (Authorized User)</strong>.</p>
                                </section>

                                <section>
                                    <h3 className="font-bold border-b pb-1 mb-2 uppercase">2. VEHICLE DESCRIPTION</h3>
                                    <p>The Owner agrees to rent the following vehicle to the Renter: Tesla Model S Plaid (2024). The vehicle must be returned in the same condition as received.</p>
                                </section>

                                <section>
                                    <h3 className="font-bold border-b pb-1 mb-2 uppercase">3. RENTAL PERIOD</h3>
                                    <p>The rental begins on the pickup date and ends on the specified return date. Late returns may be subject to additional fees as per the platform policy.</p>
                                </section>

                                <section>
                                    <h3 className="font-bold border-b pb-1 mb-2 uppercase">4. INSURANCE & LIABILITY</h3>
                                    <p>The Renter is covered by the Sandeeep Premium Protection Plan during the rental period. The Renter is responsible for any damage not covered by insurance or exceeding the deductible amount.</p>
                                </section>

                                <section>
                                    <h3 className="font-bold border-b pb-1 mb-2 uppercase">5. GOVERNING LAW</h3>
                                    <p>This agreement shall be governed by the laws of the jurisdiction in which the vehicle is registered.</p>
                                </section>

                                <div className="pt-12 border-t mt-12 grid grid-cols-2 gap-8 font-sans">
                                    <div>
                                        <p className="text-xs text-muted-foreground uppercase mb-1">Owner Representative</p>
                                        <div className="h-12 flex items-end border-b border-black">
                                            <span className="italic font-serif text-lg opacity-50">Sandeeep Digital</span>
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-xs text-muted-foreground uppercase mb-1">Renter Signature</p>
                                        <div className="h-12 flex items-end border-b border-black">
                                            {isSigned ? (
                                                <span className="italic font-serif text-2xl text-blue-700">{signature}</span>
                                            ) : (
                                                <span className="text-muted-foreground italic text-xs">Waiting for signature...</span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            {!isSigned ? (
                                <div className="bg-card border rounded-xl p-6 shadow-sm space-y-4">
                                    <div className="flex items-center gap-2 text-primary">
                                        <Signature className="h-5 w-5" />
                                        <h3 className="font-bold">E-Signature</h3>
                                    </div>
                                    <p className="text-sm text-muted-foreground">
                                        Please type your full legal name below to electronically sign this agreement.
                                    </p>
                                    <div className="space-y-2">
                                        <input
                                            type="text"
                                            placeholder="Type full name"
                                            value={signature}
                                            onChange={(e) => setSignature(e.target.value)}
                                            className="w-full px-4 py-2 text-lg font-serif border rounded-md focus:outline-none focus:ring-1 focus:ring-primary"
                                        />
                                    </div>
                                    <Button className="w-full h-12" onClick={handleSign} disabled={isSigning || !signature}>
                                        {isSigning ? "Signing..." : "Sign Contract"}
                                    </Button>
                                    <p className="text-[10px] text-center text-muted-foreground">
                                        By clicking "Sign Contract", you agree that this electronic signature is as legally binding as a handwritten one.
                                    </p>
                                </div>
                            ) : (
                                <div className="bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-900/30 rounded-xl p-6 shadow-sm text-center space-y-4">
                                    <div className="h-16 w-16 rounded-full bg-green-100 dark:bg-green-900/20 text-green-600 flex items-center justify-center mx-auto">
                                        <CheckCircle className="h-8 w-8" />
                                    </div>
                                    <h3 className="text-lg font-bold text-green-800 dark:text-green-400">Signed & Verified</h3>
                                    <p className="text-sm text-green-700/80 dark:text-green-400/80">
                                        Your digital contract has been processed and stored securely.
                                    </p>
                                    <Button className="w-full" asChild variant="outline">
                                        <a href="/dashboard/bookings">Return to Bookings</a>
                                    </Button>
                                </div>
                            )}

                            <div className="bg-card border rounded-xl p-6 shadow-sm space-y-4 text-sm">
                                <h3 className="font-bold">Summary</h3>
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Car:</span>
                                        <span className="font-medium">Tesla Model S</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Duration:</span>
                                        <span className="font-medium">5 Days</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Insurance:</span>
                                        <span className="font-medium">Premium Plan</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
