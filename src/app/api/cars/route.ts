import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const make = searchParams.get("make");
    const model = searchParams.get("model");
    const type = searchParams.get("type");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");

    try {
        const cars = await prisma.car.findMany({
            where: {
                isAvailable: true,
                ...(make && { make: { contains: make, mode: "insensitive" } }),
                ...(model && { model: { contains: model, mode: "insensitive" } }),
                // Add more filters as needed
            },
            include: {
                owner: {
                    select: {
                        name: true,
                        image: true,
                    },
                },
                reviews: true,
            },
        });

        // Transform data to match UI expectations if necessary
        const formattedCars = cars.map((car) => ({
            ...car,
            rating: car.reviews.length > 0
                ? car.reviews.reduce((acc, r) => acc + r.rating, 0) / car.reviews.length
                : 5.0,
            reviewsCount: car.reviews.length,
        }));

        return NextResponse.json(formattedCars);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch cars" }, { status: 500 });
    }
}
