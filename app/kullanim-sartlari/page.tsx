'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  HiOutlineDocumentText,
  HiOutlineScale,
  HiOutlineShieldExclamation,
  HiOutlineBuildingOffice2,
  HiOutlineArrowLeft,
} from 'react-icons/hi2';

export default function TermsOfServicePage() {
  const sections = [
    {
      id: 'genel',
      title: '1. Genel Hükümler',
      icon: HiOutlineDocumentText,
      content: `
        <p class="mb-4">
          İşbu Kullanım Şartları ("Sözleşme"), <strong>Cemre Klima</strong> ("Şirket", "biz", "bizim") 
          tarafından işletilen www.cemreklima.com web sitesinin kullanım koşullarını belirlemektedir.
        </p>
        <p class="mb-4">
          Bu web sitesine erişim sağlayarak veya siteyi kullanarak, işbu Kullanım Şartlarını 
          okuduğunuzu, anladığınızı ve kabul ettiğinizi beyan etmiş olursunuz.
        </p>
        
        <div class="bg-accent-50 border-l-4 border-accent-500 p-4 mt-4">
          <p class="text-sm text-primary-900">
            <strong>Şirket Bilgileri:</strong><br>
            Cemre Klima<br>
            Adres: Barış, 152/4. Sk. no:5 B, 35370 Buca/İzmir<br>
            E-posta: cemreklima35@gmail.com<br>
            Telefon: 0551 417 55 24<br>
            Faaliyet: Isıtma ve soğutma sistemleri satış, kurulum ve bakım hizmetleri
          </p>
        </div>
        
        <h4 class="font-semibold text-primary-900 mb-2 mt-4">1.1. Kapsam</h4>
        <p class="mb-4">
          Bu sözleşme, 6098 sayılı Türk Borçlar Kanunu, 6502 sayılı Tüketicinin Korunması 
          Hakkında Kanun, 6563 sayılı Elektronik Ticaretin Düzenlenmesi Hakkında Kanun ve 
          Mesafeli Sözleşmeler Yönetmeliği kapsamında düzenlenmiştir.
        </p>
      `
    },
    {
      id: 'tanimlar',
      title: '2. Tanımlar',
      icon: HiOutlineDocumentText,
      content: `
        <ul class="list-disc pl-6 space-y-2">
          <li><strong>Web Sitesi:</strong> www.cemreklima.com alan adından erişilen tüm sayfalar ve içerik</li>
          <li><strong>Kullanıcı:</strong> Web sitesine erişen ve/veya kullanan gerçek veya tüzel kişi</li>
          <li><strong>Hizmet:</strong> Şirket tarafından sunulan ısı pompası, VRF sistemleri, kombi satış/kurulum ve bakım hizmetleri</li>
          <li><strong>Müşteri:</strong> Şirket ile hizmet sözleşmesi akdeden gerçek veya tüzel kişi</li>
          <li><strong>İçerik:</strong> Web sitesinde yer alan tüm yazılı, görsel ve işitsel materyaller</li>
          <li><strong>Fikri Mülkiyet:</strong> Telif hakları, ticari markalar, patentler ve diğer fikri mülkiyet hakları</li>
        </ul>
      `
    },
    {
      id: 'kullanim',
      title: '3. Web Sitesinin Kullanımı',
      icon: HiOutlineDocumentText,
      content: `
        <h4 class="font-semibold text-primary-900 mb-2">3.1. Genel Kullanım Kuralları</h4>
        <p class="mb-4">Kullanıcı, web sitesini kullanırken aşağıdaki kurallara uymayı kabul eder:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Türkiye Cumhuriyeti yasalarına ve uluslararası hukuka uygun davranmak</li>
          <li>Başkalarının haklarına saygı göstermek</li>
          <li>Yanlış veya yanıltıcı bilgi vermemek</li>
          <li>Zararlı yazılım, virüs veya benzeri içerik yüklememek</li>
          <li>Sitenin güvenlik sistemlerini aşmaya çalışmamak</li>
          <li>Otomatik sistemler (bot, crawler) kullanarak içerik toplamaya çalışmamak</li>
          <li>Site işleyişini engellemeye veya yavaşlatmaya çalışmamak</li>
        </ul>
        
        <h4 class="font-semibold text-primary-900 mb-2 mt-4">3.2. Yasaklanmış Faaliyetler</h4>
        <p class="mb-4">Aşağıdaki faaliyetler kesinlikle yasaktır:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Ticari olmayan amaçlar dışında site içeriğini kullanmak</li>
          <li>Site içeriğini izinsiz kopyalamak, çoğaltmak veya dağıtmak</li>
          <li>Başka kullanıcıların kimliğine bürünmek</li>
          <li>Spam veya istenmeyen mesaj göndermek</li>
          <li>Fikri mülkiyet haklarını ihlal etmek</li>
          <li>Yasa dışı faaliyetlerde bulunmak</li>
        </ul>
        
        <div class="bg-red-50 border-l-4 border-red-500 p-4 mt-4">
          <p class="text-sm">
            <strong>Uyarı:</strong> Yukarıdaki kurallara aykırı davranışlar yasal takibata konu olabilir 
            ve hesabınızın/erişiminizin kalıcı olarak engellenmesine yol açabilir.
          </p>
        </div>
      `
    },
    {
      id: 'hizmetler',
      title: '4. Hizmet Şartları ve Koşulları',
      icon: HiOutlineBuildingOffice2,
      content: `
        <h4 class="font-semibold text-primary-900 mb-2">4.1. Hizmet Talebi ve Teklif</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Web sitesi üzerinden yapılan hizmet talepleri ön görüşme niteliğindedir</li>
          <li>Kesin teklif, keşif sonrası yazılı olarak sunulur</li>
          <li>Teklifler 15 gün süreyle geçerlidir (aksi belirtilmedikçe)</li>
          <li>Teklif kabul edilmeden hizmet sözleşmesi oluşmaz</li>
        </ul>
        
        <h4 class="font-semibold text-primary-900 mb-2 mt-4">4.2. Hizmet Sözleşmesi</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Hizmet sözleşmesi, teklif kabul edildikten sonra yazılı olarak düzenlenir</li>
          <li>Sözleşmede hizmet kapsamı, bedel, ödeme koşulları ve teslimat detayları yer alır</li>
          <li>Cayma hakkı, Mesafeli Sözleşmeler Yönetmeliği çerçevesinde geçerlidir</li>
          <li>Hizmetin başlamasından sonra cayma hakkı kullanılamaz</li>
        </ul>
        
        <h4 class="font-semibold text-primary-900 mb-2 mt-4">4.3. Fiyatlandırma ve Ödeme</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Tüm fiyatlar Türk Lirası (TL) üzerinden belirtilir ve KDV dahildir (aksi belirtilmedikçe)</li>
          <li>Fiyatlar, ödeme yapılana kadar değişiklik gösterebilir</li>
          <li>Ödeme yöntemleri: Nakit, banka havalesi/EFT, kredi kartı (anlaşmalı bankalar)</li>
          <li>Peşin veya taksitli ödeme seçenekleri mevcuttur</li>
        </ul>
        
        <h4 class="font-semibold text-primary-900 mb-2 mt-4">4.4. Teslimat ve Kurulum</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Teslimat/kurulum süresi, sözleşmede belirtilen tarih aralığındadır</li>
          <li>Mücbir sebepler (doğal afet, savaş, pandemi vb.) nedeniyle gecikmelerden Şirket sorumlu değildir</li>
          <li>Kurulum, yalnızca İzmir ili ve anlaşmalı bölgelerde yapılır</li>
          <li>Müşteri, kurulum için gerekli altyapıyı (elektrik, su, uygun mekan) sağlamakla yükümlüdür</li>
        </ul>
        
        <h4 class="font-semibold text-primary-900 mb-2 mt-4">4.5. Garanti ve Servis</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Ürünler, üretici firma garantisi ile birlikte teslim edilir</li>
          <li>İşçilik garantisi sözleşmede belirtilir (genellikle 1-2 yıl)</li>
          <li>Garanti kapsamı dışı arızalar ücretlidir</li>
          <li>Düzenli bakım anlaşmaları mevcuttur ve ayrıca düzenlenir</li>
        </ul>
      `
    },
    {
      id: 'cayma',
      title: '5. Cayma Hakkı (Tüketici İşlemleri)',
      icon: HiOutlineScale,
      content: `
        <p class="mb-4">
          6502 sayılı Tüketicinin Korunması Hakkında Kanun ve Mesafeli Sözleşmeler 
          Yönetmeliği uyarınca, tüketici sıfatına haiz müşteriler aşağıdaki şartlarda 
          cayma hakkına sahiptir:
        </p>
        
        <h4 class="font-semibold text-primary-900 mb-2 mt-4">5.1. Cayma Hakkı Süresi</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li><strong>Mal satışı:</strong> Malın teslim tarihinden itibaren 14 gün</li>
          <li><strong>Hizmet sözleşmeleri:</strong> Sözleşmenin imzalandığı tarihten itibaren 14 gün</li>
        </ul>
        
        <h4 class="font-semibold text-primary-900 mb-2 mt-4">5.2. Cayma Hakkı Kullanımı</h4>
        <p class="mb-4">Cayma hakkını kullanmak için:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Yazılı bildirim (e-posta, faks veya posta) yapılmalıdır</li>
          <li>E-posta: cemreklima35@gmail.com</li>
          <li>Posta: Barış, 152/4. Sk. no:5 B, 35370 Buca/İzmir</li>
        </ul>
        
        <h4 class="font-semibold text-primary-900 mb-2 mt-4">5.3. Cayma Hakkının Kullanılamadığı Durumlar</h4>
        <p class="mb-4">Mesafeli Sözleşmeler Yönetmeliği Madde 15 uyarınca, aşağıdaki durumlarda cayma hakkı kullanılamaz:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li><strong>Hizmet ifasının başladığı durumlar:</strong> Tüketicinin onayı ile hizmetin başlaması halinde</li>
          <li><strong>Özel üretim:</strong> Tüketicinin istekleri veya kişisel ihtiyaçları doğrultusunda hazırlanan mallar</li>
          <li><strong>Hijyen/sağlık:</strong> Ambalajı açılmış olan ve iade edilemeyecek ürünler</li>
          <li><strong>Kurulum sonrası:</strong> Kurulum yapılmış ve kullanıma başlanmış sistemler</li>
        </ul>
        
        <div class="bg-blue-50 border-l-4 border-blue-500 p-4 mt-4">
          <p class="text-sm">
            <strong>Önemli:</strong> Cayma hakkı kullanıldığında, ödenen bedel 14 gün içinde 
            tüketiciye iade edilir. Ancak, malın iadesine ilişkin kargo masrafları tüketiciye aittir. 
            Kurulum yapılmış sistemlerde söküm maliyeti müşteriye yansıtılabilir.
          </p>
        </div>
      `
    },
    {
      id: 'fikri-mulkiyet',
      title: '6. Fikri Mülkiyet Hakları',
      icon: HiOutlineScale,
      content: `
        <h4 class="font-semibold text-primary-900 mb-2">6.1. Telif Hakları</h4>
        <p class="mb-4">
          Web sitesindeki tüm içerik (metin, görsel, logo, tasarım, yazılım, veri tabanı vb.) 
          Cemre Klima'nın veya lisans verenlerin fikri mülkiyetidir ve 5846 sayılı Fikir ve 
          Sanat Eserleri Kanunu ile korunmaktadır.
        </p>
        
        <h4 class="font-semibold text-primary-900 mb-2 mt-4">6.2. Kullanım İzinleri</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li><strong>Kişisel Kullanım:</strong> Ticari olmayan, kişisel amaçlarla içeriği görüntüleyebilirsiniz</li>
          <li><strong>Yasak:</strong> İzinsiz kopyalama, çoğaltma, dağıtma, yayınlama, değiştirme</li>
          <li><strong>Ticari Kullanım:</strong> Yazılı izin gerektirir</li>
        </ul>
        
        <h4 class="font-semibold text-primary-900 mb-2 mt-4">6.3. Ticari Markalar</h4>
        <p class="mb-4">
          "Cemre Klima" adı, logosu ve diğer ticari markalar Şirket'e aittir. 
          İzinsiz kullanımı 6769 sayılı Sınai Mülkiyet Kanunu çerçevesinde suç teşkil eder.
        </p>
      `
    },
    {
      id: 'sorumluluk',
      title: '7. Sorumluluk Sınırlamaları',
      icon: HiOutlineShieldExclamation,
      content: `
        <h4 class="font-semibold text-primary-900 mb-2">7.1. İçerik Doğruluğu</h4>
        <p class="mb-4">
          Web sitesinde yer alan bilgilerin doğru ve güncel olması için çaba gösterilmektedir. 
          Ancak, içerikte yer alabilecek hatalar veya eksikliklerden Şirket sorumlu tutulamaz.
        </p>
        
        <h4 class="font-semibold text-primary-900 mb-2 mt-4">7.2. Hizmet Kesintileri</h4>
        <p class="mb-4">
          Web sitesinin kesintisiz veya hatasız çalışacağı garanti edilmez. Bakım, güncelleme 
          veya teknik sorunlar nedeniyle hizmet kesintileri yaşanabilir.
        </p>
        
        <h4 class="font-semibold text-primary-900 mb-2 mt-4">7.3. Üçüncü Taraf Bağlantıları</h4>
        <p class="mb-4">
          Web sitesinde yer alan dış bağlantılar (üçüncü taraf web siteleri) kolaylık amaçlıdır. 
          Bu sitelerin içeriğinden veya gizlilik politikalarından Şirket sorumlu değildir.
        </p>
        
        <h4 class="font-semibold text-primary-900 mb-2 mt-4">7.4. Dolaylı Zararlar</h4>
        <p class="mb-4">
          Şirket, web sitesinin kullanımından kaynaklanan dolaylı, arızi veya özel zararlardan 
          (kar kaybı, veri kaybı vb.) sorumlu tutulamaz.
        </p>
        
        <div class="bg-amber-50 border-l-4 border-amber-500 p-4 mt-4">
          <p class="text-sm">
            <strong>Not:</strong> Yukarıdaki sorumluluk sınırlamaları, Türk Hukuku'nun emredici 
            hükümlerine aykırı olduğu ölçüde geçerli değildir. Tüketici hakları her durumda korunur.
          </p>
        </div>
      `
    },
    {
      id: 'gizlilik',
      title: '8. Gizlilik ve Kişisel Verilerin Korunması',
      icon: HiOutlineDocumentText,
      content: `
        <p class="mb-4">
          Kişisel verilerinizin işlenmesi, saklanması ve korunması 
          <Link href="/gizlilik-politikasi" class="text-accent-600 hover:underline font-semibold">
            Gizlilik Politikamızda
          </Link> 
          detaylı olarak açıklanmıştır.
        </p>
        <p class="mb-4">
          Web sitesini kullanarak, Gizlilik Politikamızı okuduğunuzu ve kabul ettiğinizi beyan edersiniz.
        </p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Kişisel verileriniz KVKK (6698 sayılı Kanun) uyarınca işlenir</li>
          <li>Verileriniz üçüncü taraflarla paylaşılmaz (yasal zorunluluk hariç)</li>
          <li>Çerezler (cookies) kullanılmaktadır</li>
          <li>KVKK haklarınızı her zaman kullanabilirsiniz</li>
        </ul>
      `
    },
    {
      id: 'uyusmazlik',
      title: '9. Uyuşmazlık Çözümü',
      icon: HiOutlineScale,
      content: `
        <h4 class="font-semibold text-primary-900 mb-2">9.1. Uygulanacak Hukuk</h4>
        <p class="mb-4">
          İşbu Kullanım Şartları, Türkiye Cumhuriyeti yasalarına tabi olup, 
          bu yasalar çerçevesinde yorumlanacaktır.
        </p>
        
        <h4 class="font-semibold text-primary-900 mb-2 mt-4">9.2. Yetkili Mahkeme ve İcra Daireleri</h4>
        <p class="mb-4">
          İşbu sözleşmeden doğabilecek uyuşmazlıklarda, aşağıdaki kurumlar yetkilidir:
        </p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li><strong>Tüketici İşlemleri:</strong> İzmir Tüketici Hakem Heyetleri ve İzmir Tüketici Mahkemeleri</li>
          <li><strong>Ticari İşlemler:</strong> İzmir Mahkemeleri ve İcra Daireleri</li>
        </ul>
        
        <h4 class="font-semibold text-primary-900 mb-2 mt-4">9.3. Tüketici Hakemheyeti</h4>
        <div class="bg-blue-50 border-l-4 border-blue-500 p-4">
          <p class="text-sm mb-2">
            Tüketici sıfatına haiz müşterilerimiz, aşağıdaki parasal sınırlar dahilinde 
            ilçe/il tüketici hakem heyetlerine başvurabilir (2024 yılı için):
          </p>
          <ul class="text-sm list-disc pl-6 space-y-1">
            <li><strong>İlçe Tüketici Hakem Heyeti:</strong> 96.860 TL'ye kadar</li>
            <li><strong>İl Tüketici Hakem Heyeti:</strong> 96.860 TL - 193.730 TL arası</li>
            <li><strong>Bu tutarların üzeri:</strong> Tüketici Mahkemeleri</li>
          </ul>
          <p class="text-sm mt-2">
            <strong>İzmir Tüketici Hakem Heyeti İletişim:</strong><br>
            Adres: Ticaret İl Müdürlüğü, İzmir<br>
            ALO 175: Tüketici Danışma Hattı
          </p>
        </div>
      `
    },
    {
      id: 'degisiklikler',
      title: '10. Değişiklikler ve Güncellemeler',
      icon: HiOutlineDocumentText,
      content: `
        <p class="mb-4">
          Şirket, işbu Kullanım Şartlarını herhangi bir zamanda değiştirme hakkını saklı tutar. 
          Değişiklikler, web sitesinde yayımlandığı tarihte yürürlüğe girer.
        </p>
        <p class="mb-4">
          Önemli değişiklikler yapılması halinde, kullanıcılar e-posta veya site bildirimleri 
          ile bilgilendirilecektir.
        </p>
        <p class="mb-4">
          Web sitesini değişikliklerden sonra kullanmaya devam etmeniz, güncel Kullanım Şartlarını 
          kabul ettiğiniz anlamına gelir.
        </p>
        <p>
          <strong>Son Güncellenme Tarihi:</strong> 15 Ekim 2024
        </p>
      `
    },
    {
      id: 'iletisim',
      title: '11. İletişim Bilgileri',
      icon: HiOutlineBuildingOffice2,
      content: `
        <p class="mb-4">
          Kullanım Şartları veya hizmetlerimizle ilgili sorularınız için bizimle 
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
        
        <div class="bg-green-50 border-l-4 border-green-500 p-4 mt-6">
          <p class="text-sm">
            <strong>Tüketici Bilgilendirmesi:</strong><br>
            Şikayetleriniz için öncelikle Şirketimiz ile iletişime geçiniz. 
            Tatmin edici bir çözüm bulunamazsa, Ticaret Bakanlığı veya 
            Tüketici Hakem Heyetlerine başvurabilirsiniz.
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
            <HiOutlineScale className="w-5 h-5 text-accent-400" />
            <span className="text-white font-medium">Türk Hukuku Uyumlu</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            Kullanım Şartları
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-base sm:text-lg md:text-xl text-gray-200 max-w-3xl mx-auto"
          >
            Web sitemizi kullanırken uymanız gereken kurallar ve haklarınız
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
              Kullanım şartlarımız veya hizmetlerimizle ilgili her türlü sorunuz için bizimle iletişime geçin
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

