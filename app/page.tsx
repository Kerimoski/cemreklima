'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import ServiceCard from '@/components/ServiceCard';
import ContactCTA from '@/components/ContactCTA';
import StatsCounter from '@/components/StatsCounter';
import TestimonialSlider from '@/components/TestimonialSlider';
import HeroSlider from '@/components/HeroSlider';
import { services } from '@/data/services';
import { 
  HiOutlineCheckCircle, 
  HiOutlineShieldCheck, 
  HiOutlineLightBulb, 
  HiOutlineUsers,
  HiOutlineTrophy,
  HiOutlineStar
} from 'react-icons/hi2';

export default function Home() {
  const features = [
    {
      icon: HiOutlineCheckCircle,
      title: 'Kaliteli Hizmet',
      description: '15 yıllık deneyim ve uzman ekibimizle profesyonel çözümler sunuyoruz.',
    },
    {
      icon: HiOutlineShieldCheck,
      title: 'Garantili İşçilik',
      description: 'Tüm kurulum ve montaj işlerimizde uzun süreli garanti veriyoruz.',
    },
    {
      icon: HiOutlineLightBulb,
      title: 'Enerji Verimliliği',
      description: 'En yeni teknoloji ürünlerle enerji tasarrufu sağlıyoruz.',
    },
    {
      icon: HiOutlineUsers,
      title: 'Müşteri Memnuniyeti',
      description: '5000+ mutlu müşteri ve %98 müşteri memnuniyet oranı.',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <div className="relative min-h-screen overflow-hidden pt-16 md:pt-0">
        {/* Hero Slider - Tüm içeriği kendi içinde barındırıyor */}
        <HeroSlider />
      </div>

      {/* Services Overview */}
      <section className="py-12 md:py-16 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 md:mb-12 lg:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary-900 mb-3 md:mb-4">
              Hizmetlerimiz
            </h2>
            <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto px-4">
              Modern teknoloji ve uzman kadromuzla size en iyi hizmeti sunuyoruz
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {services.slice(0, 4).map((service, index) => (
              <ServiceCard
                key={service.id}
                title={service.title}
                description={service.shortDescription}
                icon={service.icon}
                index={index}
                link="/services"
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-center"
          >
            <Link
              href="/services"
              className="inline-block bg-primary-900 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-800 transition-all duration-200 hover:shadow-lg"
            >
              Tüm Hizmetleri Görüntüle
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-900 mb-4">
              Neden Cemre Klima?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Sektördeki deneyimimiz ve müşteri odaklı yaklaşımımızla fark yaratıyoruz
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="text-center"
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-accent-500 to-accent-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <IconComponent className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-primary-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary-900 text-white relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-accent-500 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              { end: 15, suffix: '+', label: 'Yıllık Deneyim', Icon: HiOutlineTrophy },
              { end: 5000, suffix: '+', label: 'Mutlu Müşteri', Icon: HiOutlineUsers },
              { end: 10000, suffix: '+', label: 'Tamamlanan Proje', Icon: HiOutlineCheckCircle },
              { end: 98, prefix: '%', label: 'Memnuniyet Oranı', Icon: HiOutlineStar },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="text-center relative group"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-accent-500/20 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  whileHover={{ scale: 1.1 }}
                />
                
                <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 md:p-8 hover:bg-white/10 transition-all duration-300">
                  <div className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-4 bg-gradient-to-br from-accent-500 to-accent-600 rounded-full flex items-center justify-center">
                    <stat.Icon className="w-8 h-8 md:w-10 md:h-10 text-white" />
                  </div>
                  <div className="text-5xl sm:text-6xl font-bold mb-2">
                    <span className="gradient-text">
                      <StatsCounter 
                        end={stat.end} 
                        suffix={stat.suffix || ''} 
                        prefix={stat.prefix || ''}
                      />
                    </span>
                  </div>
                  <div className="text-lg text-gray-300 font-medium">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Slider */}
      <TestimonialSlider />

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-900 mb-4">
              Nasıl Çalışıyoruz?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Sizin için en uygun çözümü bulmak için basit ve etkili sürecimiz
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'İletişim ve Keşif',
                description:
                  'Bizimle iletişime geçin, uzmanlarımız ücretsiz keşif yaparak ihtiyaçlarınızı belirlesin.',
              },
              {
                step: '02',
                title: 'Teklif ve Planlama',
                description:
                  'Size özel teklif hazırlayalım ve kurulum planlamasını birlikte yapalım.',
              },
              {
                step: '03',
                title: 'Kurulum ve Garanti',
                description:
                  'Profesyonel ekibimiz kurulumu tamamlasın ve uzun süreli garantinizin keyfini çıkarın.',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className="relative bg-white rounded-xl p-8 shadow-lg"
              >
                <div className="text-6xl font-bold text-accent-500/20 mb-4">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold text-primary-900 mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <ContactCTA />
    </div>
  );
}
