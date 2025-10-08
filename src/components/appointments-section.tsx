import { useState } from "react"
import { Card } from "./ui/card"
import { Input } from "./ui/input"
import { Search } from "lucide-react"
import { AppointmentDetail } from "./appointment-detail"
import { BookingCheckout } from "./booking-checkout"
import img1 from "../assets/theraphy.png"
import img2 from "../assets/consultation.png"
import img3 from "../assets/blood_test.png"
import img4 from "../assets/dental_checkup.png"
import img5 from "../assets/physical_theraphy.png"
import img6 from "../assets/vaccination.png"

const appointments = [
  {
    id: 1,
    title: "1hr Therapy Session",
    price: "55,000 RWF",
    image: img1,
    description:
      "Comprehensive therapy session with our experienced psychologist to address mental health concerns and develop coping strategies.",
    resultWithin: "24 hours",
    preRequirements: "No special preparation required. Please arrive 10 minutes early.",
    sampleType: "N/A",
    homeCollection: "Not available",
    insuranceCoverage: "Covered by most major insurance providers",
  },
  {
    id: 2,
    title: "General Consultation",
    price: "30,000 RWF",
    image: img2,
    description:
      "Complete medical examination with our general practitioner for diagnosis and treatment recommendations.",
    resultWithin: "Same day",
    preRequirements: "Bring any previous medical records and current medications list.",
    sampleType: "N/A",
    homeCollection: "Not available",
    insuranceCoverage: "Fully covered",
  },
  {
    id: 3,
    title: "Blood Test Panel",
    price: "45,000 RWF",
    image: img3,
    description: "Comprehensive blood analysis including CBC, lipid profile, and glucose levels.",
    resultWithin: "48 hours",
    preRequirements: "Fasting for 8-12 hours before the test. Water is allowed.",
    sampleType: "Blood sample",
    homeCollection: "Available for additional 10,000 RWF",
    insuranceCoverage: "Partially covered (80%)",
  },
  {
    id: 4,
    title: "Dental Checkup",
    price: "25,000 RWF",
    image: img4,
    description: "Complete oral examination including teeth cleaning and cavity detection.",
    resultWithin: "Same day",
    preRequirements: "Brush teeth before appointment. Avoid eating 1 hour before.",
    sampleType: "N/A",
    homeCollection: "Not available",
    insuranceCoverage: "Covered by dental insurance",
  },
  {
    id: 5,
    title: "Physical Therapy",
    price: "40,000 RWF",
    image: img5,
    description: "Personalized physical therapy session for injury recovery and pain management.",
    resultWithin: "Ongoing treatment",
    preRequirements: "Wear comfortable clothing. Bring any medical imaging results.",
    sampleType: "N/A",
    homeCollection: "Home visits available for additional 15,000 RWF",
    insuranceCoverage: "Covered after deductible",
  },
  {
    id: 6,
    title: "Vaccination Service",
    price: "20,000 RWF",
    image: img6,
    description: "Various vaccination services including flu shots, COVID-19, and travel vaccines.",
    resultWithin: "Immediate",
    preRequirements: "Bring vaccination card if available. No fasting required.",
    sampleType: "N/A",
    homeCollection: "Available for groups of 5+ people",
    insuranceCoverage: "Most vaccines fully covered",
  },
]

export function AppointmentsSection() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedAppointment, setSelectedAppointment] = useState<(typeof appointments)[0] | null>(null)
  const [bookingQuantity, setBookingQuantity] = useState<number | null>(null)

  const filteredAppointments = appointments.filter((apt) => apt.title.toLowerCase().includes(searchQuery.toLowerCase()))

  const handleBookAppointment = (quantity: number) => {
    setBookingQuantity(quantity)
  }

  const handleBackFromCheckout = () => {
    setBookingQuantity(null)
    setSelectedAppointment(null)
  }

  if (selectedAppointment && bookingQuantity !== null) {
    return (
      <BookingCheckout appointment={selectedAppointment} quantity={bookingQuantity} onBack={handleBackFromCheckout} />
    )
  }

  if (selectedAppointment) {
    return (
      <AppointmentDetail
        appointment={selectedAppointment}
        onBack={() => setSelectedAppointment(null)}
        onBook={handleBookAppointment}
      />
    )
  }

  return (
    <div className="mb-8">
      <h2 className="mb-4 font-serif text-2xl font-bold text-balance sm:text-3xl">Appointments</h2>

      {/* Search Input */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search appointments..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Appointment Cards Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredAppointments.map((appointment) => (
          <Card
            key={appointment.id}
            className="cursor-pointer overflow-hidden shadow-md transition-shadow hover:shadow-lg"
            onClick={() => setSelectedAppointment(appointment)}
          >
            {/* Image at top */}
            <div className="aspect-video w-full overflow-hidden bg-muted">
              <img
                src={appointment.image || "/placeholder.svg"}
                alt={appointment.title}
                className="h-full w-full object-cover"
              />
            </div>
            {/* Title and Price at bottom */}
            <div className="p-4">
              <h3 className="font-semibold text-lg leading-tight text-balance">{appointment.title}</h3>
              <p className="mt-2 text-primary font-bold">{appointment.price}</p>
            </div>
          </Card>
        ))}
      </div>

      {filteredAppointments.length === 0 && (
        <p className="py-8 text-center text-muted-foreground">No appointments found matching your search.</p>
      )}
    </div>
  )
}
