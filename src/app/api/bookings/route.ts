import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const session = await getServerSession(authOptions)
        if (!session?.user) return new NextResponse("Unauthorized", { status: 401 })

        const role = (session.user as any).role

        let bookings
        if (role === 'ADMIN') {
            bookings = await prisma.booking.findMany({
                include: { car: true, customer: true },
                orderBy: { createdAt: 'desc' }
            })
        } else if (role === 'OWNER') {
            bookings = await prisma.booking.findMany({
                where: { car: { ownerId: (session.user as any).id } },
                include: { car: true, customer: true },
                orderBy: { createdAt: 'desc' }
            })
        } else {
            bookings = await prisma.booking.findMany({
                where: { customerId: (session.user as any).id },
                include: { car: true },
                orderBy: { createdAt: 'desc' }
            })
        }

        return NextResponse.json(bookings)
    } catch (error) {
        return new NextResponse("Internal Error", { status: 500 })
    }
}
