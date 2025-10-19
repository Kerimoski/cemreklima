'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HiOutlineXMark,
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
  HiOutlineSparkles,
} from 'react-icons/hi2';

export default function WorksPage() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  // Gerçek fotoğraflar public/images klasöründen
  const imageFiles = [
    'WhatsApp Image 2025-10-15 at 11.59.10.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.11.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.12.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.13 (1).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.13.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.14 (1).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.14.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.15.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.16.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.17.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.18 (1).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.18.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.19 (1).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.19.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.20.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.21.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.22 (1).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.22.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.23 (1).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.23.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.24.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.25.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.26 (1).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.26.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.27 (1).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.27.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.28 (1).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.28 (2).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.28.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.29 (1).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.29 (2).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.29 (3).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.29.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.30 (1).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.30 (2).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.30 (3).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.30.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.31 (1).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.31 (2).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.31 (3).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.31.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.32 (1).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.32 (2).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.32 (3).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.32.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.33 (1).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.33 (2).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.33.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.34 (1).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.34 (2).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.34 (3).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.34.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.35 (1).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.35 (2).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.35 (3).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.35 (4).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.35.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.36.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.37 (1).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.37 (2).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.37.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.38 (1).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.38 (2).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.38 (3).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.38 (4).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.38.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.39 (1).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.39 (2).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.39.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.40 (1).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.40 (2).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.40 (3).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.40.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.41 (1).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.41 (2).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.41.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.42 (1).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.42 (2).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.42.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.43 (1).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.43 (2).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.43.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.44 (1).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.44.jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.45 (1).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.45 (2).jpeg',
    'WhatsApp Image 2025-10-15 at 11.59.45.jpeg',
  ];

  const works = imageFiles.map((filename, i) => ({
    id: i + 1,
    image: `/images/${filename}`,
    title: `Proje ${i + 1}`,
    location: 'İzmir',
  }));

  const openLightbox = (index: number) => {
    setSelectedImage(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % works.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? works.length - 1 : selectedImage - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20 md:pt-24">
      {/* Hero Section */}
      <div className="relative min-h-[40vh] sm:min-h-[50vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-accent-900">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute top-20 right-20 w-72 h-72 bg-accent-500/20 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.div
            className="absolute bottom-20 left-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.5, 0.3, 0.5],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-12 sm:py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-lg border border-white/20 rounded-full px-6 py-2 mb-8"
            >
              <HiOutlineSparkles className="w-5 h-5 text-accent-400" />
              <span className="text-white font-medium">Profesyonel İşlerimiz</span>
            </motion.div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 px-4">
              Çalışmalarımız
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-200 max-w-3xl mx-auto px-4">
              Tamamladığımız projelerden bazıları. Her bir projede kalite ve mükemmellik için çalışıyoruz.
            </p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-8 flex flex-wrap justify-center gap-4 sm:gap-8 text-white px-4"
            >
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-accent-400">87</div>
                <div className="text-xs sm:text-sm text-gray-300 mt-1">Tamamlanan Proje</div>
              </div>
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-accent-400">5000+</div>
                <div className="text-xs sm:text-sm text-gray-300 mt-1">Mutlu Müşteri</div>
              </div>
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-accent-400">15+</div>
                <div className="text-xs sm:text-sm text-gray-300 mt-1">Yıllık Deneyim</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>


      {/* Gallery - Pinterest/Masonry Style */}
      <section className="py-8 md:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          {/* Masonry Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-3 sm:gap-4 space-y-3 sm:space-y-4">
            {works.map((work, index) => (
              <motion.div
                key={work.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.03, duration: 0.4 }}
                className="break-inside-avoid mb-3 sm:mb-4"
              >
                <motion.div
                  whileTap={{ scale: 0.98 }}
                  onClick={() => openLightbox(index)}
                  className="relative group cursor-pointer rounded-xl sm:rounded-2xl overflow-hidden shadow-md hover:shadow-xl active:shadow-lg transition-all duration-300"
                >
                  {/* Gerçek Fotoğraf */}
                  <img
                    src={work.image}
                    alt={work.title}
                    className="w-full h-auto object-cover"
                    loading="lazy"
                  />

                  {/* Overlay - Mobilde her zaman görünür, desktop'ta hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 text-white">
                      <h3 className="font-bold text-sm sm:text-base md:text-lg mb-1">{work.title}</h3>
                      <div className="flex items-center justify-between text-xs sm:text-sm">
                        <span className="text-gray-200">Cemre Klima</span>
                        <span className="text-gray-300">{work.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Zoom Icon - Sadece desktop */}
                  <div className="hidden md:flex absolute top-3 right-3 w-10 h-10 bg-white rounded-full items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                    <svg className="w-5 h-5 text-primary-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                    </svg>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10"
            >
              <HiOutlineXMark className="w-6 h-6" />
            </button>

            {/* Image Counter */}
            <div className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-white/10 backdrop-blur-lg rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-white font-semibold text-sm sm:text-base">
              {selectedImage + 1} / {works.length}
            </div>

            {/* Previous Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white/10 active:bg-white/30 md:hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors touch-manipulation"
            >
              <HiOutlineChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Next Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white/10 active:bg-white/30 md:hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors touch-manipulation"
            >
              <HiOutlineChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Image */}
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl max-h-[90vh] w-full px-4 sm:px-0"
            >
              <img
                src={works[selectedImage].image}
                alt={works[selectedImage].title}
                className="w-full h-auto max-h-[70vh] sm:max-h-[80vh] object-contain rounded-lg shadow-2xl"
              />

              {/* Image Info */}
              <div className="mt-4 sm:mt-6 text-center text-white px-4">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-3">{works[selectedImage].title}</h3>
                <div className="flex items-center justify-center gap-3 sm:gap-4 text-xs sm:text-sm text-gray-300">
                  <span className="bg-accent-500 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full font-semibold">
                    Cemre Klima
                  </span>
                  <span className="text-sm sm:text-base md:text-lg">{works[selectedImage].location}</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

