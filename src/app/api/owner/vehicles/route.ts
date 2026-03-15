import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user || (session.user as any).role !== 'OWNER') {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const vehicles = await prisma.car.findMany({
      where: { ownerId: (session.user as any).id },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json(vehicles)
  } catch (error) {
    return new NextResponse("Internal Error", { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user || (session.user as any).role !== 'OWNER') {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const body = await req.json()
    const car = await prisma.car.create({
      data: {
        ...body,
        ownerId: (session.user as any).id
      }
    })

    return NextResponse.json(car)
  } catch (error) {
    return new NextResponse("Internal Error", { status: 500 })
  }
}
