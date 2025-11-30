import React, { useState } from 'react';
import { Calendar, User, Clock, MessageSquare, CheckCircle, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

const ReservationForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    guests: '2',
    date: '',
    time: '',
    notes: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    
    // Construct WhatsApp Message
    const text = `*New Reservation Request*%0A%0AName: ${formData.name}%0APhone: ${formData.phone}%0AGuests: ${formData.guests}%0ADate: ${formData.date}%0ATime: ${formData.time}%0ANotes: ${formData.notes}`;
    const whatsappUrl = `https://wa.me/923000000000?text=${text}`; // Replace with actual number
    
    // Small delay to show success UI then redirect
    setTimeout(() => {
        window.open(whatsappUrl, '_blank');
        setSubmitted(false);
    }, 2000);
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-xl border-t-4 border-gold-500">
      <div className="mb-8 text-center">
        <h3 className="text-2xl font-serif font-bold text-gray-900">Book A Table</h3>
        <p className="text-gray-500 text-sm mt-2">Reserve your spot for an unforgettable dining experience.</p>
      </div>

      {submitted ? (
        <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-10 space-y-4 text-center"
        >
            <CheckCircle className="text-green-500 w-16 h-16" />
            <h4 className="text-xl font-bold text-gray-900">Request Sent!</h4>
            <p className="text-gray-500">Redirecting to WhatsApp to confirm details...</p>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <User size={16} className="text-gold-600"/> Name
                </label>
                <input
                required
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-gold-500 focus:ring-2 focus:ring-gold-200 outline-none transition-all"
                placeholder="Your full name"
                />
            </div>
            <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <Phone size={16} className="text-gold-600"/> Phone
                </label>
                <input
                required
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-gold-500 focus:ring-2 focus:ring-gold-200 outline-none transition-all"
                placeholder="0300-1234567"
                />
            </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                     Guests
                </label>
                <select
                name="guests"
                value={formData.guests}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-gold-500 outline-none"
                >
                {[1, 2, 3, 4, 5, 6, 7, 8, '10+'].map(num => (
                    <option key={num} value={num}>{num} People</option>
                ))}
                </select>
            </div>
            <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <Calendar size={16} className="text-gold-600"/> Date
                </label>
                <input
                required
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-gold-500 outline-none"
                />
            </div>
            <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <Clock size={16} className="text-gold-600"/> Time
                </label>
                <input
                required
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-gold-500 outline-none"
                />
            </div>
            </div>

            <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <MessageSquare size={16} className="text-gold-600"/> Special Requests
            </label>
            <textarea
                name="notes"
                rows={3}
                value={formData.notes}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-gold-500 outline-none"
                placeholder="Birthday, anniversary, high chair needed?"
            ></textarea>
            </div>

            <button
            type="submit"
            className="w-full bg-brand-orange hover:bg-orange-700 text-white font-bold py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 uppercase tracking-wider"
            >
            Confirm Reservation
            </button>
        </form>
      )}
    </div>
  );
};

export default ReservationForm;