"use client"

import { useState, useEffect } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CarCard } from "@/components/ui/car-card";
import { CarFilters } from "@/components/ui/car-filters";
import { Car } from "@/types";
import { Skeleton } from "@/components/ui/skeleton";

export default function CarsPage() {
    const [cars, setCars] = useState<Car[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCars = async () => {
            try {
                const response = await fetch("/api/cars");
                const data = await response.json();
                setCars(data);
            } catch (error) {
                console.error("Error fetching cars:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCars();
    }, []);

    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1 bg-muted/30 py-12">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row gap-8">
                        {/* Filters Sidebar */}
                        <aside className="w-full md:w-64 shrink-0">
                            <CarFilters onFilterChange={() => { }} />
                        </aside>

                        {/* Car Grid */}
                        <div className="flex-1">
                            <div className="mb-6 flex items-center justify-between">
                                <h1 className="text-2xl font-bold">Available Cars</h1>
                                <p className="text-sm text-muted-foreground">{cars.length} cars found</p>
                            </div>

                            {loading ? (
                                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                    {[1, 2, 3, 4, 5, 6].map((i) => (
                                        <div key={i} className="h-[400px] rounded-xl border bg-card animate-pulse" />
                                    ))}
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                    {cars.length > 0 ? (
                                        cars.map((car) => <CarCard key={car.id} car={car} />)
                                    ) : (
                                        <div className="col-span-full flex h-64 flex-col items-center justify-center rounded-xl border border-dashed bg-card text-center">
                                            <p className="text-muted-foreground">No cars available matching your criteria.</p>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
