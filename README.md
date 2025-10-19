# Cemre Klima - Profesyonel Isı Sistemleri Web Sitesi

Modern, profesyonel ve etkileyici bir web sitesi. Isı pompası, VRF sistemleri, kombi satışı ve bakım hizmetleri sunan Cemre Klima için geliştirilmiştir.

## 🚀 Özellikler

- ✨ Modern ve responsive tasarım
- 🎨 Tailwind CSS ile profesyonel görünüm
- 🎬 Framer Motion ile akıcı animasyonlar
- 📧 EmailJS ile iletişim formu entegrasyonu
- 📱 Mobil, tablet ve masaüstü uyumlu
- ⚡ Next.js 14+ ile yüksek performans
- 🎯 SEO optimize edilmiş
- 📦 Statik export desteği

## 🛠 Teknoloji Yığını

- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: React Icons (Heroicons 2)
- **Email**: EmailJS
- **Language**: TypeScript
- **Font**: Inter (Google Fonts)

## 📁 Proje Yapısı

\`\`\`
cemreklima/
├── app/
│   ├── layout.tsx          # Ana layout (Navbar, Footer)
│   ├── page.tsx            # Ana Sayfa
│   ├── services/
│   │   └── page.tsx        # Hizmetler Sayfası
│   ├── about/
│   │   └── page.tsx        # Hakkımızda Sayfası
│   ├── contact/
│   │   └── page.tsx        # İletişim Sayfası
│   └── globals.css         # Global stiller
├── components/
│   ├── Navbar.tsx          # Navigasyon bileşeni
│   ├── Footer.tsx          # Footer bileşeni
│   ├── Hero.tsx            # Hero bölüm bileşeni
│   ├── ContactCTA.tsx      # CTA bileşeni
│   └── ServiceCard.tsx     # Hizmet kartı bileşeni
├── data/
│   ├── services.js         # Hizmet verileri
│   └── testimonials.js     # Müşteri yorumları
├── public/
│   ├── images/             # Görseller
│   └── icons/              # İkonlar
├── next.config.ts          # Next.js yapılandırması
├── tailwind.config.js      # Tailwind yapılandırması
└── package.json
\`\`\`

## 🎨 Renk Paleti

- **Birincil (Lacivert)**: `#0F172A` - Güven ve profesyonellik
- **İkincil (Beyaz)**: `#FFFFFF` - Arka plan ve yazı
- **Vurgu (Turuncu)**: `#F97316` - CTA butonları ve vurgular
- **Açık Gri**: `#F3F4F6` - Alt arka plan
- **Koyu Gri**: `#6B7280` - Yan metin

## 📄 Sayfalar

### 1. Ana Sayfa (/)
- Hero bölümü
- Hizmetler özeti
- Neden Cemre Klima?
- İstatistikler
- Nasıl çalışıyoruz?
- İletişim CTA

### 2. Hizmetler (/services)
- Tüm hizmetler detaylı
- Isı Pompası Kurulumu
- VRF Sistemleri
- Bakım & Servis
- Kombi Satış ve Montaj
- SSS bölümü

### 3. Hakkımızda (/about)
- Şirket hikayesi
- Misyon ve vizyon
- Değerlerimiz
- Başarılarımız
- Müşteri testimoniyal'ları

### 4. İletişim (/contact)
- İletişim formu (EmailJS)
- İletişim bilgileri
- Çalışma saatleri
- Harita (placeholder)

## 🚀 Kurulum

### Gereksinimler

- Node.js 18+
- npm veya yarn

### Adımlar

1. **Bağımlılıkları yükleyin:**

\`\`\`bash
npm install
\`\`\`

2. **EmailJS Konfigürasyonu (İsteğe Bağlı):**

\`app/contact/page.tsx\` dosyasında EmailJS kimlik bilgilerinizi ekleyin:

\`\`\`typescript
const SERVICE_ID = 'YOUR_SERVICE_ID';
const TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
\`\`\`

EmailJS hesabı oluşturmak için: [https://www.emailjs.com/](https://www.emailjs.com/)

3. **Geliştirme sunucusunu başlatın:**

\`\`\`bash
npm run dev
\`\`\`

4. **Tarayıcıda açın:**

[http://localhost:3000](http://localhost:3000)

## 📦 Derleme ve Dağıtım

### Geliştirme

\`\`\`bash
npm run dev
\`\`\`

### Production Build

\`\`\`bash
npm run build
\`\`\`

### Statik Export

\`\`\`bash
npm run build
\`\`\`

Build işlemi tamamlandığında \`out/\` klasöründe statik dosyalarınız hazır olacaktır.

### Dağıtım Seçenekleri

- **Vercel** (Önerilen): [vercel.com](https://vercel.com)
- **Netlify**: [netlify.com](https://netlify.com)
- **GitHub Pages**: Statik hosting
- **Klasik Hosting**: \`out/\` klasörünü FTP ile yükleyin

## 🎨 Özelleştirme

### Renkler

\`tailwind.config.js\` dosyasından renkleri özelleştirebilirsiniz:

\`\`\`javascript
colors: {
  primary: {
    DEFAULT: '#0F172A',
    // ...
  },
  accent: {
    DEFAULT: '#F97316',
    // ...
  },
}
\`\`\`

### İçerik

- **Hizmetler**: \`data/services.js\`
- **Testimoniyal'lar**: \`data/testimonials.js\`
- **İletişim Bilgileri**: \`components/Footer.tsx\` ve \`app/contact/page.tsx\`

### Görseller

Görsellerinizi \`public/images/\` klasörüne ekleyin ve ilgili sayfalarda kullanın.

## 📱 Responsive Tasarım

Site tüm cihazlarda mükemmel görünüm sağlar:

- **Mobil**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Masaüstü**: 1024px+

## 🔧 Sorun Giderme

### Build Hatası

Eğer build sırasında hata alırsanız:

\`\`\`bash
rm -rf .next node_modules
npm install
npm run build
\`\`\`

### TypeScript Hataları

TypeScript strict mode kapalı tutulabilir:

\`tsconfig.json\`:
\`\`\`json
{
  "compilerOptions": {
    "strict": false
  }
}
\`\`\`

## 📞 Destek

Sorularınız için:
- E-posta: info@cemreklima.com
- Telefon: +90 (312) 123 45 67

## 📝 Lisans

© 2025 Cemre Klima. Tüm hakları saklıdır.

## 🙏 Teşekkürler

Bu proje aşağıdaki harika araçlar kullanılarak geliştirilmiştir:
- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [React Icons](https://react-icons.github.io/react-icons/)
- [EmailJS](https://www.emailjs.com/)
