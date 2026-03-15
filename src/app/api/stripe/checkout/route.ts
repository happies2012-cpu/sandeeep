import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Stripe from "stripe";

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
    try {
        if (!process.env.STRIPE_SECRET_KEY) {
            return new NextResponse("Stripe secret key not configured", { status: 500 });
        }

        const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
            apiVersion: "2023-10-16" as any,
        });

        const session = await getServerSession(authOptions);

        if (!session?.user) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const body = await req.json();
        const { carId, startDate, endDate } = body;

        if (!carId || !startDate || !endDate) {
            return new NextResponse("Missing required fields", { status: 400 });
        }

        const car = await prisma.car.findUnique({
            where: { id: carId },
        });

        if (!car) {
            return new NextResponse("Car not found", { status: 404 });
        }

        const start = new Date(startDate);
        const end = new Date(endDate);
        const diffTime = Math.abs(end.getTime() - start.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
        const totalPrice = diffDays * car.pricePerDay;

        const stripeSession = await stripe.checkout.sessions.create({
            line_items: [
                {
                    price_data: {
                        currency: "usd",
                        product_data: {
                            name: `${car.make} ${car.model} Rental`,
                            description: `From ${startDate} to ${endDate}`,
                        },
                        unit_amount: Math.round(car.pricePerDay * 100),
                    },
                    quantity: diffDays,
                },
            ],
            mode: "payment",
            success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/bookings?success=true`,
            cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/cars/${carId}?canceled=true`,
            metadata: {
                carId,
                customerId: (session.user as any).id,
                startDate,
                endDate,
                totalPrice: totalPrice.toString(),
            },
        });

        return NextResponse.json({ url: stripeSession.url });
    } catch (error) {
        console.error("[STRIPE_CHECKOUT_ERROR]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}
