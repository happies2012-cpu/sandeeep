import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export default function FAQPage() {
    const faqs = [
        {
            q: "How do I book a car?",
            a: "Simply browse our available cars, select your dates and location, and click 'Book Now'. You'll need to create an account and provide payment details to confirm your reservation."
        },
        {
            q: "What documents do I need?",
            a: "You'll need a valid driver's license and a credit or debit card. Some high-end vehicles may require additional verification."
        },
        {
            q: "Is insurance included?",
            a: "Yes, every rental through Sandeeep includes basic liability insurance. You can upgrade to premium coverage during the booking process."
        },
        {
            q: "Can I list my own car?",
            a: "Absolutely! Register as a Car Owner, upload photos and details of your vehicle, and start earning money today."
        }
    ];

    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1 container mx-auto px-4 py-12">
                <div className="max-w-3xl mx-auto space-y-12">
                    <div className="text-center space-y-2">
                        <h1 className="text-4xl font-bold tracking-tight">Frequently Asked Questions</h1>
                        <p className="text-muted-foreground">Find answers to common questions about Sandeeep.</p>
                    </div>
                    <div className="space-y-8">
                        {faqs.map((faq, i) => (
                            <div key={i} className="space-y-3">
                                <h3 className="text-xl font-bold">{faq.q}</h3>
                                <p className="text-muted-foreground leading-relaxed">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
