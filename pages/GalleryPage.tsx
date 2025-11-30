
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GALLERY_ITEMS } from '../constants';
import { Filter } from 'lucide-react';

const GalleryPage: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Interior', 'Food', 'Events', 'Exterior'];

  const filteredImages = filter === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === filter);

  return (
    <div className="pt-24 pb-20 min-h-screen bg-stone-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">Our Gallery</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
                Explore the ambiance, our signature dishes, and the moments we've celebrated together.
            </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
            <div className="flex items-center text-gray-400 mr-2 md:hidden">
                <Filter size={18} />
            </div>
            {categories.map(cat => (
                <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 border ${
                        filter === cat 
                        ? 'bg-brand-orange text-white border-brand-orange shadow-lg transform scale-105' 
                        : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-100 hover:border-gray-300'
                    }`}
                >
                    {cat}
                </button>
            ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode='popLayout'>
                {filteredImages.map((item) => (
                    <motion.div
                        layout
                        key={item.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ 
                            layout: { duration: 0.4, type: "spring", damping: 25, stiffness: 200 },
                            opacity: { duration: 0.3 },
                            scale: { duration: 0.3 }
                        }}
                        className="relative group overflow-hidden rounded-xl shadow-md cursor-pointer aspect-[4/3] bg-gray-200"
                    >
                        <img 
                            src={item.image} 
                            alt={item.caption} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                            loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                            <span className="text-gold-500 text-xs font-bold uppercase tracking-wider mb-1">{item.category}</span>
                            <p className="text-white font-bold text-lg">{item.caption}</p>
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>
        </motion.div>
        
        {filteredImages.length === 0 && (
            <div className="text-center py-20 text-gray-500">
                <p>No images found in this category.</p>
            </div>
        )}
      </div>
    </div>
  );
};
export default GalleryPage;