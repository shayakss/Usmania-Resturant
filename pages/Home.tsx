import React from 'react';
import Hero from '../components/Hero';
import MenuGrid from '../components/MenuGrid';
import { MENU_ITEMS, REVIEWS, FAQS } from '../constants';
import { Link } from 'react-router-dom';
import PopularTimes from '../components/PopularTimes';
import ReservationForm from '../components/ReservationForm';
import { Star, Quote, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

const Home: React.FC = () => {
  const featuredItems = MENU_ITEMS.filter(item => item.featured);

  return (
    <div className="bg-stone-50">
      <Hero />

      {/* Intro Section */}
      <section className="py-20 container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-6">
          A Taste of <span className="text-brand-orange">Quetta's Heritage</span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed mb-10">
          Located on Khojak Road, Usmania Restaurant is a landmark of culinary excellence.
          Known for our legendary Mutton Rosh and family-friendly atmosphere,
          we invite you to experience dining at its finest.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {['Authentic Taste', 'Halal Certified', 'Family Hall', 'Premium Service'].map((feature) => (
            <div key={feature} className="p-4 bg-white rounded-lg shadow-sm border border-stone-100">
              <span className="font-semibold text-gray-800">{feature}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Menu */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-brand-orange font-bold uppercase tracking-wider text-sm">Our Specialties</span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mt-2">Chef's Recommendations</h2>
            </div>
            <Link to="/menu" className="hidden md:flex items-center text-gold-600 font-bold hover:text-gold-700">
              View All Menu <ChevronDown className="rotate-270 ml-1" />
            </Link>
          </div>
          <MenuGrid items={featuredItems} />
          <div className="mt-12 text-center md:hidden">
            <Link to="/menu" className="px-6 py-3 bg-brand-dark text-white rounded-lg font-bold">View Full Menu</Link>
          </div>
        </div>
      </section>

      {/* Info & Reservation Grid */}
      <section className="py-20 bg-stone-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-8">
              <PopularTimes />

              {/* Reviews Preview */}
              <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold">What People Say</h3>
                  <div className="flex items-center text-gold-500">
                    <Star fill="currentColor" />
                    <span className="ml-1 font-bold text-gray-900">4.1</span>
                    <span className="text-gray-400 text-sm ml-1">(2.7k+)</span>
                  </div>
                </div>
                <div className="space-y-6">
                  {REVIEWS.slice(0, 2).map(review => (
                    <div key={review.id} className="border-b border-gray-100 last:border-0 pb-4 last:pb-0">
                      <div className="flex text-gold-500 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={14} fill={i < review.rating ? "currentColor" : "none"} className={i < review.rating ? "" : "text-gray-300"} />
                        ))}
                      </div>
                      <p className="text-gray-600 italic text-sm mb-2">"{review.text}"</p>
                      <p className="text-xs font-bold text-gray-400">- {review.author}</p>
                    </div>
                  ))}
                </div>
                <Link to="/reviews" className="block text-center mt-6 text-brand-orange font-semibold text-sm">Read All Reviews</Link>
              </div>
            </div>

            <div className="lg:sticky lg:top-24">
              <ReservationForm />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-serif font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {FAQS.slice(0, 4).map((faq, idx) => (
              <details key={idx} className="group bg-stone-50 rounded-lg open:bg-white open:shadow-md transition-all duration-300">
                <summary className="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-800">
                  <span>{faq.question}</span>
                  <span className="transition group-open:rotate-180">
                    <ChevronDown />
                  </span>
                </summary>
                <div className="text-gray-600 mt-0 px-4 pb-4">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;