'use client';

import { motion } from 'framer-motion';
import ContactCTA from '@/components/ContactCTA';
import TestimonialSlider from '@/components/TestimonialSlider';
import {
  HiOutlineShieldCheck,
  HiOutlineUsers,
  HiOutlineLightBulb,
  HiOutlineHeart,
  HiOutlineStar,
  HiOutlineTrophy,
  HiOutlineAcademicCap,
  HiOutlineSparkles,
} from 'react-icons/hi2';

export default function AboutPage() {
  const values = [
    {
      icon: HiOutlineShieldCheck,
      title: 'Kalite',
      description:
        'En yüksek kalite standartlarında hizmet sunmak bizim önceliğimizdir.',
    },
    {
      icon: HiOutlineHeart,
      title: 'Müşteri Memnuniyeti',
      description:
        'Müşterilerimizin memnuniyeti her zaman ilk sırada yer alır.',
    },
    {
      icon: HiOutlineLightBulb,
      title: 'Yenilikçilik',
      description:
        'Sektördeki en yeni teknolojileri takip eder ve uygularız.',
    },
    {
      icon: HiOutlineUsers,
      title: 'Güvenilirlik',
      description:
        'Sözümüzün arkasında durur, verdiğimiz taahhütleri yerine getiririz.',
    },
  ];

  const achievements = [
    {
      icon: HiOutlineTrophy,
      title: 'Sektör Lideri',
      description: '15 yıldır sektörde lider konumdayız',
    },
    {
      icon: HiOutlineAcademicCap,
      title: 'Sertifikalı Ekip',
      description: 'Tüm ekibimiz ulusal ve uluslararası sertifikalara sahip',
    },
    {
      icon: HiOutlineStar,
      title: 'Ödüllü Hizmet',
      description: 'Müşteri memnuniyeti ödüllerine sahip',
    },
  ];

  return (
    <div>
      {/* Modern Hero Section */}
      <div className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-accent-900">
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

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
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
              <span className="text-white font-medium">Cemre Klima Ailesi</span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
              Hakkımızda
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
              15 yıldır profesyonel ısı sistemleri çözümleri sunarak sektörde güvenilir bir isim olduk
            </p>
          </motion.div>
        </div>
      </div>

      {/* Company Story */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-900 mb-6">
                Hikâyemiz
              </h2>
              <div className="space-y-4 text-sm md:text-base text-gray-600 leading-relaxed">
                <p>
                  Cemre Klima, 2010 yılında kurulduğu günden bu yana, ısıtma ve
                  soğutma sistemleri konusunda müşterilerine en kaliteli hizmeti
                  sunma misyonuyla çalışmaktadır.
                </p>
                <p>
                  15 yıllık tecrübemiz boyunca, binlerce konut ve ticari projeye
                  hizmet vererek sektörde güvenilir bir marka haline geldik.
                  Isı pompaları, VRF sistemleri, kombi satış ve montaj
                  hizmetlerinde uzmanlaşarak, müşterilerimize enerji tasarrufu
                  sağlayan çözümler sunuyoruz.
                </p>
                <p>
                  Deneyimli ve sertifikalı teknik ekibimiz, dünya markalarının
                  ürünleriyle çalışarak her projede mükemmelliği hedefliyor.
                  Müşteri memnuniyeti odaklı yaklaşımımız sayesinde, referans
                  müşterilerimizin sayısı her geçen gün artmaya devam ediyor.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
              className="relative h-80 md:h-96 bg-gradient-to-br from-primary-900 to-primary-700 rounded-2xl overflow-hidden shadow-2xl group"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <HiOutlineUsers className="w-32 h-32 md:w-40 md:h-40 text-white/20" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/50 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-3xl md:text-4xl font-bold mb-2">15+ Yıl</h3>
                <p className="text-base md:text-lg text-gray-200">Sektör Deneyimi</p>
              </div>
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-accent-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -5 }}
              className="relative bg-white rounded-2xl p-6 md:p-8 shadow-lg group overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-accent-500/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative w-16 h-16 md:w-20 md:h-20 mb-6">
                <div className="absolute inset-0 bg-gradient-to-br from-accent-500 to-accent-600 rounded-xl blur-lg opacity-50" />
                <div className="relative w-full h-full bg-gradient-to-br from-accent-500 to-accent-600 rounded-xl flex items-center justify-center">
                  <HiOutlineShieldCheck className="w-8 h-8 md:w-10 md:h-10 text-white" />
                </div>
              </div>
              
              <h2 className="text-2xl md:text-3xl font-bold text-primary-900 mb-4">
                Misyonumuz
              </h2>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                Müşterilerimize en verimli, güvenilir ve çevre dostu ısı
                sistemleri çözümleri sunarak yaşam kalitelerini artırmak.
                Profesyonel hizmet anlayışımız ve yenilikçi yaklaşımımızla
                sektörde fark yaratmak, her projede mükemmelliği hedeflemek.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              whileHover={{ y: -5 }}
              className="relative bg-white rounded-2xl p-6 md:p-8 shadow-lg group overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative w-16 h-16 md:w-20 md:h-20 mb-6">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl blur-lg opacity-50" />
                <div className="relative w-full h-full bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <HiOutlineLightBulb className="w-8 h-8 md:w-10 md:h-10 text-white" />
                </div>
              </div>
              
              <h2 className="text-2xl md:text-3xl font-bold text-primary-900 mb-4">
                Vizyonumuz
              </h2>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                Türkiye&apos;nin ısıtma ve soğutma sistemleri sektöründe lider,
                yenilikçi ve sürdürülebilir çözümler sunan bir marka olmak.
                Enerji verimliliği ve çevre dostu teknolojilerle geleceği
                bugünden şekillendirmek.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-900 mb-4">
              Değerlerimiz
            </h2>
            <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              İş yapış şeklimizi şekillendiren temel ilkelerimiz
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ y: -5 }}
                  className="text-center group"
                >
                  <motion.div 
                    className="relative w-20 h-20 md:w-24 md:h-24 mx-auto mb-6"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-accent-500 to-accent-600 rounded-full blur-lg opacity-50 group-hover:opacity-100 transition-opacity" />
                    <div className="relative w-full h-full bg-gradient-to-br from-accent-500 to-accent-600 rounded-full flex items-center justify-center">
                      <IconComponent className="w-10 h-10 md:w-12 md:h-12 text-white" />
                    </div>
                  </motion.div>
                  <h3 className="text-lg md:text-xl font-bold text-primary-900 mb-3 group-hover:text-accent-600 transition-colors">
                    {value.title}
                  </h3>
                  <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 md:py-20 bg-primary-900 text-white relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-accent-500 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Başarılarımız
            </h2>
            <p className="text-base md:text-lg text-gray-300 max-w-2xl mx-auto">
              Sektördeki başarılarımız ve sertifikalarımız
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {achievements.map((achievement, index) => {
              const IconComponent = achievement.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ y: -5 }}
                  className="text-center bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 md:p-8 hover:bg-white/10 transition-all"
                >
                  <div className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-accent-500 to-accent-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <IconComponent className="w-10 h-10 md:w-12 md:h-12 text-white" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold mb-3">
                    {achievement.title}
                  </h3>
                  <p className="text-sm md:text-base text-gray-300 leading-relaxed">
                    {achievement.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialSlider />

      {/* Contact CTA */}
      <ContactCTA />
    </div>
  );
}
