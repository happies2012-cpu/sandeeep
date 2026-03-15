import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Car, Shield, MapPin, Calendar, Clock, CreditCard } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[85vh] w-full overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 to-background/20 z-10" />
          <Image
            src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80"
            alt="Hero Car"
            fill
            className="object-cover"
            priority
          />
          <div className="container relative z-20 mx-auto flex h-full flex-col justify-center px-4">
            <div className="max-w-2xl space-y-6">
              <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl">
                Find your perfect ride with <span className="text-primary">Sandeeep</span>
              </h1>
              <p className="text-xl text-muted-foreground sm:text-2xl">
                Premium car rental marketplace for any occasion, anywhere in the world.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button size="lg" className="h-12 px-8 text-lg" asChild>
                  <Link href="/cars">Browse Cars</Link>
                </Button>
                <Button size="lg" variant="outline" className="h-12 px-8 text-lg" asChild>
                  <Link href="/how-it-works">How it Works</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Search Bar / Filters */}
        <section className="container mx-auto -mt-16 px-4">
          <div className="rounded-xl border bg-background p-6 shadow-2xl">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-4 lg:grid-cols-5">
              <div className="space-y-2">
                <label className="text-sm font-medium">Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Where are you going?"
                    className="w-full rounded-md border bg-muted/50 py-2 pl-9 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Pickup Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                  <input
                    type="date"
                    className="w-full rounded-md border bg-muted/50 py-2 pl-9 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Return Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                  <input
                    type="date"
                    className="w-full rounded-md border bg-muted/50 py-2 pl-9 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Car Type</label>
                <select className="w-full rounded-md border bg-muted/50 py-2 px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary">
                  <option>All Types</option>
                  <option>SUV</option>
                  <option>Sedan</option>
                  <option>Luxury</option>
                  <option>Electric</option>
                </select>
              </div>
              <div className="flex items-end">
                <Button className="w-full h-10">Search</Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Why choose Sandeeep?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                We provide the most reliable and flexible car rental experience globally.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {[
                {
                  icon: <Shield className="h-8 w-8 text-primary" />,
                  title: "Fully Insured",
                  description: "Every rental comes with comprehensive insurance coverage for your peace of mind."
                },
                {
                  icon: <Clock className="h-8 w-8 text-primary" />,
                  title: "Instant Booking",
                  description: "Book your car in seconds with real-time availability and instant confirmation."
                },
                {
                  icon: <CreditCard className="h-8 w-8 text-primary" />,
                  title: "Secure Payments",
                  description: "Safe and secure transactions with multiple payment options and escrow system."
                }
              ].map((feature, i) => (
                <div key={i} className="flex flex-col items-center text-center p-6 rounded-xl border bg-card shadow-sm hover:shadow-md transition-shadow">
                  <div className="mb-4 rounded-full bg-primary/10 p-3">{feature.icon}</div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Cars Section */}
        <section className="bg-muted/50 py-24">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-3xl font-bold tracking-tight">Featured Cars</h2>
              <Link href="/cars" className="text-primary hover:underline font-medium">View all cars →</Link>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  name: "Tesla Model S Plaid",
                  type: "Electric",
                  price: 150,
                  image: "https://images.unsplash.com/photo-1617788138017-80ad422432a9?auto=format&fit=crop&q=80"
                },
                {
                  name: "Range Rover Sport",
                  type: "SUV",
                  price: 120,
                  image: "https://images.unsplash.com/photo-1606611013016-969c19ba27bb?auto=format&fit=crop&q=80"
                },
                {
                  name: "BMW M4 Competition",
                  type: "Luxury",
                  price: 180,
                  image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80"
                }
              ].map((car, i) => (
                <div key={i} className="group overflow-hidden rounded-xl border bg-card shadow-sm hover:shadow-md transition-all">
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image
                      src={car.image}
                      alt={car.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold text-lg">{car.name}</h3>
                        <p className="text-sm text-muted-foreground">{car.type}</p>
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-lg text-primary">${car.price}</span>
                        <span className="text-xs text-muted-foreground block">/ day</span>
                      </div>
                    </div>
                    <Button className="w-full mt-4" variant="secondary" asChild>
                      <Link href={`/cars/${i}`}>Book Now</Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
