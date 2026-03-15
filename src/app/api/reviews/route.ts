import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);

        if (!session?.user) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const body = await req.json();
        const { carId, rating, comment } = body;

        if (!carId || !rating) {
            return new NextResponse("Missing required fields", { status: 400 });
        }

        const review = await prisma.review.create({
            data: {
                carId,
                rating: parseInt(rating),
                comment,
                userId: (session.user as any).id,
            },
        });

        return NextResponse.json(review);
    } catch (error) {
        console.error("[REVIEWS_POST_ERROR]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}
