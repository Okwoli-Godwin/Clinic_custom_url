import { useState, useEffect } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { AppDownloadDialog } from "../components/app-download-dialog";

const reviews = [
    {
    id: 1,
    author: "Sarah Johnson",
    rating: 5,
    comment: "Excellent service! The staff was very professional and caring. Highly recommend this clinic.",
  },
  {
    id: 2,
    author: "Michael Chen",
    rating: 5,
    comment: "Great experience from booking to consultation. The doctor took time to explain everything clearly.",
  },
  {
    id: 3,
    author: "Emily Rodriguez",
    rating: 4,
    comment: "Very clean facility and friendly staff. Wait time was minimal. Will definitely come back.",
  },
  {
    id: 4,
    author: "David Uwimana",
    rating: 5,
    comment: "Outstanding care and attention to detail. The clinic is modern and well-equipped.",
  },
]

export function ReviewsSection() {
    const [showAppDialog, setShowAppDialog] = useState(false)
    const [currentIndex, setCurrentIndex] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % reviews.length)
        }, 5000)

        return () => clearInterval(interval)
    }, [])

    const nextReview = () => {
        setCurrentIndex((prev) => (prev + 1) % reviews.length)
    }

    const prevReview = () => {
        setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length)
    }

    return (
        <>
            <div className="mb-8">
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="font-serif text-2xl font-bold text-balance sm:text-3xl">
                        Reviews
                    </h2>
                    <Button
                        variant="outline"
                        className="border-primary text-primary hover:text-[#fff] bg-transparent"
                        onClick={() => setShowAppDialog(true)}
                    >
                        Leave a review
                    </Button>
                </div>

                <div className="relative">
                    <Card className="p-6 shadow-md sm:p-8">
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <p className="font-semibold text-lg">{reviews[currentIndex].author}</p>
                                <div className="flex items-center gap-1">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star
                                    key={i}
                                    className={`h-5 w-5 ${
                                        i < reviews[currentIndex].rating ? "fill-amber-400 text-amber-400" : "text-muted-foreground"
                                    }`}
                                    />
                                ))}
                                </div>
                            </div>
                            <p className="text-muted-foreground leading-relaxed">{reviews[currentIndex].comment}</p>
                        </div>
                    </Card>
                </div>

                <div className="mt-4 flex items-center justify-center gap-4">
                    <Button
                    variant="outline"
                    size="icon"
                    onClick={prevReview}
                    className="h-10 w-10 rounded-full bg-transparent"
                    >
                    <ChevronLeft className="h-5 w-5" />
                    </Button>
                    <div className="flex gap-2">
                    {reviews.map((_, index) => (
                        <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`h-2 w-2 rounded-full transition-colors ${
                            index === currentIndex ? "bg-primary" : "bg-muted-foreground/30"
                        }`}
                        />
                    ))}
                    </div>
                    <Button
                    variant="outline"
                    size="icon"
                    onClick={nextReview}
                    className="h-10 w-10 rounded-full bg-transparent"
                    >
                    <ChevronRight className="h-5 w-5" />
                    </Button>
                </div>
            </div>

            <AppDownloadDialog open={showAppDialog} onOpenChange={setShowAppDialog} />
        </>
    )
}