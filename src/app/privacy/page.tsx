import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export default function PrivacyPage() {
    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1 container mx-auto px-4 py-12">
                <div className="max-w-3xl mx-auto space-y-8">
                    <h1 className="text-4xl font-bold tracking-tight">Privacy Policy</h1>
                    <div className="prose prose-slate dark:prose-invert max-w-none text-muted-foreground space-y-6">
                        <p>Last updated: March 15, 2024</p>
                        <section className="space-y-4 text-foreground">
                            <h2 className="text-2xl font-bold">1. Information We Collect</h2>
                            <p className="text-muted-foreground">We collect information you provide directly to us when you create an account, list a vehicle, or book a rental.</p>
                        </section>
                        <section className="space-y-4 text-foreground">
                            <h2 className="text-2xl font-bold">2. How We Use Your Information</h2>
                            <p className="text-muted-foreground">We use your information to facilitate rentals, process payments, and improve our services.</p>
                        </section>
                        <section className="space-y-4 text-foreground">
                            <h2 className="text-2xl font-bold">3. Data Security</h2>
                            <p className="text-muted-foreground">We implement appropriate technical and organizational measures to protect your personal data.</p>
                        </section>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
