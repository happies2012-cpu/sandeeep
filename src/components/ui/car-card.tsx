import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Users, Fuel, Gauge, Star } from "lucide-react";
import { Car } from "@/types";

interface CarCardProps {
    car: Car;
}

export function CarCard({ car }: CarCardProps) {
    return (
        <div className="group overflow-hidden rounded-xl border bg-card shadow-sm hover:shadow-md transition-all">
            <div className="relative h-48 w-full overflow-hidden">
                <Image
                    src={car.images[0] || "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80"}
                    alt={`${car.make} ${car.model}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 right-2 rounded-full bg-background/80 px-2 py-1 text-xs font-medium backdrop-blur-sm">
                    {car.year}
                </div>
            </div>
            <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                    <div>
                        <h3 className="font-semibold text-lg">{car.make} {car.model}</h3>
                        <div className="flex items-center text-sm text-yellow-500">
                            <Star className="h-4 w-4 fill-current mr-1" />
                            <span>{car.rating.toFixed(1)}</span>
                            <span className="text-muted-foreground ml-1">({car.reviewsCount})</span>
                        </div>
                    </div>
                    <div className="text-right">
                        <span className="font-bold text-lg text-primary">${car.pricePerDay}</span>
                        <span className="text-xs text-muted-foreground block">/ day</span>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-2 py-4 border-y my-4 text-xs text-muted-foreground">
                    <div className="flex flex-col items-center gap-1">
                        <Users className="h-4 w-4" />
                        <span>{car.seats} Seats</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                        <Fuel className="h-4 w-4" />
                        <span>{car.fuelType}</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                        <Gauge className="h-4 w-4" />
                        <span>{car.transmission}</span>
                    </div>
                </div>

                <Button className="w-full" asChild>
                    <Link href={`/cars/${car.id}`}>Book Now</Link>
                </Button>
            </div>
        </div>
    );
}
