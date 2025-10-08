import { Badge } from "../components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { MapPin } from "lucide-react";
import { ReviewsSection } from "./reviews-section";
import { AppointmentsSection } from "../components/appointments-section";
import img from "../assets/medical_logo.png"

export function ClinicProfile() {
  return (
    <div className="w-[100%] px-4 py-8 sm:px-2 lg:px-8">
      <div className="mb-12 flex flex-col items-center text-center">
        {/* Clinic Image - Rounded Circle */}
        <Avatar className="h-32 w-32 sm:h-40 sm:w-40">
          <AvatarImage src={img} alt="Clinic" />
          <AvatarFallback className="bg-primary text-3xl text-primary-foreground sm:text-4xl">HC</AvatarFallback>
        </Avatar>

        {/* Clinic Name */}
        <h1 className="mt-6 font-serif text-3xl font-bold text-foreground sm:text-4xl">HealthCare Plus Clinic</h1>

        {/* Location */}
        <div className="mt-3 flex items-center gap-2">
          <MapPin className="h-5 w-5 text-muted-foreground" />
          <span className="text-base text-muted-foreground">Kigali, Rwanda</span>
        </div>

        {/* Online/Offline Status Banner */}
        <Badge className="mt-4 bg-green-500 px-8 py-1.5 text-sm font-medium text-white hover:bg-green-600">
          Online Now
        </Badge>

        {/* Bio */}
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
          HealthCare Plus Clinic has been serving the community for over 15 years, providing exceptional medical care
          with a patient-first approach. Our team of experienced healthcare professionals is dedicated to your wellbeing
          and committed to delivering personalized treatment plans.
        </p>
      </div>
      {/* </CHANGE> */}

      {/* Reviews Section with Slider */}
      <ReviewsSection />

      {/* Appointments Section with Search */}
      <AppointmentsSection />
    </div>
  )
}