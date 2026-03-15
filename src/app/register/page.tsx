"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input, Label } from "@/components/ui/form-elements"
import { Car } from "lucide-react"
import Link from "next/link"
import { toast } from "react-toastify"

export default function RegisterPage() {
    const router = useRouter()
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [role, setRole] = useState<"CUSTOMER" | "OWNER">("CUSTOMER")
    const [isLoading, setIsLoading] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)

        try {
            const response = await fetch("/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, password, role }),
            })

            if (response.ok) {
                toast.success("Registration successful! Please login.")
                router.push("/login")
            } else {
                const error = await response.json()
                toast.error(error.message || "Registration failed")
            }
        } catch (error) {
            toast.error("An error occurred during registration")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-muted/50 px-4 py-12">
            <div className="w-full max-w-md space-y-8 rounded-xl border bg-background p-8 shadow-lg">
                <div className="flex flex-col items-center space-y-2 text-center">
                    <Link href="/" className="flex items-center space-x-2">
                        <Car className="h-8 w-8 text-primary" />
                        <span className="text-2xl font-bold tracking-tight text-primary">Sandeeep</span>
                    </Link>
                    <h1 className="text-2xl font-semibold tracking-tight">Create an account</h1>
                    <p className="text-sm text-muted-foreground">
                        Join the premium car rental marketplace
                    </p>
                </div>

                <div className="flex p-1 bg-muted rounded-lg">
                    <button
                        onClick={() => setRole("CUSTOMER")}
                        className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${role === "CUSTOMER" ? "bg-background shadow-sm text-primary" : "text-muted-foreground"
                            }`}
                    >
                        Customer
                    </button>
                    <button
                        onClick={() => setRole("OWNER")}
                        className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${role === "OWNER" ? "bg-background shadow-sm text-primary" : "text-muted-foreground"
                            }`}
                    >
                        Car Owner
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                            id="name"
                            placeholder="John Doe"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                            id="email"
                            type="email"
                            placeholder="name@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <Button type="submit" className="w-full" disabled={isLoading}>
                        {isLoading ? "Creating account..." : "Sign Up"}
                    </Button>
                </form>

                <p className="px-8 text-center text-sm text-muted-foreground">
                    Already have an account?{" "}
                    <Link href="/login" className="text-primary hover:underline">
                        Login
                    </Link>
                </p>
            </div>
        </div>
    )
}
