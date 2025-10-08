"use client"

import { useState } from "react"
import { Card } from "./ui/card"
import { Button } from "./ui/button"
import { ArrowLeft, Minus, Plus, Clock, FileText, ClipboardList, Droplet, Home, Shield } from "lucide-react"

interface AppointmentDetailProps {
  appointment: {
    id: number
    title: string
    price: string
    image: string
    description: string
    resultWithin: string
    preRequirements: string
    sampleType: string
    homeCollection: string
    insuranceCoverage: string
  }
  onBack: () => void
  onBook: (quantity: number) => void
}

export function AppointmentDetail({ appointment, onBack, onBook }: AppointmentDetailProps) {
  const [quantity, setQuantity] = useState(1)

  const increaseQuantity = () => setQuantity((prev) => prev + 1)
  const decreaseQuantity = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1))

  const handleBookAppointment = () => {
    onBook(quantity)
  }

  return (
    <div className="mb-8">
      {/* Back Button */}
      <Button variant="ghost" onClick={onBack} className="mb-4 -ml-2">
        <ArrowLeft className="mr-2 h-5 w-5" />
        Back to Appointments
      </Button>

      <Card className="overflow-hidden shadow-lg">
        <div className="h-[200px] sm:h-[300px] md:h-[400px] w-full overflow-hidden bg-muted">
          <img
            src={appointment.image || "/placeholder.svg"}
            alt={appointment.title}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8">
          <div className="mb-6 flex items-center justify-between">
            {/* Quantity Selector */}
            <div className="flex items-center gap-3">
              <Button variant="outline" size="icon" onClick={decreaseQuantity} className="h-10 w-10 bg-transparent">
                <Minus className="h-4 w-4" />
              </Button>
              <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
              <Button variant="outline" size="icon" onClick={increaseQuantity} className="h-10 w-10 bg-transparent">
                <Plus className="h-4 w-4" />
              </Button>
            </div>

            {/* Price */}
            <div className="text-right">
              <p className="text-1xl font-bold text-primary sm:text-lg">{appointment.price}</p>
              <p className="text-sm text-muted-foreground">Price per person</p>
            </div>
          </div>

          <div className="space-y-6">
            {/* Title */}
            <div>
              <h1 className="font-serif text-2xl font-bold leading-tight text-balance">{appointment.title}</h1>
            </div>

            {/* Result Within */}
            <div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">Result Within</h3>
              </div>
              <p className="mt-1 text-foreground leading-relaxed">{appointment.resultWithin}</p>
            </div>

            {/* Description */}
            <div>
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-primary" />
                <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">Description</h3>
              </div>
              <p className="mt-1 text-foreground leading-relaxed">{appointment.description}</p>
            </div>

            {/* Pre Requirements */}
            <div>
              <div className="flex items-center gap-2">
                <ClipboardList className="h-4 w-4 text-primary" />
                <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                  Pre Requirements
                </h3>
              </div>
              <p className="mt-1 text-foreground leading-relaxed">{appointment.preRequirements}</p>
            </div>

            {/* Sample Type */}
            <div>
              <div className="flex items-center gap-2">
                <Droplet className="h-4 w-4 text-primary" />
                <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">Sample Type</h3>
              </div>
              <p className="mt-1 text-foreground leading-relaxed">{appointment.sampleType}</p>
            </div>

            {/* Home Collection */}
            <div>
              <div className="flex items-center gap-2">
                <Home className="h-4 w-4 text-primary" />
                <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">Home Collection</h3>
              </div>
              <p className="mt-1 text-foreground leading-relaxed">{appointment.homeCollection}</p>
            </div>

            {/* Insurance Coverage */}
            <div>
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-primary" />
                <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                  Insurance Coverage
                </h3>
              </div>
              <p className="mt-1 text-foreground leading-relaxed">{appointment.insuranceCoverage}</p>
            </div>
          </div>

          <Button
            size="lg"
            className="mt-8 w-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg"
            onClick={handleBookAppointment}
          >
            Book Appointment
          </Button>
        </div>
      </Card>
    </div>
  )
}
