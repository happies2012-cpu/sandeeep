import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { BookingForm } from "@/components/ui/booking-form";
import { ReviewForm } from "@/components/ui/review-form";
import { MapView } from "@/components/ui/map-view";
import { CarbonCalculator } from "@/components/ui/carbon-calculator";
import { prisma } from "@/lib/prisma";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Users, Fuel, Gauge, Shield, MapPin, Star, MessageCircle, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default async function CarDetailsPage({ params }: { params: { id: string } }) {
    const car = await prisma.car.findUnique({
        where: { id: params.id },
        include: {
            owner: {
                select: {
                    name: true,
                    image: true,
                    createdAt: true,
                },
            },
            reviews: {
                include: {
                    user: {
                        select: {
                            name: true,
                            image: true,
                        },
                    },
                },
                orderBy: {
                    createdAt: 'desc',
                },
            },
        },
    });

    if (!car) {
        notFound();
    }

    const rating = car.reviews.length > 0
        ? car.reviews.reduce((acc, r) => acc + r.rating, 0) / car.reviews.length
        : 5.0;

    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1 py-12">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        {/* Left Column: Car Info */}
                        <div className="lg:col-span-2 space-y-8">
                            <div className="relative h-[400px] w-full overflow-hidden rounded-2xl">
                                <Image
                                    src={car.images[0] || "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80"}
                                    alt={`${car.make} ${car.model}`}
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            <div className="flex justify-between items-start">
                                <div>
                                    <h1 className="text-4xl font-bold">{car.make} {car.model} {car.year}</h1>
                                    <div className="flex items-center mt-2 text-sm">
                                        <div className="flex items-center text-yellow-500 mr-4">
                                            <Star className="h-4 w-4 fill-current mr-1" />
                                            <span className="font-bold">{rating.toFixed(1)}</span>
                                            <span className="text-muted-foreground ml-1">({car.reviews.length} reviews)</span>
                                        </div>
                                        <div className="flex items-center text-muted-foreground">
                                            <MapPin className="h-4 w-4 mr-1" />
                                            <span>{car.location}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-8 border-y">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded-lg bg-primary/10">
                                        <Users className="h-5 w-5 text-primary" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-muted-foreground uppercase font-bold">Capacity</p>
                                        <p className="font-medium">{car.seats} Seats</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded-lg bg-primary/10">
                                        <Gauge className="h-5 w-5 text-primary" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-muted-foreground uppercase font-bold">Transmission</p>
                                        <p className="font-medium">{car.transmission}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded-lg bg-primary/10">
                                        <Fuel className="h-5 w-5 text-primary" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-muted-foreground uppercase font-bold">Fuel Type</p>
                                        <p className="font-medium">{car.fuelType}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded-lg bg-primary/10">
                                        <Shield className="h-5 w-5 text-primary" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-muted-foreground uppercase font-bold">Insurance</p>
                                        <p className="font-medium">Included</p>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h2 className="text-2xl font-bold">Description</h2>
                                <p className="text-muted-foreground leading-relaxed">
                                    {car.description}
                                </p>
                            </div>

                            <div className="space-y-4">
                                <h2 className="text-2xl font-bold">Features</h2>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                    {car.features.map((feature, i) => (
                                        <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                                            {feature}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h2 className="text-2xl font-bold">Location</h2>
                                <MapView location={car.location} className="h-[300px]" />
                            </div>

                            <div className="space-y-6">
                                <h2 className="text-2xl font-bold">Reviews</h2>
                                <div className="space-y-6">
                                    {car.reviews.length > 0 ? (
                                        car.reviews.map((review) => (
                                            <div key={review.id} className="border-b pb-6 last:border-0">
                                                <div className="flex items-center gap-3 mb-2">
                                                    <div className="h-10 w-10 rounded-full bg-muted overflow-hidden relative">
                                                        {review.user.image && <Image src={review.user.image} alt={review.user.name || ""} fill />}
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-sm">{review.user.name}</p>
                                                        <div className="flex gap-0.5">
                                                            {[...Array(5)].map((_, i) => (
                                                                <Star key={i} className={`h-3 w-3 ${i < review.rating ? "fill-yellow-500 text-yellow-500" : "text-muted"}`} />
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <span className="ml-auto text-xs text-muted-foreground">{new Date(review.createdAt).toLocaleDateString()}</span>
                                                </div>
                                                <p className="text-sm text-muted-foreground">{review.comment}</p>
                                            </div>
                                        ))
                                    ) : (
                                        <p className="text-muted-foreground italic text-sm">No reviews yet. Be the first to rent this car!</p>
                                    )}
                                </div>
                                <ReviewForm carId={car.id} />
                            </div>
                        </div>

                        {/* Right Column: Booking Form */}
                        <div className="space-y-6">
                            <BookingForm car={car as any} />
                            <CarbonCalculator fuelType={car.fuelType} />

                            <div className="rounded-xl border bg-card p-6 space-y-4">
                                <h3 className="font-bold">Trust & Safety</h3>
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                        <Shield className="h-4 w-4 text-green-600" />
                                        <span>Premium Insurance Included</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                        <FileText className="h-4 w-4 text-primary" />
                                        <span>Digital Contract Ready</span>
                                    </div>
                                    <Button variant="outline" className="w-full justify-start text-xs h-9" asChild>
                                        <Link href={`/messages?ownerId=${car.ownerId}`}>
                                            <MessageCircle className="mr-2 h-4 w-4" /> Chat with Owner
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
