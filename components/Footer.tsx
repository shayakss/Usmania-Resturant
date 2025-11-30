import React from 'react';
import { Facebook, Instagram, Twitter, MapPin, Phone, Clock } from 'lucide-react';
import { RESTAURANT_INFO } from '../constants';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <h2 className="text-3xl font-serif font-bold text-white mb-4">
              Usmania <span className="text-gold-500">.</span>
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              {RESTAURANT_INFO.tagline} We bring the true essence of Pakistani hospitality to your table.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-gold-500">Quick Links</h3>
            <ul className="space-y-3 text-gray-300">
              <li><Link to="/menu" className="hover:text-white transition-colors">Full Menu</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">Our Story</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">Photo Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Reservations</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-2">
            <h3 className="text-lg font-bold mb-6 text-gold-500">Contact Us</h3>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-start gap-3">
                <MapPin className="text-brand-orange mt-1 flex-shrink-0" size={18} />
                <span>{RESTAURANT_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-brand-orange flex-shrink-0" size={18} />
                <span>{RESTAURANT_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="text-brand-orange flex-shrink-0" size={18} />
                <span>{RESTAURANT_INFO.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Usmania Restaurant Quetta. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;