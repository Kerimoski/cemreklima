'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  HiOutlineShieldCheck,
  HiOutlineDocumentText,
  HiOutlineLockClosed,
  HiOutlineUserGroup,
  HiOutlineArrowLeft,
} from 'react-icons/hi2';

export default function PrivacyPolicyPage() {
  const sections = [
    {
      id: 'tanitim',
      title: '1. Tanıtım ve Genel Bilgiler',
      icon: HiOutlineDocumentText,
      content: `
        <p class="mb-4">
          Bu Gizlilik Politikası, <strong>Cemre Klima</strong> ("Şirket", "biz", "bizim") 
          tarafından işletilen www.cemreklima.com web sitesi üzerinden toplanan kişisel verilerin 
          işlenmesi, saklanması ve korunmasına ilişkin uygulamalarımızı açıklamaktadır.
        </p>
        <p class="mb-4">
          İşbu Gizlilik Politikası, 6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK"), 
          6563 sayılı Elektronik Ticaretin Düzenlenmesi Hakkında Kanun ve ilgili mevzuat 
          çerçevesinde hazırlanmıştır.
        </p>
        <div class="bg-accent-50 border-l-4 border-accent-500 p-4 mt-4">
          <p class="text-sm text-primary-900">
            <strong>Veri Sorumlusu:</strong><br>
            Cemre Klima<br>
            Adres: Barış, 152/4. Sk. no:5 B, 35370 Buca/İzmir<br>
            E-posta: cemreklima35@gmail.com<br>
            Telefon: 0551 417 55 24
          </p>
        </div>
      `
    },
    {
      id: 'toplanan-veriler',
      title: '2. Toplanan Kişisel Veriler',
      icon: HiOutlineUserGroup,
      content: `
        <p class="mb-4">Web sitemiz üzerinden aşağıdaki kişisel veriler toplanabilir:</p>
        <h4 class="font-semibold text-primary-900 mb-2 mt-4">2.1. Kimlik ve İletişim Bilgileri:</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Ad, soyad</li>
          <li>E-posta adresi</li>
          <li>Telefon numarası</li>
          <li>Adres bilgisi (hizmet talebi durumunda)</li>
        </ul>
        
        <h4 class="font-semibold text-primary-900 mb-2 mt-4">2.2. Hizmet Bilgileri:</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Talep edilen hizmet türü (ısı pompası, VRF, kombi, bakım vb.)</li>
          <li>Mesaj içeriği ve talepler</li>
          <li>Randevu ve keşif bilgileri</li>
        </ul>
        
        <h4 class="font-semibold text-primary-900 mb-2 mt-4">2.3. Teknik Veriler:</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>IP adresi</li>
          <li>Çerez (cookie) bilgileri</li>
          <li>Tarayıcı türü ve versiyonu</li>
          <li>İşletim sistemi</li>
          <li>Ziyaret edilen sayfalar ve erişim zamanları</li>
        </ul>
      `
    },
    {
      id: 'veri-isleme',
      title: '3. Kişisel Verilerin İşlenme Amaçları',
      icon: HiOutlineShieldCheck,
      content: `
        <p class="mb-4">Toplanan kişisel verileriniz aşağıdaki amaçlarla işlenmektedir:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li><strong>Hizmet Sunumu:</strong> Talep ettiğiniz ısıtma-soğutma sistemleri hizmetlerinin sağlanması, kurulum, bakım ve teknik destek</li>
          <li><strong>İletişim:</strong> Teklif sunumu, randevu oluşturma, müşteri taleplerine yanıt verme</li>
          <li><strong>Müşteri İlişkileri Yönetimi:</strong> Müşteri memnuniyeti ölçümü, şikayet yönetimi</li>
          <li><strong>Sözleşme Süreçleri:</strong> Hizmet sözleşmelerinin kurulması ve ifası</li>
          <li><strong>Yasal Yükümlülükler:</strong> Vergi, ticaret ve diğer yasal yükümlülüklerin yerine getirilmesi</li>
          <li><strong>Güvenlik:</strong> Web sitesi güvenliğinin sağlanması, hukuki uyuşmazlıkların önlenmesi</li>
          <li><strong>İstatistiksel Analiz:</strong> Web sitesi performansının iyileştirilmesi (anonim veri)</li>
        </ul>
        
        <div class="bg-blue-50 border-l-4 border-blue-500 p-4 mt-4">
          <p class="text-sm">
            <strong>Yasal Dayanak:</strong> KVKK Madde 5/2 - Verileriniz, açık rızanız, 
            sözleşmenin kurulması ve ifası, hukuki yükümlülüğün yerine getirilmesi ve 
            meşru menfaatimiz kapsamında işlenmektedir.
          </p>
        </div>
      `
    },
    {
      id: 'veri-paylasimi',
      title: '4. Kişisel Verilerin Aktarımı ve Paylaşımı',
      icon: HiOutlineLockClosed,
      content: `
        <p class="mb-4">Kişisel verileriniz aşağıdaki durumlarda üçüncü kişilerle paylaşılabilir:</p>
        
        <h4 class="font-semibold text-primary-900 mb-2 mt-4">4.1. Hizmet Sağlayıcılar:</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li><strong>E-posta Hizmeti:</strong> EmailJS (iletişim formu için)</li>
          <li><strong>Hosting Sağlayıcı:</strong> Web sitesi barındırma hizmeti</li>
          <li><strong>Analitik Araçlar:</strong> Web sitesi performans analizi (anonim)</li>
        </ul>
        
        <h4 class="font-semibold text-primary-900 mb-2 mt-4">4.2. Yasal Yükümlülükler:</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Mahkeme kararı veya yasal zorunluluk halinde yetkili kamu kurum ve kuruluşları</li>
          <li>Vergi Dairesi, Ticaret Bakanlığı gibi resmi merciler</li>
        </ul>
        
        <h4 class="font-semibold text-primary-900 mb-2 mt-4">4.3. İş Ortakları:</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Yetkili servis ve teknik personel (hizmet sunumu için gerekli olduğu ölçüde)</li>
          <li>Tedarikci firmalar (ürün teslimatı için)</li>
        </ul>
        
        <div class="bg-amber-50 border-l-4 border-amber-500 p-4 mt-4">
          <p class="text-sm">
            <strong>Önemli:</strong> Verileriniz, KVKK ve ilgili mevzuata uygun olarak, 
            yalnızca gerekli ölçüde ve güvenli şekilde aktarılmaktadır. Üçüncü kişilerle 
            gizlilik sözleşmeleri imzalanmaktadır.
          </p>
        </div>
      `
    },
    {
      id: 'veri-guvenlik',
      title: '5. Kişisel Verilerin Korunması ve Güvenliği',
      icon: HiOutlineLockClosed,
      content: `
        <p class="mb-4">Kişisel verilerinizin güvenliği bizim için önceliktir. Aşağıdaki önlemler alınmıştır:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li><strong>Teknik Güvenlik:</strong> SSL sertifikası, güvenli sunucu altyapısı, güncel yazılımlar</li>
          <li><strong>İdari Önlemler:</strong> Veri erişim yetkilendirme, gizlilik anlaşmaları</li>
          <li><strong>Şifreleme:</strong> Hassas verilerin şifrelenmiş saklanması</li>
          <li><strong>Düzenli Denetim:</strong> Güvenlik açıklarının kontrolü</li>
          <li><strong>Personel Eğitimi:</strong> Çalışanlarımızın KVKK konusunda eğitilmesi</li>
        </ul>
        
        <p class="mt-4">
          Ancak, internet üzerinden yapılan veri iletiminin %100 güvenli olduğu garanti edilemez. 
          Verilerinizin güvenliği için maksimum çaba gösterilmektedir.
        </p>
      `
    },
    {
      id: 'saklama',
      title: '6. Kişisel Verilerin Saklanma Süresi',
      icon: HiOutlineDocumentText,
      content: `
        <p class="mb-4">Kişisel verileriniz, işleme amacının gerektirdiği süre boyunca ve yasal saklama yükümlülüklerine uygun olarak saklanır:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li><strong>Müşteri Verileri:</strong> Hizmet sözleşmesi süresi + 10 yıl (Borçlar Kanunu zamanaşımı)</li>
          <li><strong>Muhasebe Kayıtları:</strong> 10 yıl (Vergi Usul Kanunu)</li>
          <li><strong>İletişim Kayıtları:</strong> 2 yıl (meşru menfaat süresi)</li>
          <li><strong>Web Sitesi Logları:</strong> 6 ay</li>
          <li><strong>Pazarlama İzni:</strong> İzin iptal edilene kadar veya 2 yıl (hangisi önce ise)</li>
        </ul>
        
        <p class="mt-4">
          Sürelerin dolması veya işleme amacının ortadan kalkması halinde, verileriniz yasal 
          yükümlülükler saklı kalmak kaydıyla silinir, yok edilir veya anonim hale getirilir.
        </p>
      `
    },
    {
      id: 'haklariniz',
      title: '7. Kişisel Veri Sahibi Olarak Haklarınız',
      icon: HiOutlineUserGroup,
      content: `
        <p class="mb-4">KVKK Madde 11 uyarınca, kişisel veri sahibi olarak aşağıdaki haklara sahipsiniz:</p>
        
        <div class="space-y-4">
          <div class="bg-gray-50 p-4 rounded-lg">
            <h4 class="font-semibold text-primary-900 mb-2">📋 Bilgi Talep Etme</h4>
            <p class="text-sm">Kişisel verilerinizin işlenip işlenmediğini öğrenme</p>
          </div>
          
          <div class="bg-gray-50 p-4 rounded-lg">
            <h4 class="font-semibold text-primary-900 mb-2">🔍 Erişim Hakkı</h4>
            <p class="text-sm">İşlenmişse buna ilişkin bilgi talep etme</p>
          </div>
          
          <div class="bg-gray-50 p-4 rounded-lg">
            <h4 class="font-semibold text-primary-900 mb-2">🎯 Amaç Öğrenme</h4>
            <p class="text-sm">Kişisel verilerin işlenme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme</p>
          </div>
          
          <div class="bg-gray-50 p-4 rounded-lg">
            <h4 class="font-semibold text-primary-900 mb-2">🌍 Aktarım Bilgisi</h4>
            <p class="text-sm">Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme</p>
          </div>
          
          <div class="bg-gray-50 p-4 rounded-lg">
            <h4 class="font-semibold text-primary-900 mb-2">✏️ Düzeltme Hakkı</h4>
            <p class="text-sm">Eksik veya yanlış işlenmiş verilerin düzeltilmesini talep etme</p>
          </div>
          
          <div class="bg-gray-50 p-4 rounded-lg">
            <h4 class="font-semibold text-primary-900 mb-2">🗑️ Silme/Yok Etme</h4>
            <p class="text-sm">KVKK'nın 7. maddesinde öngörülen şartlar çerçevesinde verilerin silinmesini veya yok edilmesini isteme</p>
          </div>
          
          <div class="bg-gray-50 p-4 rounded-lg">
            <h4 class="font-semibold text-primary-900 mb-2">📢 Bildirim Talep Etme</h4>
            <p class="text-sm">Düzeltme, silme veya yok etme işlemlerinin, verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme</p>
          </div>
          
          <div class="bg-gray-50 p-4 rounded-lg">
            <h4 class="font-semibold text-primary-900 mb-2">⚖️ İtiraz Hakkı</h4>
            <p class="text-sm">İşlenen verilerin münhasıran otomatik sistemler ile analiz edilmesi suretiyle aleyhinize bir sonuç doğmasına itiraz etme</p>
          </div>
          
          <div class="bg-gray-50 p-4 rounded-lg">
            <h4 class="font-semibold text-primary-900 mb-2">💰 Tazminat Hakkı</h4>
            <p class="text-sm">Kanuna aykırı olarak işlenmesi sebebiyle zarara uğraması halinde zararın giderilmesini talep etme</p>
          </div>
        </div>
        
        <div class="bg-accent-50 border-l-4 border-accent-500 p-4 mt-6">
          <p class="font-semibold text-primary-900 mb-2">Başvuru Yöntemi:</p>
          <p class="text-sm mb-2">
            Haklarınızı kullanmak için kimliğinizi tespit edici belgeler ile birlikte 
            aşağıdaki yöntemlerle başvurabilirsiniz:
          </p>
          <ul class="text-sm list-disc pl-6 space-y-1">
            <li><strong>E-posta:</strong> cemreklima35@gmail.com (kayıtlı elektronik posta ile)</li>
            <li><strong>Yazılı Başvuru:</strong> Barış, 152/4. Sk. no:5 B, 35370 Buca/İzmir</li>
          </ul>
          <p class="text-sm mt-2">
            Başvurularınız en geç <strong>30 gün içinde</strong> ücretsiz olarak 
            sonuçlandırılacaktır. İşlemin maliyet gerektirmesi halinde, 
            Kişisel Verileri Koruma Kurulu tarafından belirlenen tarifedeki ücret alınabilir.
          </p>
        </div>
      `
    },
    {
      id: 'cerezler',
      title: '8. Çerezler (Cookies)',
      icon: HiOutlineDocumentText,
      content: `
        <p class="mb-4">
          Web sitemiz, kullanıcı deneyimini iyileştirmek ve site performansını analiz etmek 
          amacıyla çerezler kullanmaktadır.
        </p>
        
        <h4 class="font-semibold text-primary-900 mb-2 mt-4">Kullanılan Çerez Türleri:</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li><strong>Zorunlu Çerezler:</strong> Sitenin çalışması için gerekli temel çerezler</li>
          <li><strong>Performans Çerezleri:</strong> Site kullanım istatistikleri (anonim)</li>
          <li><strong>Fonksiyonel Çerezler:</strong> Tercihlerinizin hatırlanması</li>
        </ul>
        
        <p class="mt-4">
          Tarayıcı ayarlarınızdan çerezleri kabul etmeme veya silme hakkına sahipsiniz. 
          Ancak bu durumda bazı site özelliklerinin düzgün çalışmaması mümkündür.
        </p>
      `
    },
    {
      id: 'degisiklikler',
      title: '9. Gizlilik Politikası Değişiklikleri',
      icon: HiOutlineDocumentText,
      content: `
        <p class="mb-4">
          Bu Gizlilik Politikası, yasal düzenlemelerdeki değişiklikler veya hizmetlerimizdeki 
          güncellemeler nedeniyle zaman zaman güncellenebilir.
        </p>
        <p class="mb-4">
          Önemli değişiklikler yapılması halinde, web sitemiz üzerinden veya e-posta yoluyla 
          bilgilendirileceksiniz.
        </p>
        <p>
          <strong>Son Güncellenme Tarihi:</strong> 15 Ekim 2024
        </p>
      `
    },
    {
      id: 'iletisim',
      title: '10. İletişim Bilgileri',
      icon: HiOutlineUserGroup,
      content: `
        <p class="mb-4">
          Gizlilik Politikamız veya kişisel verilerinizle ilgili sorularınız için bizimle 
          iletişime geçebilirsiniz:
        </p>
        
        <div class="bg-primary-50 p-6 rounded-lg">
          <h4 class="font-semibold text-primary-900 mb-4">Cemre Klima</h4>
          <ul class="space-y-2 text-sm">
            <li><strong>Adres:</strong> Barış, 152/4. Sk. no:5 B, 35370 Buca/İzmir</li>
            <li><strong>Telefon:</strong> <a href="tel:+905514175524" class="text-accent-600 hover:underline">0551 417 55 24</a></li>
            <li><strong>E-posta:</strong> <a href="mailto:cemreklima35@gmail.com" class="text-accent-600 hover:underline">cemreklima35@gmail.com</a></li>
            <li><strong>Çalışma Saatleri:</strong> Pazartesi - Cuma, 09:00 - 18:00</li>
          </ul>
        </div>
        
        <div class="bg-blue-50 border-l-4 border-blue-500 p-4 mt-6">
          <p class="text-sm">
            <strong>Kişisel Verileri Koruma Kurumu:</strong><br>
            KVKK kapsamındaki haklarınızla ilgili şirketimize yaptığınız başvurunun 
            reddedilmesi, verilen cevabın yetersiz bulunması veya süresinde 
            başvuruya cevap verilmemesi hallerinde, 
            <a href="https://www.kvkk.gov.tr" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">
              Kişisel Verileri Koruma Kurumu'na
            </a> 
            şikayette bulunabilirsiniz.
          </p>
        </div>
      `
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-20 md:pt-24">
      {/* Hero Section */}
      <div className="relative min-h-[40vh] sm:min-h-[50vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-accent-900">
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
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-12 sm:py-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-lg border border-white/20 rounded-full px-6 py-2 mb-8"
          >
            <HiOutlineShieldCheck className="w-5 h-5 text-accent-400" />
            <span className="text-white font-medium">KVKK Uyumlu</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            Gizlilik Politikası
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-base sm:text-lg md:text-xl text-gray-200 max-w-3xl mx-auto"
          >
            Kişisel verilerinizin korunması ve güvenliği bizim için önceliktir
          </motion.p>

          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-8"
          >
            <Link
              href="/"
              className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-lg border border-white/20 text-white px-6 py-3 rounded-full hover:bg-white/20 transition-all duration-200"
            >
              <HiOutlineArrowLeft className="w-5 h-5" />
              <span>Ana Sayfaya Dön</span>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <section className="py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {sections.map((section, index) => {
              const IconComponent = section.icon;
              return (
                <motion.div
                  key={section.id}
                  id={section.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="bg-white rounded-2xl shadow-lg p-6 md:p-8"
                >
                  <div className="flex items-start space-x-4 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-accent-500 to-accent-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-primary-900 flex-1">
                      {section.title}
                    </h2>
                  </div>
                  <div
                    className="prose prose-sm md:prose-base max-w-none text-gray-700 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: section.content }}
                  />
                </motion.div>
              );
            })}
          </div>

          {/* Quick Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 bg-gradient-to-br from-primary-900 to-primary-800 rounded-2xl p-8 text-white text-center"
          >
            <h3 className="text-2xl font-bold mb-4">Sorularınız mı var?</h3>
            <p className="mb-6 text-gray-200">
              Gizlilik politikamız veya kişisel verilerinizle ilgili her türlü sorunuz için bizimle iletişime geçin
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-accent-500 to-accent-600 text-white px-8 py-4 rounded-full hover:shadow-lg hover:shadow-accent-500/50 transition-all duration-200 font-semibold"
            >
              <span>İletişime Geç</span>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

