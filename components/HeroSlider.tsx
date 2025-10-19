'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  HiOutlineFire, 
  HiOutlineCog8Tooth, 
  HiOutlineAdjustmentsHorizontal, 
  HiOutlineHome, 
  HiOutlineBeaker, 
  HiOutlineWrenchScrewdriver,
  HiOutlineSparkles, 
  HiOutlineCheckCircle, 
  HiOutlineTrophy,
  HiOutlineArrowRight
} from 'react-icons/hi2';

const slides = [
  {
    id: 0,
    type: 'hero',
    title: null,
    image: null,
  },
  {
    id: 1,
    type: 'service',
    title: 'Isı Pompası',
    description: 'Yüksek verimlilik ve enerji tasarrufu sağlayan modern ısı pompası sistemleri',
    icon: HiOutlineFire,
    image: '/hero/ısı%20pompası.jpg',
    features: [
      'Yüksek enerji verimliliği - %400\'e varan verimlilik',
      'Hem ısıtma hem soğutma özelliği',
      'Çevre dostu ve düşük karbon salınımı',
      'Uzun ömürlü ve dayanıklı sistem'
    ],
    color: 'from-red-500 to-orange-600'
  },
  {
    id: 2,
    type: 'service',
    title: 'Sirkülasyon Pompası',
    description: 'Verimli su sirkülasyonu için yüksek performanslı pompalar',
    icon: HiOutlineCog8Tooth,
    image: '/hero/sirkulasyon-pompasi.jpg',
    features: [
      'Enerji tasarruflu EC motor teknolojisi',
      'Sessiz ve titreşimsiz çalışma',
      'Otomatik debi ayarı',
      'Uzun ömürlü ve güvenilir'
    ],
    color: 'from-blue-500 to-cyan-600'
  },
  {
    id: 3,
    type: 'service',
    title: 'Oda Termostatı',
    description: 'Akıllı oda kontrolü ile konfor ve tasarruf bir arada',
    icon: HiOutlineAdjustmentsHorizontal,
    image: '/hero/oda-termostat-1500x844.jpg',
    features: [
      'Programlanabilir sıcaklık kontrolü',
      'Kablosuz ve kablolu seçenekler',
      'Akıllı telefon kontrolü',
      'Haftalık zamanlama özellikleri'
    ],
    color: 'from-purple-500 to-pink-600'
  },
  {
    id: 4,
    type: 'service',
    title: 'Yerden Isıtma',
    description: 'Konforlu ve sağlıklı ısınma için yerden ısıtma sistemleri',
    icon: HiOutlineHome,
    image: '/hero/yerden-isitma-1500x844.jpg',
    features: [
      'Homojen ısı dağılımı',
      'Temiz ve sağlıklı ortam',
      'Enerji tasarrufu',
      'Görünmez sistem, daha geniş alan'
    ],
    color: 'from-green-500 to-emerald-600'
  },
  {
    id: 5,
    type: 'service',
    title: 'Boyler Tankları',
    description: 'Sıcak su ihtiyacınız için yüksek kapasiteli boyler sistemleri',
    icon: HiOutlineBeaker,
    image: '/hero/boyler-tank.jpg',
    features: [
      'Farklı kapasite seçenekleri (80L - 500L)',
      'Yüksek yalıtım, düşük ısı kaybı',
      'Paslanmaz çelik tank',
      'Hızlı ısınma teknolojisi'
    ],
    color: 'from-yellow-500 to-orange-600'
  },
  {
    id: 6,
    type: 'service',
    title: 'Bakım & Servis',
    description: 'Düzenli bakım ve acil servis hizmetleri ile kesintisiz konfor',
    icon: HiOutlineWrenchScrewdriver,
    image: '/hero/bakim-servis.jpg',
    features: [
      'Düzenli periyodik bakım hizmeti',
      '7/24 acil servis desteği',
      'Uzman teknisyen kadrosu',
      'Orijinal yedek parça garantisi'
    ],
    color: 'from-indigo-500 to-blue-600'
  },
];

const HeroSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlayPaused, setIsAutoPlayPaused] = useState(false);

  // Otomatik kaydırma (manuel müdahale edilmediyse)
  useEffect(() => {
    if (isAutoPlayPaused) return; // Manuel geçiş yapıldıysa otomatik geçişi durdur

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 4000); // 4 saniyede bir değiş

    return () => clearInterval(timer);
  }, [isAutoPlayPaused]);

  const currentSlide = slides[currentIndex];

  return (
    <div className="absolute inset-0 w-full h-full">
      {/* Slider Content */}
      <AnimatePresence mode="wait">
        {currentSlide.type === 'hero' ? (
          // İlk Slide: Hero (Giriş)
          <motion.div
            key="hero-slide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 w-full h-full animated-gradient"
          >
            {/* Animated Blobs */}
            <div className="absolute inset-0 overflow-hidden">
              <motion.div
                className="absolute -top-40 -right-40 w-80 h-80 bg-accent-500/30 rounded-full blur-3xl"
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
                className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl"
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

            {/* Hero Content */}
            <div className="relative z-10 h-full flex items-center justify-center py-20 px-4">
              <div className="max-w-7xl mx-auto w-full text-center">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                >
                  {/* Badge */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 }}
                    className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-lg border border-white/20 rounded-full px-4 py-2 mb-6"
                  >
                    <HiOutlineSparkles className="w-4 h-4 text-accent-400" />
                    <span className="text-white font-medium text-sm">15+ Yıldır Sektörün Lideri</span>
                  </motion.div>

                  <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="font-bold text-white mb-4 leading-tight"
                  >
                    <span className="relative inline-block">
                      <span className="text-accent-400 text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl block mb-2">
                        CEMRE KLİMA
                      </span>
                      <motion.div
                        className="absolute -bottom-1 left-0 right-0 h-1 bg-accent-500 rounded-full"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: 1, duration: 0.8 }}
                      />
                    </span>
                    <span className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-semibold mt-3 block">
                      ISITMA, SOĞUTMA VE İKLİMLENDİRME SİSTEMLERİ
                    </span>
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7, duration: 1 }}
                    className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed font-medium px-4"
                  >
                    Profesyonel Isı Sistemleri Çözümleri
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9, duration: 1 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4"
                  >
                    <Link
                      href="/services"
                      className="group relative inline-flex items-center justify-center px-6 py-3 sm:px-8 sm:py-4 rounded-xl sm:rounded-2xl bg-gradient-to-r from-accent-500 to-accent-600 text-white text-base sm:text-lg font-bold overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-accent-500/50 hover:scale-105 w-full sm:w-auto max-w-xs"
                    >
                      <span className="relative z-10 flex items-center gap-2">
                        Hizmetleri Keşfet
                        <HiOutlineArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-accent-600 to-accent-700 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                    
                    <Link
                      href="/contact"
                      className="inline-flex items-center justify-center px-6 py-3 sm:px-8 sm:py-4 rounded-xl sm:rounded-2xl bg-white/10 backdrop-blur-xl border-2 border-white/30 text-white text-base sm:text-lg font-bold hover:bg-white/20 hover:border-white/50 transition-all duration-300 w-full sm:w-auto max-w-xs"
                    >
                      Ücretsiz Teklif Al
                    </Link>
                  </motion.div>

                  {/* Trust Badges */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    className="mt-8 sm:mt-12 flex flex-wrap justify-center gap-3 sm:gap-4 text-white/80 text-xs sm:text-sm px-4"
                  >
                    <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-md rounded-full px-3 sm:px-4 py-2 border border-white/20">
                      <HiOutlineCheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-accent-400 flex-shrink-0" />
                      <span className="font-semibold whitespace-nowrap">15+ Yıl</span>
                    </div>
                    <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-md rounded-full px-3 sm:px-4 py-2 border border-white/20">
                      <HiOutlineCheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-accent-400 flex-shrink-0" />
                      <span className="font-semibold whitespace-nowrap">5000+ Müşteri</span>
                    </div>
                    <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-md rounded-full px-3 sm:px-4 py-2 border border-white/20">
                      <HiOutlineTrophy className="w-4 h-4 sm:w-5 sm:h-5 text-accent-400 flex-shrink-0" />
                      <span className="font-semibold whitespace-nowrap">%98 Memnuniyet</span>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        ) : (
          // Hizmet Slide'ları: Profesyonel Split Screen Tasarım
          <motion.div
            key={`service-slide-${currentIndex}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 w-full h-full"
          >
            {/* Background Image - Sağ Taraf */}
            <motion.div
              initial={{ scale: 1.1, x: 50 }}
              animate={{ scale: 1, x: 0 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className="absolute inset-0 w-full h-full"
            >
              <div
                className="absolute inset-0 w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage: `url(${currentSlide.image})`,
                }}
              />
              
              {/* Gradient Overlay - Sol taraftan sağa */}
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
            </motion.div>

            {/* Content - Sol Taraf */}
            <div className="relative z-10 h-full flex items-center py-20">
              <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full">
                <div className="max-w-3xl">
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                  >
                    {/* Icon with Gradient Circle */}
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 0.5, duration: 0.8, type: 'spring' }}
                      className="mb-8"
                    >
                      {currentSlide.icon && (() => {
                        const IconComponent = currentSlide.icon;
                        return (
                          <div className={`inline-flex p-6 rounded-3xl bg-gradient-to-br ${currentSlide.color} shadow-2xl`}>
                            <IconComponent className="w-16 h-16 text-white" />
                          </div>
                        );
                      })()}
                    </motion.div>

                    {/* Title */}
                    <motion.h2
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3, duration: 0.6 }}
                      className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
                    >
                      {currentSlide.title}
                    </motion.h2>

                    {/* Description */}
                    <motion.p
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4, duration: 0.6 }}
                      className="text-lg md:text-xl lg:text-2xl text-gray-200 mb-8 leading-relaxed"
                    >
                      {currentSlide.description}
                    </motion.p>

                    {/* Features List */}
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5, duration: 0.6 }}
                      className="space-y-3 mb-10"
                    >
                      {currentSlide.features?.map((feature, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -30 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.6 + index * 0.05, duration: 0.5 }}
                          className="flex items-start space-x-3 group"
                        >
                          <div className={`flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br ${currentSlide.color} flex items-center justify-center mt-0.5 group-hover:scale-110 transition-transform`}>
                            <HiOutlineCheckCircle className="w-4 h-4 text-white" />
                          </div>
                          <span className="text-base md:text-lg text-gray-300 group-hover:text-white transition-colors">
                            {feature}
                          </span>
                        </motion.div>
                      ))}
                    </motion.div>

                    {/* CTA Button */}
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8, duration: 0.6 }}
                    >
                      <Link
                        href="/services"
                        className={`group inline-flex items-center justify-center px-8 py-4 rounded-xl bg-gradient-to-r ${currentSlide.color} text-white text-lg font-bold shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300`}
                      >
                        <span className="flex items-center gap-2">
                          Detaylı Bilgi
                          <HiOutlineArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </Link>
                    </motion.div>
                  </motion.div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 0.1, scale: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className={`absolute bottom-10 right-10 w-96 h-96 bg-gradient-to-br ${currentSlide.color} rounded-full blur-3xl`}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dot Indicators */}
      <div className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 z-30 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setCurrentIndex(index);
              setIsAutoPlayPaused(true); // Manuel geçiş yapıldı, otomatik geçişi durdur
            }}
            className={`transition-all ${
              index === currentIndex
                ? 'w-12 h-3 bg-white'
                : 'w-3 h-3 bg-white/40 hover:bg-white/60'
            } rounded-full hover:scale-110`}
            aria-label={`Slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
