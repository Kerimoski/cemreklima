'use client';

import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  HiOutlinePhone,
  HiOutlineEnvelope,
  HiOutlineMapPin,
  HiOutlineClock,
  HiOutlineCheckCircle,
  HiOutlineXCircle,
  HiOutlineSparkles,
} from 'react-icons/hi2';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  const [status, setStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({
    type: null,
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: null, message: '' });

    // EmailJS Configuration
    // IMPORTANT: Replace these with your actual EmailJS credentials
    // Get them from https://www.emailjs.com/
    // const SERVICE_ID = 'YOUR_SERVICE_ID';
    // const TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
    // const PUBLIC_KEY = 'YOUR_PUBLIC_KEY';

    try {
      // EmailJS ile mail gönderimi
      await emailjs.send(
        'service_sxdrx5o',      // Service ID
        'template_3h0fomh',     // Template ID
        {
          from_name: formData.name,
          from_email: formData.email,
          phone: formData.phone,
          service: formData.service,
          message: formData.message,
        },
        'KcQGO4SUaMGEWTEeD'     // Public Key
      );

      setStatus({
        type: 'success',
        message:
          'Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağız.',
      });

      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: '',
      });
    } catch (error) {
      console.error('Form submission error:', error);
      setStatus({
        type: 'error',
        message:
          'Mesaj gönderilirken bir hata oluştu. Lütfen daha sonra tekrar deneyin veya telefon ile iletişime geçin.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: HiOutlineMapPin,
      title: 'Adres',
      details: ['Barış, 152/4. Sk. no:5 B', '35370 Buca/İzmir'],
    },
    {
      icon: HiOutlinePhone,
      title: 'Telefon',
      details: ['0551 417 55 24'],
    },
    {
      icon: HiOutlineEnvelope,
      title: 'E-posta',
      details: ['cemreklima35@gmail.com'],
    },
    {
      icon: HiOutlineClock,
      title: 'Çalışma Saatleri',
      details: ['Pazartesi - Cuma: 09:00 - 18:00', 'Cumartesi: 09:00 - 14:00'],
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
              <span className="text-white font-medium">Bizimle İletişime Geçin</span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
              İletişim
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
              Sorularınız ve talepleriniz için bize ulaşın. Size en uygun çözümü sunmak için buradayız
            </p>
          </motion.div>
        </div>
      </div>

      {/* Contact Form & Info Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 md:p-8 shadow-lg border border-gray-100 overflow-hidden group"
              >
                {/* Decorative Corner */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-accent-500/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <h2 className="text-2xl md:text-3xl font-bold text-primary-900 mb-6">
                  Bize Mesaj Gönderin
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      Ad Soyad *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all"
                      placeholder="Adınız ve soyadınız"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-semibold text-gray-700 mb-2"
                      >
                        E-posta *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all"
                        placeholder="ornek@email.com"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-semibold text-gray-700 mb-2"
                      >
                        Telefon *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all"
                        placeholder="0532 XXX XX XX"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="service"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      Hizmet Seçimi *
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-all text-sm md:text-base bg-white"
                    >
                      <option value="">Lütfen seçiniz</option>
                      <option value="isi-pompasi">Isı Pompası</option>
                      <option value="sirkulasyon-pompasi">Sirkülasyon Pompası</option>
                      <option value="oda-termostati">Oda Termostatı</option>
                      <option value="yerden-isitma">Yerden Isıtma</option>
                      <option value="boyler-tanklari">Boyler Tankları</option>
                      <option value="bakim-servis">Bakım & Servis</option>
                      <option value="diger">Diğer</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      Mesajınız *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-all resize-none text-sm md:text-base bg-white"
                      placeholder="Mesajınızı buraya yazın..."
                    />
                  </div>

                  {status.type && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex items-start space-x-3 p-4 rounded-lg ${
                        status.type === 'success'
                          ? 'bg-green-50 text-green-800'
                          : 'bg-red-50 text-red-800'
                      }`}
                    >
                      {status.type === 'success' ? (
                        <HiOutlineCheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5" />
                      ) : (
                        <HiOutlineXCircle className="w-6 h-6 flex-shrink-0 mt-0.5" />
                      )}
                      <p className="text-sm">{status.message}</p>
                    </motion.div>
                  )}

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-gradient-to-r from-accent-500 to-accent-600 text-white px-8 py-4 rounded-full text-base md:text-lg font-semibold hover:shadow-lg hover:shadow-accent-500/50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Gönderiliyor...' : 'Mesajı Gönder'}
                  </motion.button>
                </form>
              </motion.div>
            </div>

            {/* Contact Information */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                <div className="relative bg-primary-900 text-white rounded-2xl p-6 md:p-8 overflow-hidden group">
                  {/* Decorative Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-accent-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <h3 className="relative text-xl md:text-2xl font-bold mb-6">İletişim Bilgileri</h3>
                  <div className="relative space-y-6">
                    {contactInfo.map((info, index) => {
                      const IconComponent = info.icon;
                      return (
                        <div key={index} className="flex items-start space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-accent-500 to-accent-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                            <IconComponent className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h4 className="font-semibold mb-1">{info.title}</h4>
                            {info.details.map((detail, idx) => (
                              info.title === 'Telefon' ? (
                                <a 
                                  key={idx}
                                  href="tel:+905514175524"
                                  className="block text-gray-300 text-sm hover:text-accent-400 font-medium transition-colors duration-200 hover:underline"
                                >
                                  {detail}
                                </a>
                              ) : info.title === 'E-posta' ? (
                                <a 
                                  key={idx}
                                  href="mailto:cemreklima35@gmail.com"
                                  className="block text-gray-300 text-sm hover:text-accent-400 font-medium transition-colors duration-200 hover:underline"
                                >
                                  {detail}
                                </a>
                              ) : (
                                <p key={idx} className="text-gray-300 text-sm">
                                  {detail}
                                </p>
                              )
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Acil Durum - Telefon */}
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className="relative bg-gradient-to-br from-accent-500 to-accent-600 text-white rounded-2xl p-6 md:p-8 shadow-lg overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <h3 className="relative text-lg md:text-xl font-bold mb-3">Acil Durum?</h3>
                  <p className="relative text-xs md:text-sm mb-4 text-white/90">
                    Hızlı destek için bizi arayın.
                  </p>
                  <motion.a
                    href="tel:+905514175524"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative inline-flex items-center space-x-2 bg-white text-accent-600 px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all text-sm md:text-base"
                  >
                    <HiOutlinePhone className="w-5 h-5" />
                    <span>0551 417 55 24</span>
                  </motion.a>
                </motion.div>

                {/* WhatsApp İletişim */}
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className="relative bg-gradient-to-br from-green-500 to-green-600 text-white rounded-2xl p-6 md:p-8 shadow-lg overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <h3 className="relative text-lg md:text-xl font-bold mb-3">WhatsApp</h3>
                  <p className="relative text-xs md:text-sm mb-4 text-white/90">
                    Mesaj gönderin, hızlıca yanıt alalım.
                  </p>
                  <motion.a
                    href="https://wa.me/905514175524"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative inline-flex items-center space-x-2 bg-white text-green-600 px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all text-sm md:text-base"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                    <span>WhatsApp&apos;ta Yaz</span>
                  </motion.a>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-900 mb-8 text-center">
              Konum
            </h2>
            <div className="relative bg-gradient-to-br from-gray-200 to-gray-300 rounded-2xl overflow-hidden shadow-2xl h-96 md:h-[500px] group">
              {/* Google Maps Iframe */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3126.8259425897547!2d27.17583887643108!3d38.39232298703679!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14bbdcf09e34c475%3A0x0!2zQmFyxLHFnywgMTUyLzQuIFNrLiBubyI1IEIsIDM1MzcwIEJ1Y2EvxLB6bWly!5e0!3m2!1str!2str!4v1702835200000!5m2!1str!2str"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="relative z-0"
                title="Cemre Klima Konum - Buca/İzmir"
              />
              
              {/* Compact Map Info Badge */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute top-4 left-4 bg-white/95 backdrop-blur-lg rounded-xl px-4 py-3 shadow-lg z-20 border border-white/20 max-w-xs"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-accent-500 to-accent-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <HiOutlineMapPin className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-primary-900 text-sm leading-tight">
                      Cemre Klima
                    </h4>
                    <p className="text-xs text-gray-600">
                      Buca/İzmir
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Directions Button - Bottom Right */}
              <motion.a
                href="https://maps.app.goo.gl/hPxpu46FB8ShDmTk7"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="absolute bottom-4 right-4 bg-gradient-to-r from-accent-500 to-accent-600 text-white px-5 py-2.5 rounded-full font-semibold text-sm shadow-lg hover:shadow-accent-500/50 transition-all z-20 flex items-center space-x-2"
              >
                <HiOutlineMapPin className="w-4 h-4" />
                <span>Yol Tarifi Al</span>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

