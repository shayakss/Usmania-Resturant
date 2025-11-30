import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [imageError, setImageError] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'About', path: '/about' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-brand-dark/95 backdrop-blur-md shadow-lg py-2' : 'bg-transparent py-4 md:py-6'
        }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center text-white">
        {/* Logo Section */}
        <Link to="/" className="flex items-center gap-3 group">
          <img
            src="/logo.png"
            alt="Usmania Restaurant"
            className={`object-contain transition-all duration-300 ${scrolled ? 'h-14 md:h-16' : 'h-20 md:h-24'
              } group-hover:scale-105`}
            onError={() => setImageError(true)}
          />
          <div className="flex flex-col">
            <span className={`font-serif font-bold tracking-wide leading-tight text-gold-500 transition-all duration-300 ${scrolled ? 'text-xl md:text-2xl' : 'text-2xl md:text-3xl'
              }`}>
              Usmania Restaurant
            </span>
            <span className="text-xs text-white uppercase tracking-[0.2em] font-medium">
              Premium Pakistani Dining
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-sm font-medium uppercase tracking-wider hover:text-gold-500 transition-colors ${location.pathname === link.path ? 'text-gold-500' : 'text-gray-200'
                }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            className="bg-gold-500 hover:bg-gold-600 text-brand-dark font-bold py-2 px-6 rounded-full transition-colors duration-300 flex items-center space-x-2"
          >
            <Phone size={16} />
            <span>Book a Table</span>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white hover:text-gold-500 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-brand-dark border-t border-gray-800"
          >
            <div className="flex flex-col p-4 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-white hover:text-gold-500 font-medium py-2"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/contact"
                className="bg-gold-500 text-brand-dark font-bold py-3 text-center rounded-lg"
              >
                Book a Table
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;