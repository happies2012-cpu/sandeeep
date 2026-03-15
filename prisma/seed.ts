import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"

async function main() {
  const hashedPassword = await bcrypt.hash("password123", 10)

  const owner = await prisma.user.upsert({
    where: { email: "owner@sandeeep.com" },
    update: {},
    create: {
      email: "owner@sandeeep.com",
      name: "John Owner",
      password: hashedPassword,
      role: "OWNER",
    },
  })

  const cars = [
    {
      make: "Tesla",
      model: "Model S Plaid",
      year: 2024,
      description: "Experience the future of driving with the quickest accelerating car in production. 0-60 mph in 1.99s.",
      pricePerDay: 150,
      location: "San Francisco, CA",
      transmission: "Automatic",
      fuelType: "Electric",
      seats: 5,
      features: ["Autopilot", "Ludicrous Mode", "Glass Roof", "Premium Audio"],
      images: ["https://images.unsplash.com/photo-1617788138017-80ad422432a9?auto=format&fit=crop&q=80"],
      ownerId: owner.id,
    },
    {
      make: "Range Rover",
      model: "Sport",
      year: 2023,
      description: "Luxury meets capability. Perfect for mountain trips or cruising the city in style.",
      pricePerDay: 120,
      location: "Los Angeles, CA",
      transmission: "Automatic",
      fuelType: "Petrol",
      seats: 5,
      features: ["All-Wheel Drive", "Leather Seats", "Panoramic Roof", "Meridian Sound"],
      images: ["https://images.unsplash.com/photo-1606611013016-969c19ba27bb?auto=format&fit=crop&q=80"],
      ownerId: owner.id,
    },
    {
      make: "BMW",
      model: "M4 Competition",
      year: 2024,
      description: "The ultimate driving machine. High performance and aggressive styling.",
      pricePerDay: 180,
      location: "Miami, FL",
      transmission: "Automatic",
      fuelType: "Petrol",
      seats: 4,
      features: ["M Sport Package", "Carbon Fiber Trim", "Heads-up Display"],
      images: ["https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80"],
      ownerId: owner.id,
    }
  ]

  for (const car of cars) {
    await prisma.car.create({
      data: car,
    })
  }

  console.log("Seed data created successfully")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
