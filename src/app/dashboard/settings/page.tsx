"use client"

import { useSession } from "next-auth/react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { Bell, Globe, Moon, CreditCard, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function SettingsPage() {
    const { data: session } = useSession()
    const role = (session?.user as any)?.role || 'CUSTOMER'

    const settingSections = [
        {
            title: "Notifications",
            icon: Bell,
            description: "Manage how you receive alerts and updates.",
            options: ["Email Notifications", "SMS Alerts", "Push Notifications"]
        },
        {
            title: "Regional & Language",
            icon: Globe,
            description: "Set your preferred language and currency.",
            options: ["Language: English", "Currency: USD", "Timezone: UTC-5"]
        },
        {
            title: "Display",
            icon: Moon,
            description: "Customize your visual experience.",
            options: ["Dark Mode: System", "Compact View: Off"]
        }
    ]

    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <div className="flex flex-1 container mx-auto px-4 py-8 gap-8">
                <aside className="hidden lg:block w-64 shrink-0">
                    <DashboardSidebar role={role} />
                </aside>

                <main className="flex-1 space-y-8">
                    <div>
                        <h1 className="text-3xl font-bold">Settings</h1>
                        <p className="text-muted-foreground">Customize your experience on the Sandeeep platform.</p>
                    </div>

                    <div className="space-y-6">
                        {settingSections.map((section, idx) => (
                            <div key={idx} className="rounded-xl border bg-card overflow-hidden">
                                <div className="p-6 border-b flex items-center gap-4">
                                    <div className="p-2 rounded-lg bg-primary/10">
                                        <section.icon className="h-5 w-5 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold">{section.title}</h3>
                                        <p className="text-xs text-muted-foreground">{section.description}</p>
                                    </div>
                                </div>
                                <div className="divide-y">
                                    {section.options.map((option, i) => (
                                        <div key={i} className="px-6 py-4 flex items-center justify-between hover:bg-muted/30 transition-colors">
                                            <span className="text-sm font-medium">{option}</span>
                                            <Button variant="ghost" size="sm" className="text-primary text-xs">Edit</Button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}

                        <div className="rounded-xl border border-destructive/20 bg-destructive/5 p-6 flex items-center justify-between">
                            <div>
                                <h3 className="font-bold text-destructive">Danger Zone</h3>
                                <p className="text-sm text-muted-foreground mt-1">
                                    Once you delete your account, there is no going back. Please be certain.
                                </p>
                            </div>
                            <Button variant="destructive" size="sm">Delete Account</Button>
                        </div>
                    </div>
                </main>
            </div>
            <Footer />
        </div>
    )
}
