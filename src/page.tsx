"use client"

import { useParams } from "react-router-dom"
import { ClinicProfile } from "./page/clinic-profile"
import { AppointmentBooking } from "./components/appointment-booking"
import { ReviewsSlider } from "./components/reviews-slider"

export function ClinicBookingPage() {
  const { clinicId = "demo-clinic" } = useParams<{ clinicId: string }>()

  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <ClinicProfile clinicId={clinicId} />
        <ReviewsSlider clinicId={clinicId} />
        <AppointmentBooking clinicId={clinicId} />
      </main>
    </div>
  )
}
