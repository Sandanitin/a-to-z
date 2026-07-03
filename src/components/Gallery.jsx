import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiZoomIn } from 'react-icons/hi';

export default function Gallery() {
  const [selectedImg, setSelectedImg] = useState(null);

  const images = [
    {
      url: 'https://images.unsplash.com/photo-1595228702420-b3740f7f9761?auto=format&fit=crop&w=800&q=80',
      title: 'Pest Control Disinfection',
      category: 'Pest Control',
    },
    {
      url: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=800&q=80',
      title: 'Deep House Cleaning',
      category: 'Home Cleaning',
    },
    {
      url: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80',
      title: 'Commercial Office Janitors',
      category: 'Commercial',
    },
    {
      url: 'https://images.unsplash.com/photo-1608615600464-66002460a4fb?auto=format&fit=crop&w=800&q=80',
      title: 'Medical Grade Sanitization',
      category: 'Sanitization',
    },
    {
      url: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=800&q=80',
      title: 'High-Polish Marble Buffing',
      category: 'Commercial',
    },
    {
      url: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=800&q=80',
      title: 'Premium Vacuum Sweeping',
      category: 'Home Cleaning',
    },
  ];

  return (
    <section id="gallery" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-accent uppercase tracking-widest block mb-2">
            Showcase
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-secondary tracking-tight">
            Our Work Gallery
          </h2>
          <p className="text-gray-500 mt-4 text-base sm:text-lg">
            Real action shots of our professional crews delivering spotless and sanitary environments.
          </p>
          <div className="h-1 w-20 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Masonry-like Grid */}
        <div className="columns-1 sm:columns-2 md:columns-3 gap-6 space-y-6">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              onClick={() => setSelectedImg(img)}
              className="relative overflow-hidden rounded-2xl shadow-premium cursor-pointer group break-inside-avoid"
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full object-cover transform transition-transform duration-[600ms] group-hover:scale-110"
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-secondary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <div className="absolute top-4 right-4 bg-primary text-secondary p-2 rounded-full shadow-lg">
                  <HiZoomIn className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-primary uppercase tracking-widest">
                  {img.category}
                </span>
                <h4 className="text-lg font-bold text-white mt-1">
                  {img.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImg(null)}
            className="fixed inset-0 bg-secondary-dark/95 z-[9999] flex items-center justify-center p-4 cursor-pointer"
          >
            <button
              onClick={() => setSelectedImg(null)}
              className="absolute top-6 right-6 text-white hover:text-primary transition-colors p-2"
            >
              <HiX className="w-8 h-8" />
            </button>
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-4xl max-h-[85vh] overflow-hidden rounded-2xl bg-white p-2"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImg.url}
                alt={selectedImg.title}
                className="max-w-full max-h-[75vh] object-contain rounded-lg"
              />
              <div className="p-4 bg-white text-left">
                <span className="text-xs font-bold text-accent uppercase tracking-widest">
                  {selectedImg.category}
                </span>
                <h3 className="text-xl font-bold text-secondary mt-1">
                  {selectedImg.title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
