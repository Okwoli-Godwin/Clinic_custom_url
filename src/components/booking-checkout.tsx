import { useState } from "react"
import { Card } from "./ui/card"
import { Button } from "./ui/button"
import { Label } from "./ui/label"
import { RadioGroup, RadioGroupItem } from "./ui/radio-group"
import { CalendarIcon, Clock, CreditCard, Wallet, Building2, Users, DollarSign, CheckCircle2 } from "lucide-react"
import { Calendar } from "./ui/calendar"

interface BookingCheckoutProps {
  appointment: {
    id: number
    title: string
    price: string
    image: string
    description: string
  }
  quantity: number
  onBack: () => void
}

export function BookingCheckout({ appointment, quantity, onBack }: BookingCheckoutProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined)
  const [selectedTime, setSelectedTime] = useState("")
  const [paymentMethod, setPaymentMethod] = useState("")
  const [isBooked, setIsBooked] = useState(false)

  // Parse price (remove "RWF" and convert to number)
  const pricePerPerson = Number.parseInt(appointment.price.replace(/[^0-9]/g, ""))
  const totalPrice = pricePerPerson * quantity

  // Generate next 7 days
//   const dates = Array.from({ length: 7 }, (_, i) => {
//     const date = new Date()
//     date.setDate(date.getDate() + i)
//     return {
//       value: date.toISOString().split("T")[0],
//       label: date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }),
//     }
//   })

  // Available time slots
  const timeSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"]

  const handleBooking = () => {
    if (selectedDate && selectedTime && paymentMethod) {
      setIsBooked(true)
    }
  }

  if (isBooked) {
    return (
      <div className="mb-8">
        <Card className="p-8 text-center shadow-lg">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
            <CheckCircle2 className="h-10 w-10 text-green-600" />
          </div>
          <h2 className="font-serif text-2xl font-bold mb-2">Booking Confirmed!</h2>
          <p className="text-muted-foreground mb-6">
            Your appointment has been successfully booked. You will receive a confirmation email shortly.
          </p>
          <div className="space-y-2 text-left bg-muted/50 p-4 rounded-lg mb-6">
            <p>
              <strong>Appointment:</strong> {appointment.title}
            </p>
            <p>
              <strong>Date:</strong>{" "}
              {selectedDate?.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
            </p>
            <p>
              <strong>Time:</strong> {selectedTime}
            </p>
            <p>
              <strong>Number of People:</strong> {quantity}
            </p>
            <p>
              <strong>Total Amount:</strong> {totalPrice.toLocaleString()} RWF
            </p>
          </div>
          <Button onClick={onBack} className="w-full">
            Back to Clinic
          </Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="mb-8">
      {/* Back Button */}
      <Button variant="ghost" onClick={onBack} className="mb-4 -ml-2">
        <CalendarIcon className="mr-2 h-5 w-5" />
        Back
      </Button>

      <h2 className="font-serif text-2xl font-bold mb-6 sm:text-3xl">Booking Details</h2>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column - Booking Summary */}
        <div className="lg:col-span-1">
          <Card className="p-6 shadow-md sticky top-4">
            <div className="aspect-square w-full overflow-hidden rounded-lg bg-muted mb-4">
              <img
                src={appointment.image || "/placeholder.svg"}
                alt={appointment.title}
                className="h-full w-full object-cover"
              />
            </div>
            <h3 className="font-serif text-xl font-bold mb-2">{appointment.title}</h3>
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{appointment.description}</p>

            <div className="space-y-3 border-t pt-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span>Number of People</span>
                </div>
                <span className="font-semibold">{quantity}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <DollarSign className="h-4 w-4" />
                  <span>Price per Person</span>
                </div>
                <span className="font-semibold">{pricePerPerson.toLocaleString()} RWF</span>
              </div>
              <div className="flex items-center justify-between border-t pt-3">
                <span className="font-semibold">Total Price</span>
                <span className="text-xl font-bold text-primary">{totalPrice.toLocaleString()} RWF</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column - Date, Time & Payment */}
        <div className="lg:col-span-2 space-y-6">
          {/* Date Selection */}
          <Card className="p-6 shadow-md">
            <div className="flex items-center gap-2 mb-4">
              <CalendarIcon className="h-5 w-5 text-primary" />
              <h3 className="font-semibold text-lg">Select Date</h3>
            </div>
            <div className="flex justify-center">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                className="rounded-md border"
              />
            </div>
          </Card>

          {/* Time Selection */}
          <Card className="p-6 shadow-md">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="h-5 w-5 text-primary" />
              <h3 className="font-semibold text-lg">Select Time</h3>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {timeSlots.map((time) => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`rounded-lg border-2 p-3 text-center transition-all ${
                    selectedTime === time
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border hover:border-primary"
                  }`}
                >
                  <p className="text-sm font-medium">{time}</p>
                </button>
              ))}
            </div>
          </Card>

          {/* Payment Method */}
          <Card className="p-6 shadow-md">
            <div className="flex items-center gap-2 mb-4">
              <CreditCard className="h-5 w-5 text-primary" />
              <h3 className="font-semibold text-lg">Payment Method</h3>
            </div>
            <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
              <div className="space-y-3">
                <div
                  className={`flex items-center space-x-3 rounded-lg border-2 p-4 cursor-pointer transition-all ${
                    paymentMethod === "card" ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                  }`}
                  onClick={() => setPaymentMethod("card")}
                >
                  <RadioGroupItem value="card" id="card" />
                  <Label htmlFor="card" className="flex items-center gap-3 cursor-pointer flex-1">
                    <CreditCard className="h-5 w-5 text-muted-foreground" />
                    <span className="font-medium">Credit/Debit Card</span>
                  </Label>
                </div>

                <div
                  className={`flex items-center space-x-3 rounded-lg border-2 p-4 cursor-pointer transition-all ${
                    paymentMethod === "mobile" ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                  }`}
                  onClick={() => setPaymentMethod("mobile")}
                >
                  <RadioGroupItem value="mobile" id="mobile" />
                  <Label htmlFor="mobile" className="flex items-center gap-3 cursor-pointer flex-1">
                    <Wallet className="h-5 w-5 text-muted-foreground" />
                    <span className="font-medium">Mobile Money</span>
                  </Label>
                </div>

                <div
                  className={`flex items-center space-x-3 rounded-lg border-2 p-4 cursor-pointer transition-all ${
                    paymentMethod === "insurance"
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                  onClick={() => setPaymentMethod("insurance")}
                >
                  <RadioGroupItem value="insurance" id="insurance" />
                  <Label htmlFor="insurance" className="flex items-center gap-3 cursor-pointer flex-1">
                    <Building2 className="h-5 w-5 text-muted-foreground" />
                    <span className="font-medium">Insurance</span>
                  </Label>
                </div>
              </div>
            </RadioGroup>
          </Card>

          {/* Book Button */}
          <Button
            size="lg"
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg"
            onClick={handleBooking}
            disabled={!selectedDate || !selectedTime || !paymentMethod}
          >
            Confirm Booking
          </Button>
        </div>
      </div>
    </div>
  )
}
