import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { RESTAURANT_INFO } from '../constants';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat bg-fixed"
        style={{ backgroundImage: 'url("/food-showcase.jpg")' }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/60 to-brand-dark/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-gold-500 font-medium tracking-[0.2em] uppercase mb-4 text-sm md:text-base">
            Welcome to Quetta's Finest
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 leading-tight drop-shadow-lg">
            Usmania <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-600">
              Restaurant
            </span>
          </h1>
          <p className="text-gray-200 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light drop-shadow-md">
            {RESTAURANT_INFO.tagline} Experience the authentic taste of tradition in every bite.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link
              to="/menu"
              className="px-8 py-4 bg-transparent border-2 border-gold-500 text-gold-500 font-bold uppercase tracking-wider hover:bg-gold-500 hover:text-brand-dark transition-all duration-300 rounded-sm w-full sm:w-auto"
            >
              View Menu
            </Link>
            <Link
              to="/contact"
              className="px-8 py-4 bg-brand-orange text-white font-bold uppercase tracking-wider hover:bg-orange-700 transition-all duration-300 rounded-sm w-full sm:w-auto flex items-center justify-center gap-2"
            >
              Book a Table <ArrowRight size={20} />
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-gold-500 to-transparent"></div>
      </motion.div>
    </div>
  );
};

export default Hero;