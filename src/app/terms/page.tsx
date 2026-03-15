import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export default function TermsPage() {
    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1 container mx-auto px-4 py-12">
                <div className="max-w-3xl mx-auto space-y-8">
                    <h1 className="text-4xl font-bold tracking-tight">Terms of Service</h1>
                    <div className="prose prose-slate dark:prose-invert max-w-none text-muted-foreground space-y-6">
                        <p>Last updated: March 15, 2024</p>
                        <section className="space-y-4 text-foreground">
                            <h2 className="text-2xl font-bold">1. Acceptance of Terms</h2>
                            <p className="text-muted-foreground">By accessing or using the Sandeeep platform, you agree to comply with and be bound by these Terms of Service.</p>
                        </section>
                        <section className="space-y-4 text-foreground">
                            <h2 className="text-2xl font-bold">2. User Responsibilities</h2>
                            <p className="text-muted-foreground">Users are responsible for maintaining the confidentiality of their account and for all activities that occur under their account.</p>
                        </section>
                        <section className="space-y-4 text-foreground">
                            <h2 className="text-2xl font-bold">3. Rental Agreements</h2>
                            <p className="text-muted-foreground">A rental agreement is formed directly between the car owner and the renter. Sandeeep is not a party to these agreements but facilitates them through the platform.</p>
                        </section>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
