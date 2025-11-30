import React from 'react';
import ReservationForm from '../components/ReservationForm';
import { RESTAURANT_INFO } from '../constants';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';

const ContactPage: React.FC = () => {
  return (
    <div className="pt-24 pb-20 min-h-screen bg-stone-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark mb-4">Contact Us</h1>
          <p className="text-gray-600">We'd love to hear from you. Visit us or book a table online.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info & Map */}
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-100 flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-orange-100 text-brand-orange rounded-full flex items-center justify-center mb-4">
                  <MapPin size={24} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Address</h3>
                <p className="text-sm text-gray-500">{RESTAURANT_INFO.address}</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-100 flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-orange-100 text-brand-orange rounded-full flex items-center justify-center mb-4">
                  <Phone size={24} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Phone</h3>
                <p className="text-sm text-gray-500">{RESTAURANT_INFO.phone}</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-100 flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-orange-100 text-brand-orange rounded-full flex items-center justify-center mb-4">
                  <Clock size={24} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Hours</h3>
                <p className="text-sm text-gray-500">{RESTAURANT_INFO.hours}</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-100 flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-orange-100 text-brand-orange rounded-full flex items-center justify-center mb-4">
                  <Mail size={24} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Email</h3>
                <p className="text-sm text-gray-500">info@usmaniaquetta.com</p>
              </div>
            </div>

            {/* Map Embed */}
            <div className="bg-white p-2 rounded-xl shadow-md h-[400px]">
              <iframe 
                src={RESTAURANT_INFO.mapUrl}
                width="100%" 
                height="100%" 
                style={{ border: 0, borderRadius: '0.5rem' }} 
                allowFullScreen={true} 
                loading="lazy" 
                title="Google Maps"
              ></iframe>
            </div>
          </div>

          {/* Reservation Form */}
          <div>
             <ReservationForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;