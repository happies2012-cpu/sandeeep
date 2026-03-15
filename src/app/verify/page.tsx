"use client"

import { useState } from "react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Input, Label } from "@/components/ui/form-elements"
import { ShieldCheck, Upload, FileCheck, CreditCard } from "lucide-react"
import { toast } from "react-toastify"

export default function VerificationPage() {
    const [step, setStep] = useState(1)
    const [isLoading, setIsLoading] = useState(false)

    const handleNext = () => {
        setIsLoading(true)
        setTimeout(() => {
            setStep(prev => prev + 1)
            setIsLoading(false)
            if (step === 3) {
                toast.success("Verification documents submitted!")
            }
        }, 1500)
    }

    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1 bg-muted/30 py-12">
                <div className="container mx-auto px-4 max-w-2xl">
                    <div className="bg-card border rounded-2xl shadow-sm overflow-hidden">
                        <div className="p-8 border-b bg-primary/5">
                            <h1 className="text-3xl font-bold">Identity Verification</h1>
                            <p className="text-muted-foreground mt-2">Complete these steps to unlock full platform features.</p>

                            <div className="flex justify-between mt-8 relative">
                                <div className="absolute top-1/2 left-0 w-full h-0.5 bg-muted -translate-y-1/2 z-0" />
                                {[1, 2, 3].map(i => (
                                    <div key={i} className={`relative z-10 h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${step >= i ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                                        }`}>
                                        {i}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="p-8">
                            {step === 1 && (
                                <div className="space-y-6">
                                    <div className="flex items-center gap-4 p-4 rounded-xl bg-primary/5 border border-primary/10">
                                        <ShieldCheck className="h-8 w-8 text-primary" />
                                        <div>
                                            <h3 className="font-bold">Driver's License</h3>
                                            <p className="text-sm text-muted-foreground">We need a clear photo of your valid government-issued license.</p>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center space-y-2 hover:bg-muted/50 transition-colors cursor-pointer">
                                            <Upload className="h-6 w-6 text-muted-foreground" />
                                            <p className="text-sm font-medium">Front of License</p>
                                        </div>
                                        <div className="border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center space-y-2 hover:bg-muted/50 transition-colors cursor-pointer">
                                            <Upload className="h-6 w-6 text-muted-foreground" />
                                            <p className="text-sm font-medium">Back of License</p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {step === 2 && (
                                <div className="space-y-6">
                                    <div className="flex items-center gap-4 p-4 rounded-xl bg-primary/5 border border-primary/10">
                                        <FileCheck className="h-8 w-8 text-primary" />
                                        <div>
                                            <h3 className="font-bold">Insurance Coverage</h3>
                                            <p className="text-sm text-muted-foreground">Upload your current auto insurance policy or select a Sandeeep plan.</p>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <div className="p-4 border rounded-xl flex items-center justify-between hover:border-primary cursor-pointer transition-colors">
                                            <div className="flex items-center gap-3">
                                                <ShieldCheck className="h-5 w-5 text-green-600" />
                                                <div>
                                                    <p className="font-medium">Sandeeep Premium Protection</p>
                                                    <p className="text-xs text-muted-foreground">$15.00 / day coverage</p>
                                                </div>
                                            </div>
                                            <input type="radio" name="insurance" className="h-4 w-4 text-primary" defaultChecked />
                                        </div>
                                        <div className="p-4 border rounded-xl flex items-center justify-between hover:border-primary cursor-pointer transition-colors">
                                            <div className="flex items-center gap-3">
                                                <Upload className="h-5 w-5 text-muted-foreground" />
                                                <div>
                                                    <p className="font-medium">Upload Own Insurance</p>
                                                    <p className="text-xs text-muted-foreground">Subject to verification</p>
                                                </div>
                                            </div>
                                            <input type="radio" name="insurance" className="h-4 w-4 text-primary" />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {step === 3 && (
                                <div className="space-y-6 text-center py-8">
                                    <div className="h-20 w-20 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-4">
                                        <ShieldCheck className="h-10 w-10" />
                                    </div>
                                    <h3 className="text-2xl font-bold">Ready for Review</h3>
                                    <p className="text-muted-foreground">Our team will verify your documents within 24 hours. You'll receive a notification once approved.</p>
                                </div>
                            )}

                            <div className="mt-12 flex gap-4">
                                {step < 3 ? (
                                    <Button className="flex-1 h-12" onClick={handleNext} disabled={isLoading}>
                                        {isLoading ? "Processing..." : "Continue"}
                                    </Button>
                                ) : (
                                    <Button className="flex-1 h-12" asChild>
                                        <a href="/dashboard">Go to Dashboard</a>
                                    </Button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
