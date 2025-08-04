"use client"

import Link from "next/link"
import { CheckCircle, CalendarCheck, Clock } from "lucide-react" 

export default function Home() {
  return (
    <div className="py-8 space-y-12 relative">
   

     
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start pt-8">
      
        <div className="space-y-6">
          <h1 className="text-4xl font-bold text-[#002b5c]">WELCOME TO CLINIQ</h1>
          <p className="text-lg text-gray-700">
            Your trusted platform for instant doctor appointments. Connect with certified medical professionals from the
            comfort of your home.
          </p>
          <Link
            href="/login"
            className="inline-block bg-[#002b5c] text-white px-8 py-4 rounded-md font-semibold text-lg hover:bg-[#003a7a] transition-colors shadow-md"
          >
            Login to Book Appointments
          </Link>

          <ul className="mt-6 space-y-3 text-gray-700">
            <li className="flex items-center">
              <CheckCircle className="h-5 w-5 text-[#002b5c] mr-2" />
              <span>500+ Verified Doctors</span>
            </li>
            <li className="flex items-center">
              <CalendarCheck className="h-5 w-5 text-[#002b5c] mr-2" />
              <span>Real-time Appointment Booking</span>
            </li>
            <li className="flex items-center">
              <Clock className="h-5 w-5 text-[#002b5c] mr-2" />
              <span>24/7 Availability</span>
            </li>
          </ul>
        </div>

        <div className="p-8 rounded-xl shadow-lg bg-[#e0e6f0]">
          {" "}
         
          <h2 className="text-2xl font-bold text-[#002b5c] mb-6">Why Choose CLINIQ?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h3 className="text-lg font-semibold text-blue-600 mb-1">Trusted by Thousands</h3>
              <p className="text-sm text-gray-700">Over 1 million users have trusted us for their healthcare needs.</p>
            </div>

            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h3 className="text-lg font-semibold text-blue-600 mb-1">Secure & Private</h3>
              <p className="text-sm text-gray-700">All data is encrypted and secured for your peace of mind.</p>
            </div>

            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h3 className="text-lg font-semibold text-blue-600 mb-1">Top Hospitals</h3>
              <p className="text-sm text-gray-700">We partner with India's top hospitals and clinics.</p>
            </div>

            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h3 className="text-lg font-semibold text-blue-600 mb-1">Flexible Scheduling</h3>
              <p className="text-sm text-gray-700">Book slots at your convenience, even on weekends.</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm mt-4">
            <h3 className="text-lg font-semibold text-blue-600 mb-1">One Platform. All Health Solutions.</h3>
            <p className="text-sm text-gray-700">
              From booking appointments to consulting online, MediCare+ simplifies your healthcare journey.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
