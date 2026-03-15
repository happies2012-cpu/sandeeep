"use client"

import { useSession } from "next-auth/react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { User, Mail, Shield, Camera } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input, Label } from "@/components/ui/form-elements"

export default function ProfilePage() {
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
                        <h1 className="text-3xl font-bold">Profile Settings</h1>
                        <p className="text-muted-foreground">Manage your personal information and preferences.</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 space-y-6">
                            <div className="rounded-xl border bg-card p-6 space-y-6">
                                <div className="flex items-center gap-6">
                                    <div className="relative">
                                        <div className="h-24 w-24 rounded-full bg-muted flex items-center justify-center border">
                                            <User className="h-12 w-12 text-muted-foreground" />
                                        </div>
                                        <button className="absolute bottom-0 right-0 p-1.5 rounded-full bg-primary text-primary-foreground border-2 border-background">
                                            <Camera className="h-4 w-4" />
                                        </button>
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-bold">{session?.user?.name || 'User Name'}</h2>
                                        <p className="text-sm text-muted-foreground">{session?.user?.email}</p>
                                        <span className="mt-2 inline-block px-2 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider">
                                            {role}
                                        </span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="firstName">Full Name</Label>
                                        <Input id="firstName" defaultValue={session?.user?.name || ''} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email Address</Label>
                                        <Input id="email" defaultValue={session?.user?.email || ''} readOnly className="bg-muted/50" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="phone">Phone Number</Label>
                                        <Input id="phone" placeholder="+1 (555) 000-0000" />
                                    </div>
                                </div>

                                <Button>Save Changes</Button>
                            </div>

                            <div className="rounded-xl border bg-card p-6">
                                <h3 className="text-lg font-bold mb-4">Identity Verification</h3>
                                <div className="flex items-start gap-4 p-4 rounded-lg bg-muted/30 border">
                                    <Shield className="h-6 w-6 text-primary shrink-0" />
                                    <div>
                                        <p className="font-medium">Verification Status: Pending</p>
                                        <p className="text-sm text-muted-foreground mt-1">
                                            To list a vehicle or book high-end cars, we need to verify your identity.
                                        </p>
                                        <Button variant="outline" size="sm" className="mt-3">Start Verification</Button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="rounded-xl border bg-card p-6">
                                <h3 className="font-bold mb-4">Account Security</h3>
                                <div className="space-y-4">
                                    <Button variant="outline" className="w-full justify-start text-sm h-10">
                                        Change Password
                                    </Button>
                                    <Button variant="outline" className="w-full justify-start text-sm h-10">
                                        Two-Factor Auth
                                    </Button>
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
