import { Navigation, Phone, Mail, Clock, Calendar } from 'lucide-react';
import { SPA_INFO } from '../data/spaData';
import { BusinessInfo } from '../types';

interface LocationContactSectionProps {
  onDirectionsClick: () => void;
  onBookAppointmentClick: () => void;
  onCallClick: () => void;
  onWhatsAppClick: () => void;
  businessInfo?: BusinessInfo;
}

export function LocationContactSection({
  onDirectionsClick,
  onBookAppointmentClick,
  onCallClick,
  onWhatsAppClick,
  businessInfo
}: LocationContactSectionProps) {
  const name = businessInfo?.businessName || SPA_INFO.name;
  const locationLabel = businessInfo ? `${businessInfo.addressLine}, ${businessInfo.area}, ${businessInfo.city}` : SPA_INFO.locationShort;
  const phone = businessInfo?.phone || SPA_INFO.phone;
  const whatsappFormatted = businessInfo?.whatsappFormatted || SPA_INFO.whatsappFormatted;
  const email = businessInfo?.email || SPA_INFO.email;
  const status = businessInfo?.displayStatus || SPA_INFO.status;

  return (
    <section id="section-location" className="px-4 py-5 pb-8 bg-white">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Left Card: Our Location */}
        <div>
          <h2 className="text-lg font-bold text-gray-900 tracking-tight mb-3">
            Our Location
          </h2>

          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden p-3.5 shadow-xs">
            {/* Embedded Google Map (real map helps local SEO and visitors) */}
            <div className="relative h-56 w-full rounded-xl overflow-hidden bg-gray-100 border border-gray-200/80">
              <iframe
                title="Google Map: Euro Spa Center, 73 Road No. 6, Banani, Dhaka"
                src="https://maps.google.com/maps?q=Euro+Spa+Center,+73+Road+No.+6,+Banani,+Dhaka+1213&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <address className="not-italic mt-3 text-xs sm:text-sm text-gray-700">
              <span className="font-bold text-gray-900">{name}</span>
              <br />
              {locationLabel}
            </address>

            {/* Get Directions Button */}
            <button
              id="btn-get-directions-bottom"
              onClick={onDirectionsClick}
              className="mt-3.5 w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md shadow-blue-100"
            >
              <Navigation className="w-4 h-4 fill-current" />
              <span>Get Directions</span>
            </button>
          </div>
        </div>

        {/* Right Card: Contact Us */}
        <div>
          <h2 className="text-lg font-bold text-gray-900 tracking-tight mb-3">
            Contact Us
          </h2>

          <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-xs flex flex-col justify-between h-[calc(100%-2.25rem)]">
            <div className="space-y-3 pt-0.5">

              {/* Phone */}
              <button
                onClick={onCallClick}
                className="w-full flex items-center gap-3 text-gray-700 hover:text-gray-900 text-left cursor-pointer group"
              >
                <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center shrink-0 group-hover:bg-gray-200 transition-colors">
                  <Phone className="w-3.5 h-3.5 text-gray-700" />
                </div>

                <span className="text-xs sm:text-sm font-medium font-mono">
                  {phone}
                </span>
              </button>

              {/* WhatsApp */}
              <button
                onClick={onWhatsAppClick}
                className="w-full flex items-center gap-3 text-gray-700 hover:text-green-700 text-left cursor-pointer group"
              >
                <div className="w-7 h-7 rounded-full bg-green-50 flex items-center justify-center shrink-0 group-hover:bg-green-100 transition-colors">
                  <svg
                    className="w-3.5 h-3.5 text-green-600 fill-current"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2z" />
                  </svg>
                </div>

                <span className="text-xs sm:text-sm font-medium text-green-700 font-mono">
                  {whatsappFormatted}
                </span>
              </button>

              {/* Email */}
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-3 text-gray-700 hover:text-gray-900 group"
              >
                <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center shrink-0 group-hover:bg-gray-200 transition-colors">
                  <Mail className="w-3.5 h-3.5 text-gray-700" />
                </div>

                <span className="text-xs sm:text-sm font-medium">
                  {email}
                </span>
              </a>

              {/* Hours */}
              <div className="flex items-center gap-3 text-gray-700">
                <div className="w-7 h-7 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                  <Clock className="w-3.5 h-3.5 text-blue-600" />
                </div>

                <span className="text-xs sm:text-sm font-medium">
                  {status}
                </span>
              </div>
            </div>

            {/* Book Appointment Button */}
            <button
              id="btn-book-appointment-bottom"
              onClick={onBookAppointmentClick}
              className="mt-4 w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md shadow-blue-100"
            >
              <Calendar className="w-4 h-4 fill-current" />
              <span>Book Appointment</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
