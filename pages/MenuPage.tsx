import React, { useState } from 'react';
import MenuGrid from '../components/MenuGrid';
import { MENU_ITEMS } from '../constants';

const MenuPage: React.FC = () => {
  const categories = ['All', ...Array.from(new Set(MENU_ITEMS.map(item => item.category)))];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = activeCategory === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div className="pt-24 pb-20 min-h-screen bg-stone-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark mb-4">Our Menu</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            From sizzling Tandoori specialties to traditional Rosh, explore the authentic flavors of Baluchistan.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-brand-orange text-white shadow-lg transform scale-105'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <MenuGrid items={filteredItems} />

        <div className="mt-16 bg-brand-dark text-white rounded-2xl p-8 md:p-12 text-center relative overflow-hidden">
           <div className="relative z-10">
             <h3 className="text-2xl font-bold mb-4">Can't decide what to eat?</h3>
             <p className="text-gray-300 mb-6">Ask our AI Chef Assistant for a personalized recommendation based on your mood!</p>
           </div>
           {/* Decorative elements */}
           <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
           <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-orange rounded-full mix-blend-multiply filter blur-3xl opacity-20 translate-y-1/2 -translate-x-1/2"></div>
        </div>
      </div>
    </div>
  );
};

export default MenuPage;