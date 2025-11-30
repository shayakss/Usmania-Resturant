import React from 'react';
import { MenuItem } from '../types';
import { Star } from 'lucide-react';
import { motion } from 'framer-motion';

interface MenuGridProps {
  items: MenuItem[];
  limit?: number;
}

const MenuGrid: React.FC<MenuGridProps> = ({ items, limit }) => {
  const displayItems = limit ? items.slice(0, limit) : items;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {displayItems.map((item, index) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-2xl transition-shadow duration-300 border border-stone-100"
        >
          <div className="relative h-64 overflow-hidden">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              loading="lazy"
            />
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center shadow-sm">
              <Star size={14} className="text-gold-500 fill-current mr-1" />
              <span className="text-xs font-bold text-gray-800">{item.rating}</span>
            </div>
            {item.featured && (
              <div className="absolute top-4 left-4 bg-brand-orange text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Signature
              </div>
            )}
          </div>
          <div className="p-6">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-xl font-bold font-serif text-gray-900">{item.name}</h3>
              <span className="text-gold-600 font-bold whitespace-nowrap">{item.price}</span>
            </div>
            <p className="text-gray-500 text-sm mb-4 line-clamp-2">{item.description}</p>
            <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
              <span className="text-xs font-semibold text-gray-400 uppercase">{item.category}</span>
              <button className="text-brand-orange text-sm font-semibold hover:text-orange-800 transition-colors">
                Order Now
              </button>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default MenuGrid;