import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Shield, CheckCircle, UserCheck, AlertTriangle } from "lucide-react";

export default function SafetyPage() {
    const safetyFeatures = [
        {
            title: "Comprehensive Insurance",
            description: "Every trip is covered by our insurance policy, giving both owners and renters peace of mind.",
            icon: <Shield className="h-8 w-8 text-primary" />
        },
        {
            title: "User Verification",
            description: "We verify the identity and driving history of every user on our platform.",
            icon: <UserCheck className="h-8 w-8 text-primary" />
        },
        {
            title: "24/7 Roadside Assistance",
            description: "Our dedicated support team is available around the clock to help with any issues.",
            icon: <CheckCircle className="h-8 w-8 text-primary" />
        },
        {
            title: "Secure Payments",
            description: "All transactions are handled through our secure escrow system to protect your money.",
            icon: <AlertTriangle className="h-8 w-8 text-primary" />
        }
    ];

    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">
                <section className="bg-muted/30 py-24">
                    <div className="container mx-auto px-4 text-center space-y-4">
                        <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">Your Safety is Our Priority</h1>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                            We've built a comprehensive safety framework to ensure every journey with Sandeeep is secure and worry-free.
                        </p>
                    </div>
                </section>

                <section className="py-24 container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {safetyFeatures.map((feature, i) => (
                            <div key={i} className="flex gap-6 p-8 rounded-xl border bg-card shadow-sm">
                                <div className="rounded-full bg-primary/10 p-4 shrink-0 h-fit">
                                    {feature.icon}
                                </div>
                                <div className="space-y-2">
                                    <h3 className="text-2xl font-bold">{feature.title}</h3>
                                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
