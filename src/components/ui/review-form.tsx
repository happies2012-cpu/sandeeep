"use client"

import { useState } from "react"
import { Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/form-elements"
import { toast } from "react-toastify"

interface ReviewFormProps {
    carId: string
    onSuccess?: () => void
}

export function ReviewForm({ carId, onSuccess }: ReviewFormProps) {
    const [rating, setRating] = useState(5)
    const [comment, setComment] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const [hoveredRating, setHoveredRating] = useState(0)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)

        try {
            const response = await fetch("/api/reviews", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ carId, rating, comment }),
            })

            if (response.ok) {
                toast.success("Review submitted successfully!")
                setComment("")
                setRating(5)
                onSuccess?.()
            } else {
                const error = await response.json()
                toast.error(error.message || "Failed to submit review")
            }
        } catch (error) {
            toast.error("An error occurred")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border bg-card p-6 shadow-sm">
            <h3 className="text-lg font-bold">Write a Review</h3>
            <div className="space-y-2">
                <Label>Rating</Label>
                <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button
                            key={star}
                            type="button"
                            onClick={() => setRating(star)}
                            onMouseEnter={() => setHoveredRating(star)}
                            onMouseLeave={() => setHoveredRating(0)}
                            className="focus:outline-none transition-transform hover:scale-110"
                        >
                            <Star
                                className={`h-6 w-6 ${(hoveredRating || rating) >= star
                                        ? "fill-yellow-500 text-yellow-500"
                                        : "text-muted-foreground"
                                    }`}
                            />
                        </button>
                    ))}
                </div>
            </div>
            <div className="space-y-2">
                <Label htmlFor="comment">Comment</Label>
                <textarea
                    id="comment"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share your experience with this car..."
                    className="w-full min-h-[100px] rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                    required
                />
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Submitting..." : "Submit Review"}
            </Button>
        </form>
    )
}
