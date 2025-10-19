'use client';

import Link from 'next/link';
import { 
  HiOutlinePhone, 
  HiOutlineEnvelope, 
  HiOutlineMapPin,
  HiOutlineClock 
} from 'react-icons/hi2';
import { FaInstagram } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Ana Sayfa', path: '/' },
    { name: 'Hizmetler', path: '/services' },
    { name: 'Çalışmalarımız', path: '/calismalrimiz' },
    { name: 'Hakkımızda', path: '/about' },
    { name: 'İletişim', path: '/contact' },
  ];

  const legalLinks = [
    { name: 'Gizlilik Politikası', path: '/gizlilik-politikasi' },
    { name: 'Kullanım Şartları', path: '/kullanim-sartlari' },
  ];

  const services = [
    { name: 'Isı Pompası', path: '/services#isi-pompasi' },
    { name: 'VRF Sistemleri', path: '/services#vrf' },
    { name: 'Bakım & Servis', path: '/services#bakim' },
    { name: 'Kombi Satış', path: '/services#kombi' },
  ];

  const socialLinks = [
    { icon: FaInstagram, link: 'https://www.instagram.com/cemreklima35/', label: 'Instagram' },
  ];

  return (
    <footer className="bg-primary-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Şirket Bilgisi */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="relative w-12 h-12 overflow-hidden rounded-lg bg-white/10 backdrop-blur-sm">
                <img 
                  src="/logo.jpeg" 
                  alt="Cemre Klima Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-xl font-bold">
                Cemre <span className="text-accent-500">Klima</span>
              </span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              Profesyonel ısı pompası, VRF sistemleri, kombi satışı ve bakım hizmetleri ile 
              müşterilerimize en kaliteli çözümleri sunuyoruz.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 bg-primary-800 rounded-lg flex items-center justify-center hover:bg-accent-500 transition-colors duration-200"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Hızlı Linkler */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Hızlı Linkler</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    className="text-gray-300 hover:text-accent-500 transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hizmetler */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Hizmetlerimiz</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.path}>
                  <Link
                    href={service.path}
                    className="text-gray-300 hover:text-accent-500 transition-colors duration-200 text-sm"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* İletişim */}
          <div>
            <h3 className="text-lg font-semibold mb-4">İletişim</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <HiOutlineMapPin className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300 text-sm">
                  Barış, 152/4. Sk. no:5 B<br />
                  35370 Buca/İzmir
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <HiOutlinePhone className="w-5 h-5 text-accent-500 flex-shrink-0" />
                <a 
                  href="tel:+905514175524" 
                  className="text-gray-300 text-sm hover:text-accent-400 transition-colors duration-200"
                >
                  0551 417 55 24
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <HiOutlineEnvelope className="w-5 h-5 text-accent-500 flex-shrink-0" />
                <a 
                  href="mailto:cemreklima35@gmail.com"
                  className="text-gray-300 text-sm hover:text-accent-400 transition-colors duration-200"
                >
                  cemreklima35@gmail.com
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <HiOutlineClock className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300 text-sm">
                  Pazartesi - Cuma<br />
                  09:00 - 18:00
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Alt Bilgi */}
        <div className="pt-8 border-t border-primary-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm">
                © {currentYear} Cemre Klima. Tüm hakları saklıdır.
              </p>
              <p className="text-gray-500 text-xs mt-1">
                Tasarım & Geliştirme:{' '}
                <a
                  href="https://www.abdulkerimerdurun.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-500 hover:text-accent-400 transition-colors underline"
                >
                  Abdulkerim Erdurun
                </a>
              </p>
            </div>
            <div className="flex flex-wrap gap-4 md:gap-6 justify-center md:justify-end">
              {legalLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  className="text-gray-400 hover:text-accent-500 text-sm transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

