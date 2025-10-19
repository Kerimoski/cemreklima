'use client';

import { motion } from 'framer-motion';
import { HiOutlineStar } from 'react-icons/hi2';

const testimonials = [
  {
    id: 1,
    name: "Ahmet Yılmaz",
    location: "Buca, İzmir",
    rating: 5,
    comment: "Isı pompası montajında çok profesyonel bir hizmet aldık. Ekip işini gerçekten iyi biliyor. Enerji tasarrufumuz %40 arttı!",
    service: "Isı Pompası"
  },
  {
    id: 2,
    name: "Ayşe Demir",
    location: "Karşıyaka, İzmir",
    rating: 5,
    comment: "Sirkülasyon pompası montajımız harika oldu. Sistem çok sessiz çalışıyor ve enerji tasarrufu sağlıyor. Cemre Klima'ya teşekkürler!",
    service: "Sirkülasyon Pompası"
  },
  {
    id: 3,
    name: "Mehmet Kaya",
    location: "Bornova, İzmir",
    rating: 5,
    comment: "Bakım hizmetleri için düzenli olarak çalışıyoruz. Hem kaliteli hem de uygun fiyatlı. 7/24 ulaşılabilirler, kesinlikle tavsiye ediyorum.",
    service: "Bakım & Servis"
  },
  {
    id: 4,
    name: "Zeynep Şahin",
    location: "Çiğli, İzmir",
    rating: 5,
    comment: "Oda termostatı kurulumu için aradığımızda çok hızlı geldiler. Artık her oda için ayrı sıcaklık ayarlayabiliyoruz. Mükemmel!",
    service: "Oda Termostatı"
  },
  {
    id: 5,
    name: "Can Öztürk",
    location: "Gaziemir, İzmir",
    rating: 5,
    comment: "Yerden ısıtma sistemimiz harika çalışıyor. Evin her yeri homojen ısınıyor. 15 yıllık deneyimleri belli oluyor.",
    service: "Yerden Isıtma"
  },
  {
    id: 6,
    name: "Elif Arslan",
    location: "Konak, İzmir",
    rating: 5,
    comment: "Boyler tankı montajı çok profesyonelce yapıldı. Artık sıcak su sıkıntısı çekmiyoruz. Sonuçtan çok memnunuz!",
    service: "Boyler Tankları"
  },
  {
    id: 7,
    name: "Mustafa Çelik",
    location: "Buca, İzmir",
    rating: 5,
    comment: "Isı pompası bakımı için yıllardır Cemre Klima ile çalışıyoruz. Her seferinde aynı kaliteli hizmet. Güvenilir firma.",
    service: "Bakım & Servis"
  },
  {
    id: 8,
    name: "Selin Yıldız",
    location: "Balçova, İzmir",
    rating: 5,
    comment: "Sistemimiz bozulduğunda acil servis verdiler. 2 saat içinde geldiler ve sorunu çözdüler. Çok profesyoneller!",
    service: "Bakım & Servis"
  },
];

const TestimonialSlider = () => {
  // Kartları iki kez kopyalayarak sonsuz döngü efekti oluştur
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-900 mb-4">
            Müşterilerimiz Ne Diyor?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            5000+ mutlu müşterimizden bazılarının görüşleri
          </p>
        </motion.div>
      </div>

      {/* Sonsuz Kayan Kartlar */}
      <div className="relative">
        {/* Gradient Maskeler */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-gray-50 to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-gray-100 to-transparent z-10" />

        {/* Kayan Kartlar Container */}
        <motion.div
          className="flex gap-6"
          animate={{
            x: [0, -1920], // 8 kart × 240px genişlik = 1920px
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 40,
              ease: "linear",
            },
          }}
        >
          {duplicatedTestimonials.map((testimonial, index) => (
            <div
              key={`${testimonial.id}-${index}`}
              className="flex-shrink-0 w-80 bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100"
            >
              {/* Yıldızlar */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <HiOutlineStar
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>

              {/* Yorum */}
              <p className="text-gray-700 leading-relaxed mb-4 line-clamp-4">
                &ldquo;{testimonial.comment}&rdquo;
              </p>

              {/* Servis Badge */}
              <div className="mb-4">
                <span className="inline-block bg-accent-50 text-accent-700 px-3 py-1 rounded-full text-xs font-semibold">
                  {testimonial.service}
                </span>
              </div>

              {/* Müşteri Bilgisi */}
              <div className="pt-4 border-t border-gray-100">
                <p className="font-semibold text-primary-900">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Alt Bilgi */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="inline-flex items-center space-x-2 bg-white rounded-full px-6 py-3 shadow-md"
        >
          <div className="flex -space-x-2">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-400 to-accent-600 border-2 border-white flex items-center justify-center text-white text-xs font-bold"
              >
                {String.fromCharCode(65 + i)}
              </div>
            ))}
          </div>
          <span className="text-sm font-medium text-gray-700">
            ve <span className="text-accent-600 font-bold">5000+</span> mutlu müşteri
          </span>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialSlider;
