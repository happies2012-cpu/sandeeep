import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export default function AboutPage() {
    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1 container mx-auto px-4 py-12">
                <div className="max-w-3xl mx-auto space-y-8">
                    <h1 className="text-4xl font-bold tracking-tight">About Sandeeep</h1>
                    <p className="text-xl text-muted-foreground">
                        Sandeeep is the world's leading premium car rental marketplace, connecting car owners with travelers and locals looking for the perfect ride.
                    </p>
                    <div className="space-y-4 text-muted-foreground leading-relaxed text-lg">
                        <p>
                            Founded in 2024, our mission is to make car rental a seamless, enjoyable, and sustainable experience for everyone, everywhere.
                        </p>
                        <p>
                            We believe that every journey deserves a great car. Whether you're planning a weekend getaway, a business trip, or just need a reliable vehicle for a few hours, Sandeeep provides access to a diverse fleet of well-maintained cars from trusted local owners.
                        </p>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
