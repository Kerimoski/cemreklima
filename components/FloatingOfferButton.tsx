'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { HiOutlineSparkles, HiOutlineArrowRight } from 'react-icons/hi2';

const FloatingOfferButton = () => {
  return (
    <Link href="/contact">
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="fixed right-3 bottom-28 md:right-6 md:bottom-32 z-40 group cursor-pointer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Ana Buton */}
        <motion.div
          animate={{
            boxShadow: [
              '0 0 20px rgba(239, 68, 68, 0.3)',
              '0 0 40px rgba(239, 68, 68, 0.6)',
              '0 0 20px rgba(239, 68, 68, 0.3)',
            ],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="relative bg-gradient-to-r from-red-500 via-orange-500 to-red-500 bg-[length:200%_100%] text-white px-3 py-2 md:px-6 md:py-4 rounded-xl md:rounded-2xl shadow-2xl overflow-hidden"
        >
          {/* Animasyonlu Gradient Arka Plan */}
          <motion.div
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute inset-0 bg-gradient-to-r from-red-500 via-orange-500 to-red-500 bg-[length:200%_100%]"
            style={{ backgroundSize: '200% 100%' }}
          />

          {/* Parıltı Efekti */}
          <motion.div
            animate={{
              x: ['-100%', '200%'],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 1,
              ease: 'easeInOut',
            }}
            className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12"
          />

          {/* İçerik */}
          <div className="relative flex items-center gap-1.5 md:gap-3">
            {/* İkon */}
            <motion.div
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
              <HiOutlineSparkles className="w-4 h-4 md:w-6 md:h-6 text-white" />
            </motion.div>

            {/* Yazı */}
            <div className="flex flex-col items-start">
              <span className="text-[10px] md:text-xs font-medium opacity-90">ÜCRETSİZ</span>
              <span className="text-sm md:text-lg font-bold leading-tight">Teklif Al</span>
            </div>

            {/* Ok İkonu */}
            <motion.div
              animate={{
                x: [0, 5, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <HiOutlineArrowRight className="w-4 h-4 md:w-5 md:h-5 text-white" />
            </motion.div>
          </div>

          {/* Pulse Efekti */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 0, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute inset-0 border-2 md:border-4 border-white rounded-xl md:rounded-2xl"
          />
        </motion.div>

        {/* Bilgi Balonu (Hover'da) - Sadece Desktop */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileHover={{ opacity: 1, x: 0 }}
          className="hidden md:block absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-gray-800 px-4 py-2 rounded-lg shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
        >
          <div className="text-sm font-semibold">📞 Hemen Ücretsiz Teklif Alın!</div>
          <div className="text-xs text-gray-600 mt-1">24 Saat İçinde Dönüş Garantisi</div>
          
          {/* Ok İşareti */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full">
            <div className="w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-l-8 border-l-white"></div>
          </div>
        </motion.div>
      </motion.div>
    </Link>
  );
};

export default FloatingOfferButton;

