import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Car, Shield, MapPin, Calendar, Clock, CreditCard, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function HowItWorksPage() {
    const steps = [
        {
            title: "Find your perfect car",
            description: "Browse our extensive collection of premium vehicles from trusted local owners. Filter by location, type, and more.",
            icon: <Car className="h-8 w-8 text-primary" />,
        },
        {
            title: "Book & Pay securely",
            description: "Choose your dates, add any extras you need, and pay securely through our escrow system. No hidden fees.",
            icon: <CreditCard className="h-8 w-8 text-primary" />,
        },
        {
            title: "Pick up & Drive",
            description: "Meet the owner at the designated location or have the car delivered to you. Complete a quick digital inspection and you're off!",
            icon: <MapPin className="h-8 w-8 text-primary" />,
        },
        {
            title: "Return & Review",
            description: "Drop the car back at the end of your trip. Share your experience with the community to help others find great rides.",
            icon: <Star className="h-8 w-8 text-primary" />,
        },
    ];

    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">
                <section className="bg-muted/30 py-24">
                    <div className="container mx-auto px-4 text-center">
                        <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl mb-6">
                            How <span className="text-primary">Sandeeep</span> Works
                        </h1>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                            Your journey to the perfect rental experience starts here. Simple, secure, and seamless.
                        </p>
                    </div>
                </section>

                <section className="py-24">
                    <div className="container mx-auto px-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                            {steps.map((step, i) => (
                                <div key={i} className="relative flex flex-col items-center text-center space-y-4">
                                    <div className="rounded-full bg-primary/10 p-6 mb-4">
                                        {step.icon}
                                    </div>
                                    <h3 className="text-xl font-bold">{step.title}</h3>
                                    <p className="text-muted-foreground">{step.description}</p>
                                    {i < steps.length - 1 && (
                                        <ChevronRight className="hidden lg:block absolute -right-6 top-12 h-8 w-8 text-muted/30" />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="bg-primary text-primary-foreground py-24">
                    <div className="container mx-auto px-4 text-center space-y-8">
                        <h2 className="text-3xl font-bold">Ready to hit the road?</h2>
                        <p className="text-xl opacity-90 max-w-xl mx-auto">
                            Join thousands of happy renters and car owners on the world's most trusted car sharing marketplace.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button size="lg" variant="secondary" className="h-12 px-8 text-lg" asChild>
                                <Link href="/cars">Find a Car</Link>
                            </Button>
                            <Button size="lg" variant="outline" className="h-12 px-8 text-lg bg-transparent border-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
                                <Link href="/register?role=OWNER">List Your Car</Link>
                            </Button>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}

function Star({ className }: { className?: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
    );
}
