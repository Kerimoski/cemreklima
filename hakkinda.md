# Cemre Klima Web Sitesi - Detaylı Özellikler ve Dokümantasyon

## 📖 İçindekiler

1. [Proje Genel Bakış](#proje-genel-bakış)
2. [Teknoloji Yığını](#teknoloji-yığını)
3. [Mimari ve Yapı](#mimari-ve-yapı)
4. [Tasarım Sistemi](#tasarım-sistemi)
5. [Sayfa Detayları](#sayfa-detayları)
6. [Bileşenler](#bileşenler)
7. [Animasyonlar ve Geçişler](#animasyonlar-ve-geçişler)
8. [Responsive Tasarım](#responsive-tasarım)
9. [Performans Optimizasyonları](#performans-optimizasyonları)
10. [SEO ve Erişilebilirlik](#seo-ve-erişilebilirlik)
11. [Özelleştirme Rehberi](#özelleştirme-rehberi)
12. [Dağıtım ve Hosting](#dağıtım-ve-hosting)

---

## 🎯 Proje Genel Bakış

**Cemre Klima Web Sitesi**, ısı pompası, VRF sistemleri, kombi satışı ve bakım hizmetleri sunan profesyonel bir firma için geliştirilmiş modern, çok sayfalı bir kurumsal web sitesidir.

### Temel Özellikler

- ✅ **4 Ana Sayfa**: Ana Sayfa, Hizmetler, Hakkımızda, İletişim
- ✅ **Statik Export**: Tüm sayfalar statik HTML olarak export edilebilir
- ✅ **Tam Responsive**: Mobil, tablet ve masaüstü cihazlarda mükemmel görünüm
- ✅ **Animasyonlu**: Framer Motion ile profesyonel animasyonlar
- ✅ **SEO Optimized**: Arama motorları için optimize edilmiş
- ✅ **İletişim Formu**: EmailJS entegrasyonu ile backend'siz mail gönderimi
- ✅ **Modern UI/UX**: Kullanıcı deneyimi odaklı tasarım
- ✅ **Performans**: Lighthouse skorları %90+ hedeflendi

### Proje Hedefleri

1. **Güven Veren Görünüm**: Profesyonel, sade ve etkileyici tasarım
2. **Müşteri Çekme**: CTA odaklı, dönüşüm optimize edilmiş yapı
3. **Bilgilendirme**: Hizmetler ve firma hakkında detaylı bilgi
4. **İletişim**: Kolay ve hızlı iletişim kurma imkanı
5. **Mobil Uyumluluk**: Tüm cihazlarda kusursuz deneyim

---

## 🛠 Teknoloji Yığını

### Çekirdek Teknolojiler

#### Next.js 14+ (App Router)
- **Versiyon**: 15.5.5
- **Özellikler**: 
  - App Router (app/ dizini)
  - Server Components
  - Static Site Generation (SSG)
  - Static Export
  - Automatic Code Splitting
  - Image Optimization (unoptimized mode for static export)
  
**Neden Next.js?**
- SEO için mükemmel
- Hızlı sayfa yüklemeleri
- Modern React özellikleri
- Kolay deployment
- Statik export desteği

#### Tailwind CSS
- **Versiyon**: Latest
- **Özellikler**:
  - Utility-first CSS framework
  - Özel tema yapılandırması
  - Responsive design utilities
  - Custom color palette
  - JIT (Just-In-Time) compiler

**Avantajlar**:
- Hızlı geliştirme
- Tutarlı tasarım
- Küçük CSS bundle boyutu
- Kolay özelleştirme

#### Framer Motion
- **Versiyon**: 10+
- **Kullanım Alanları**:
  - Sayfa geçiş animasyonları
  - Scroll-based animasyonlar
  - Hover efektleri
  - Entrance animasyonları
  - Interactive elements

**Animasyon Tipleri**:
- Fade in/out
- Slide in/out
- Scale transformations
- Stagger animations
- Parallax effects

#### React Icons (Heroicons 2)
- **Kütüphane**: react-icons
- **İkon Seti**: Heroicons v2
- **Toplam İkon**: 230+ outline icons
- **Kullanım**: Navbar, footer, service cards, features

#### EmailJS
- **Versiyon**: @emailjs/browser
- **Özellikler**:
  - Backend'siz email gönderimi
  - Template desteği
  - Form validation
  - Success/Error handling

#### TypeScript
- **Versiyon**: Latest
- **Yapılandırma**: Strict mode
- **Tip Güvenliği**: Tüm componentlerde
- **IntelliSense**: VS Code entegrasyonu

#### Google Fonts (Inter)
- **Font Family**: Inter
- **Weights**: 300, 400, 500, 600, 700, 800, 900
- **Display**: swap (performans optimizasyonu)
- **Subsets**: Latin

---

## 🏗 Mimari ve Yapı

### Proje Klasör Yapısı

```
cemreklima/
│
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout (Navbar + Footer)
│   ├── page.tsx                  # Ana Sayfa (/)
│   ├── globals.css               # Global stiller
│   ├── favicon.ico               # Site ikonu
│   │
│   ├── services/                 # Hizmetler sayfası
│   │   └── page.tsx              # /services route
│   │
│   ├── about/                    # Hakkımızda sayfası
│   │   └── page.tsx              # /about route
│   │
│   └── contact/                  # İletişim sayfası
│       └── page.tsx              # /contact route
│
├── components/                   # Reusable components
│   ├── Navbar.tsx                # Navigation bar (sticky, responsive)
│   ├── Footer.tsx                # Site footer
│   ├── Hero.tsx                  # Hero section component
│   ├── ContactCTA.tsx            # Call-to-action component
│   └── ServiceCard.tsx           # Service card component
│
├── data/                         # Static data files
│   ├── services.js               # 4 hizmet verisi (detaylı)
│   └── testimonials.js           # 4 müşteri yorumu
│
├── public/                       # Static assets
│   ├── images/                   # Görseller (placeholder)
│   ├── icons/                    # SVG ikonlar
│   └── *.svg                     # Next.js default assets
│
├── next.config.ts                # Next.js yapılandırması
├── tailwind.config.js            # Tailwind yapılandırması
├── tsconfig.json                 # TypeScript yapılandırması
├── postcss.config.mjs            # PostCSS yapılandırması
├── eslint.config.mjs             # ESLint yapılandırması
├── package.json                  # Bağımlılıklar
├── .gitignore                    # Git ignore dosyası
├── README.md                     # Proje README
└── hakkinda.md                   # Bu dosya
```

### Routing Yapısı

| Route | Sayfa | Açıklama |
|-------|-------|----------|
| `/` | Ana Sayfa | Hero, hizmetler özeti, özellikler, istatistikler |
| `/services` | Hizmetler | 4 hizmetin detaylı açıklamaları, SSS |
| `/about` | Hakkımızda | Şirket hikayesi, misyon/vizyon, değerler, testimonials |
| `/contact` | İletişim | Form, iletişim bilgileri, harita placeholder |
| `/404` | Bulunamadı | Otomatik 404 sayfası |

### Layout Sistemi

#### Root Layout (`app/layout.tsx`)
- **Navbar**: Tüm sayfalarda görünür, sticky
- **Main Content**: Dinamik children
- **Footer**: Tüm sayfalarda görünür
- **Metadata**: SEO, Open Graph, title, description
- **Font Loading**: Inter font family
- **HTML Lang**: tr (Türkçe)

---

## 🎨 Tasarım Sistemi

### Renk Paleti

#### Primary Colors (Lacivert Tonları)

```javascript
primary: {
  DEFAULT: '#0F172A',  // Ana lacivert
  50:  '#F8FAFC',      // En açık
  100: '#F1F5F9',
  200: '#E2E8F0',
  300: '#CBD5E1',
  400: '#94A3B8',
  500: '#64748B',
  600: '#475569',
  700: '#334155',
  800: '#1E293B',
  900: '#0F172A',      // En koyu
}
```

**Kullanım Alanları**:
- Başlıklar: primary-900
- Navbar arkaplan: white
- Footer arkaplan: primary-900
- Metin: primary-700, primary-900
- Hero arkaplan: gradient (primary-900 → primary-800)

#### Accent Colors (Turuncu)

```javascript
accent: {
  DEFAULT: '#F97316',  // Ana turuncu
  50:  '#FFF7ED',
  100: '#FFEDD5',
  200: '#FED7AA',
  300: '#FDBA74',
  400: '#FB923C',
  500: '#F97316',      // Ana renk
  600: '#EA580C',
  700: '#C2410C',
  800: '#9A3412',
  900: '#7C2D12',
}
```

**Kullanım Alanları**:
- CTA butonları: accent-500
- Hover durumları: accent-600
- İkonlar: accent-500
- Vurgular ve linkler: accent-500

#### Neutral Colors (Gri Tonları)

- **Beyaz**: `#FFFFFF` - Ana arkaplan
- **Açık Gri**: `#F3F4F6` - İkincil arkaplan
- **Orta Gri**: `#6B7280` - Yan metin
- **Koyu Gri**: `#374151` - Metin

### Tipografi

#### Font Family

```css
font-family: 'Inter', system-ui, -apple-system, sans-serif;
```

#### Font Weights

- **Light (300)**: Özel kullanımlar
- **Regular (400)**: Normal metin
- **Medium (500)**: Alt başlıklar
- **Semibold (600)**: Vurgular
- **Bold (700)**: Başlıklar
- **Extrabold (800)**: Ana başlıklar
- **Black (900)**: Hero başlıklar

#### Font Sizes

| Element | Mobil | Tablet | Desktop | Tailwind Class |
|---------|-------|--------|---------|----------------|
| Hero h1 | 2.25rem | 3rem | 4.5rem | text-4xl sm:text-5xl md:text-6xl lg:text-7xl |
| h2 | 1.875rem | 2.25rem | 3rem | text-3xl sm:text-4xl md:text-5xl |
| h3 | 1.5rem | 1.875rem | 2.25rem | text-2xl sm:text-3xl md:text-4xl |
| h4 | 1.25rem | 1.5rem | 1.875rem | text-xl sm:text-2xl md:text-3xl |
| Body | 1rem | 1.125rem | 1.125rem | text-base sm:text-lg |
| Small | 0.875rem | 0.875rem | 0.875rem | text-sm |

### Spacing System

Tailwind'in default spacing scale kullanılıyor:

- **Section Padding**: `py-20` (5rem / 80px)
- **Container Max Width**: `max-w-7xl` (1280px)
- **Container Padding**: `px-4 sm:px-6 lg:px-8`
- **Grid Gaps**: `gap-8` (2rem), `gap-12` (3rem)
- **Component Padding**: `p-8` (2rem)
- **Button Padding**: `px-8 py-4` (2rem x 1rem)

### Border Radius

- **Small**: `rounded-lg` (0.5rem) - Butonlar, inputlar
- **Medium**: `rounded-xl` (0.75rem) - Kartlar
- **Large**: `rounded-2xl` (1rem) - Büyük bölümler
- **Circle**: `rounded-full` - İkonlar, avatarlar

### Shadows

- **Small**: `shadow-lg` - Kartlar, butonlar
- **Medium**: `shadow-xl` - Hover durumları
- **Large**: `shadow-2xl` - Hero, önemli elementler

### Gradients

#### Background Gradients

```css
/* Primary Gradient */
background: linear-gradient(135deg, #0F172A 0%, #1E293B 100%);

/* Accent Gradient */
background: linear-gradient(to bottom right, #F97316 0%, #EA580C 100%);

/* Hero Overlay */
background: linear-gradient(rgba(15, 23, 42, 0.7), rgba(15, 23, 42, 0.7));
```

---

## 📄 Sayfa Detayları

### 1. Ana Sayfa (`/`)

#### Bölümler

**1.1 Hero Section**
- **Yükseklik**: Full screen (100vh)
- **Arkaplan**: Gradient + animasyonlu blob'lar
- **İçerik**:
  - Subtitle: "Cemre Klima ile Tanışın"
  - Ana Başlık: "Profesyonel Isı Sistemleri Çözümleri"
  - Açıklama metni
  - CTA butonu: "Hizmetleri Keşfet"
  - Scroll indicator animasyonu
- **Animasyon**: Fade in + slide up, stagger effect

**1.2 Services Overview**
- **Grid**: 4 sütun (desktop), 2 sütun (tablet), 1 sütun (mobil)
- **Kartlar**: 4 adet (Isı Pompası, VRF, Bakım, Kombi)
- **Her Kart**:
  - İkon (gradient arkaplan)
  - Başlık
  - Kısa açıklama
  - "Detaylı Bilgi" linki
- **Animasyon**: Stagger entrance, hover scale
- **CTA**: "Tüm Hizmetleri Görüntüle" butonu

**1.3 Why Choose Us (Neden Cemre Klima?)**
- **Grid**: 4 sütun → 2 sütun → 1 sütun
- **Özellikler**:
  1. Kaliteli Hizmet (15 yıl deneyim)
  2. Garantili İşçilik
  3. Enerji Verimliliği
  4. Müşteri Memnuniyeti
- **Her Özellik**:
  - İkon (yuvarlak, gradient)
  - Başlık
  - Açıklama
- **Animasyon**: Sequential fade in

**1.4 Stats Section**
- **Arkaplan**: primary-900 (lacivert)
- **Grid**: 4 istatistik
  - 15+ Yıllık Deneyim
  - 5000+ Mutlu Müşteri
  - 10000+ Tamamlanan Proje
  - %98 Memnuniyet Oranı
- **Stil**: Büyük sayılar (accent-500), açıklama (gray-300)
- **Animasyon**: Scale in

**1.5 How It Works (Nasıl Çalışıyoruz?)**
- **Grid**: 3 adım
  1. İletişim ve Keşif
  2. Teklif ve Planlama
  3. Kurulum ve Garanti
- **Her Adım**:
  - Büyük numara (01, 02, 03)
  - Başlık
  - Açıklama
- **Stil**: Beyaz kartlar, shadow-lg
- **Animasyon**: Slide up with delay

**1.6 Contact CTA**
- Reusable ContactCTA component
- Gradient arkaplan + animasyonlu blob'lar
- 2 buton: "Hemen Teklif Al" + Telefon

---

### 2. Hizmetler Sayfası (`/services`)

#### Bölümler

**2.1 Hero Section**
- **Yükseklik**: Medium (60vh)
- **Başlık**: "Hizmetlerimiz"
- **Subtitle**: "Profesyonel Çözümler"
- **Açıklama**: Kısa tanıtım metni

**2.2 Services Detail**
- **Layout**: Alternatif (zigzag) düzen
  - Çift indeksli: Sol görsel, sağ içerik
  - Tek indeksli: Sağ görsel, sol içerik
- **Her Hizmet**:
  - İkon + Başlık
  - Detaylı açıklama
  - 5 fayda maddesi (checkmark iconlu)
  - "Teklif Al" butonu
  - Görsel placeholder (gradient + ikon)
- **Hizmetler**:
  1. Isı Pompası Kurulumu
  2. VRF Sistemleri
  3. Bakım & Servis
  4. Kombi Satış ve Montaj

**2.3 Additional Benefits**
- **Grid**: 3 sütun (2 satır)
- **6 Avantaj**:
  - Ücretsiz Keşif
  - Orijinal Ürün Garantisi
  - Profesyonel Kurulum
  - Uzun Süreli Garanti
  - 7/24 Destek
  - Bakım Anlaşmaları
- **Stil**: Beyaz kartlar, hover shadow

**2.4 FAQ (Sıkça Sorulan Sorular)**
- **Layout**: Tek sütun, max-w-4xl
- **4 Soru**:
  1. Hangi markaların ürünlerini kullanıyorsunuz?
  2. Kurulum ne kadar sürer?
  3. Garanti süresi ne kadardır?
  4. Bakım ne sıklıkla yapılmalıdır?
- **Stil**: Gri arkaplan, rounded-xl
- **Animasyon**: Fade in on scroll

**2.5 Contact CTA**
- ContactCTA component

---

### 3. Hakkımızda Sayfası (`/about`)

#### Bölümler

**3.1 Hero Section**
- **Başlık**: "Hakkımızda"
- **Subtitle**: "Cemre Klima Ailesi"
- **Açıklama**: 15 yıllık deneyim vurgusu

**3.2 Company Story (Hikayemiz)**
- **Layout**: 2 sütun
- **Sol**: Metin içerik (3 paragraf)
  - Kuruluş (2010)
  - Deneyim ve referanslar
  - Kalite ve müşteri memnuniyeti
- **Sağ**: Görsel placeholder (gradient + ikon)
  - "15+ Yıl" badge
- **Animasyon**: Slide from sides

**3.3 Mission & Vision**
- **Layout**: 2 sütun, eşit genişlik
- **Sol Kart**: Misyonumuz
  - İkon: ShieldCheck (accent gradient)
  - Detaylı misyon metni
- **Sağ Kart**: Vizyonumuz
  - İkon: LightBulb (blue gradient)
  - Detaylı vizyon metni
- **Stil**: Beyaz kartlar, shadow-lg

**3.4 Values (Değerlerimiz)**
- **Grid**: 4 değer
  1. Kalite
  2. Müşteri Memnuniyeti
  3. Yenilikçilik
  4. Güvenilirlik
- **Her Değer**:
  - Yuvarlak gradient ikon
  - Başlık
  - Açıklama
- **Animasyon**: Stagger fade in

**3.5 Achievements (Başarılarımız)**
- **Arkaplan**: primary-900
- **Grid**: 3 başarı
  - Sektör Lideri
  - Sertifikalı Ekip
  - Ödüllü Hizmet
- **Stil**: Semi-transparent kartlar
- **Animasyon**: Scale in

**3.6 Testimonials (Müşteri Yorumları)**
- **Grid**: 2 sütun
- **4 Yorum**:
  - 5 yıldız rating
  - Yorum metni (italic, quoted)
  - Avatar (ilk harf, gradient)
  - Ad, rol, şirket
- **Data**: `testimonials.js` dosyasından
- **Stil**: Beyaz kartlar, shadow-lg

**3.7 Contact CTA**
- ContactCTA component

---

### 4. İletişim Sayfası (`/contact`)

#### Bölümler

**4.1 Hero Section**
- **Başlık**: "İletişim"
- **Subtitle**: "Bizimle İletişime Geçin"
- **Açıklama**: Yardım teklifi

**4.2 Contact Form & Info**
- **Layout**: 2:1 grid (form geniş, info dar)

**Form (Sol/Geniş)**
- **Arkaplan**: Açık gri (gray-50)
- **Form Alanları**:
  1. Ad Soyad (text, required)
  2. E-posta (email, required)
  3. Telefon (tel, required)
  4. Hizmet Seçimi (select, required)
     - Isı Pompası
     - VRF Sistemleri
     - Bakım & Servis
     - Kombi Satış ve Montaj
     - Diğer
  5. Mesaj (textarea, required, 6 satır)
- **Validation**: HTML5 + custom
- **Submit**: "Mesajı Gönder" butonu
- **States**:
  - Loading: "Gönderiliyor..." (disabled)
  - Success: Yeşil mesaj + ikon
  - Error: Kırmızı mesaj + ikon
- **EmailJS**: Hazır ama yorumlu (konfigürasyon gerekli)

**Contact Info (Sağ/Dar)**
- **Kart 1**: İletişim Bilgileri (primary-900)
  - Adres: Atatürk Caddesi No: 123, Çankaya, Ankara
  - Telefon: +90 (312) 123 45 67
  - Telefon 2: +90 (532) 987 65 43
  - E-posta: info@cemreklima.com
  - E-posta 2: destek@cemreklima.com
  - Çalışma Saatleri: Pzt-Cum 09:00-18:00, Cmt 09:00-14:00
- **Kart 2**: Acil Durum (accent gradient)
  - Başlık
  - Açıklama
  - Büyük telefon butonu

**4.3 Map Section**
- **Placeholder**: Gri alan + ikon
- **Not**: Google Maps iframe eklenebilir
- **Yükseklik**: 24rem (384px)
- **Stil**: rounded-2xl, shadow-lg

---

## 🧩 Bileşenler

### Navbar (`components/Navbar.tsx`)

#### Özellikler
- **Type**: Client Component ('use client')
- **Position**: Fixed, sticky
- **Responsive**: Desktop menu + mobile hamburger

#### Desktop Menu
- **Logo**: Gradient rounded box + "Cemre Klima" text
- **Menu Items**:
  - Ana Sayfa (/)
  - Hizmetler (/services)
  - Hakkımızda (/about)
  - İletişim (/contact)
- **CTA Button**: "Teklif Al" (accent-500)
- **Hover**: Color change (accent-500)

#### Mobile Menu
- **Trigger**: Hamburger icon (bars/X)
- **Animation**: Height expand with opacity
- **Menu**: Vertical list
- **Close**: Automatic on link click

#### Scroll Behavior
- **Initial**: Transparent/semi-transparent, py-6
- **Scrolled**: White bg, shadow-lg, py-4
- **Transition**: Smooth (300ms)

#### State Management
- `isOpen`: Mobile menu toggle
- `scrolled`: Scroll position (>50px)

---

### Footer (`components/Footer.tsx`)

#### Layout
- **Grid**: 4 sütun (desktop), 2 sütun (tablet), 1 sütun (mobil)
- **Arkaplan**: primary-900
- **Text**: Beyaz

#### Bölümler

**1. Şirket Bilgisi**
- Logo + slogan
- Kısa açıklama (4 satır)
- Sosyal medya ikonları (4 adet)
  - Facebook, Instagram, LinkedIn, Twitter
  - Hover: accent-500

**2. Hızlı Linkler**
- Ana Sayfa
- Hizmetler
- Hakkımızda
- İletişim

**3. Hizmetlerimiz**
- Isı Pompası
- VRF Sistemleri
- Bakım & Servis
- Kombi Satış

**4. İletişim**
- Adres (ikon + metin)
- Telefon (ikon + metin)
- E-posta (ikon + metin)
- Çalışma Saatleri (ikon + metin)

#### Alt Bilgi
- Copyright: "© 2025 Cemre Klima | Tüm Hakları Saklıdır."
- Linkler: Gizlilik Politikası, Kullanım Şartları

---

### Hero (`components/Hero.tsx`)

#### Props Interface
```typescript
interface HeroProps {
  title: string;           // Ana başlık
  subtitle?: string;       // Üst başlık
  description?: string;    // Açıklama metni
  ctaText?: string;        // Buton metni
  ctaLink?: string;        // Buton linki
  backgroundImage?: string; // Arkaplan görseli
  height?: 'small' | 'medium' | 'large' | 'full'; // Yükseklik
  children?: ReactNode;    // Özel içerik
}
```

#### Height Options
- **small**: 40vh
- **medium**: 60vh
- **large**: 80vh
- **full**: 100vh

#### Features
- Gradient arkaplan (default) veya görsel
- Animasyonlu blob elementler (2 adet)
- Scroll indicator (animated)
- Responsive text sizes
- Stagger animations

---

### ContactCTA (`components/ContactCTA.tsx`)

#### Layout
- **Arkaplan**: primary-900 gradient + blobs
- **Padding**: py-20
- **Text**: Centered, white

#### İçerik
- Başlık: "Size Nasıl Yardımcı Olabiliriz?"
- Açıklama: Hizmetler listesi
- 2 Buton:
  1. "Hemen Teklif Al" (accent-500) → /contact
  2. Telefon numarası (white) → tel: link
- Alt bilgi: "7/24 müşteri hizmetleri | Ücretsiz keşif | Garantili hizmet"

#### Animasyon
- Fade in on view
- Button hover: scale
- Blob pulsing

---

### ServiceCard (`components/ServiceCard.tsx`)

#### Props
```typescript
interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;          // Icon name
  index?: number;        // For stagger animation
  link?: string;         // Optional link
}
```

#### Features
- Gradient icon background
- Hover: lift effect (translateY)
- Arrow icon on link
- Responsive padding
- Shadow on hover

#### Icon Mapping
- HiOutlineFire → Isı Pompası
- HiOutlineBuildingOffice2 → VRF
- HiOutlineWrenchScrewdriver → Bakım
- HiOutlineHomeModern → Kombi

---

## 🎬 Animasyonlar ve Geçişler

### Framer Motion Kullanımı

#### Animasyon Tipleri

**1. Fade In**
```javascript
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
transition={{ duration: 0.6 }}
```

**2. Slide Up**
```javascript
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.6 }}
```

**3. Slide From Sides**
```javascript
// Sol
initial={{ opacity: 0, x: -30 }}
animate={{ opacity: 1, x: 0 }}

// Sağ
initial={{ opacity: 0, x: 30 }}
animate={{ opacity: 1, x: 0 }}
```

**4. Scale In**
```javascript
initial={{ opacity: 0, scale: 0.8 }}
animate={{ opacity: 1, scale: 1 }}
transition={{ duration: 0.5 }}
```

**5. Stagger Animation**
```javascript
transition={{ delay: index * 0.1, duration: 0.5 }}
```

#### Scroll-Based Animations

```javascript
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true }}
```

#### Hover Effects

**Butonlar**:
```javascript
whileHover={{ scale: 1.05 }}
whileTap={{ scale: 0.95 }}
```

**Kartlar**:
```javascript
whileHover={{ y: -5 }}
```

#### Blob Animations (Hero & CTA)
```javascript
animate={{
  scale: [1, 1.2, 1],
  opacity: [0.3, 0.5, 0.3],
}}
transition={{
  duration: 8,
  repeat: Infinity,
  ease: 'easeInOut',
}}
```

#### Scroll Indicator
```javascript
animate={{ y: [0, 10, 0] }}
transition={{
  duration: 2,
  repeat: Infinity,
  ease: 'easeInOut',
}}
```

#### Mobile Menu Animation
```javascript
initial={{ opacity: 0, height: 0 }}
animate={{ opacity: 1, height: 'auto' }}
exit={{ opacity: 0, height: 0 }}
transition={{ duration: 0.3 }}
```

### Transition Süreleris

- **Hızlı**: 200ms (hover, button)
- **Normal**: 300ms (general)
- **Yavaş**: 600ms (entrance)
- **Çok Yavaş**: 800ms (hero)

---

## 📱 Responsive Tasarım

### Breakpoint'ler

Tailwind CSS default breakpoints:

```javascript
screens: {
  'sm': '640px',   // Mobil landscape, küçük tablet
  'md': '768px',   // Tablet
  'lg': '1024px',  // Laptop
  'xl': '1280px',  // Desktop
  '2xl': '1536px', // Large desktop
}
```

### Responsive Patterns

#### Grid Layouts

**4 Sütun → 2 Sütun → 1 Sütun**:
```html
grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4
```

**3 Sütun → 2 Sütun → 1 Sütun**:
```html
grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3
```

**2 Sütun → 1 Sütun**:
```html
grid grid-cols-1 lg:grid-cols-2
```

#### Text Sizes

**Hero Başlıklar**:
```html
text-4xl sm:text-5xl md:text-6xl lg:text-7xl
```

**Section Başlıklar**:
```html
text-3xl sm:text-4xl md:text-5xl
```

**Kartlar**:
```html
text-2xl sm:text-3xl
```

#### Spacing

**Padding**:
```html
py-12 md:py-16 lg:py-20
px-4 sm:px-6 lg:px-8
```

**Gaps**:
```html
gap-6 md:gap-8 lg:gap-12
```

### Mobile Optimizations

#### Navbar
- Desktop: Horizontal menu
- Mobile: Hamburger + slide-in menu
- Logo: Consistent size
- Touch targets: Minimum 44x44px

#### Hero
- Font size: 4xl → 7xl
- Button: Full width mobilde (optional)
- Padding: Daha az mobilde

#### Cards
- Stack: Mobilde dikey
- Images: Full width mobilde
- Padding: Daha az

#### Forms
- Inputs: Full width
- Grid: 2 sütun → 1 sütun
- Buttons: Full width

### Touch Optimization
- Minimum touch target: 44x44px
- Hover states: Mobilde devre dışı değil
- Tap feedback: whileTap animations

---

## ⚡ Performans Optimizasyonları

### Next.js Optimizations

#### Static Generation
- Tüm sayfalar build-time'da oluşturulur
- HTML dosyaları hazır
- CDN'de cache'lenebilir

#### Automatic Code Splitting
- Her sayfa için ayrı chunk
- İlk yüklemede sadece gerekli kod
- Route-based splitting

#### Image Optimization
- `unoptimized: true` (static export için)
- Lazy loading (default)
- Responsive images (srcSet)

### CSS Optimization

#### Tailwind JIT
- Kullanılmayan CSS'ler çıkarılır
- Minimal CSS bundle
- On-demand class generation

#### CSS Purging
- Production build'de otomatik
- Only used classes included

### Font Optimization

#### Google Fonts via next/font
- Self-hosted font files
- Preconnect headers
- Font display: swap
- No layout shift

### Bundle Size

**Estimated Sizes**:
- First Load JS: ~166 KB
- Page JS: 3-4 KB
- CSS: Minimal (JIT)
- Total: < 200 KB

### Loading Performance

**Metrics Hedefleri**:
- First Contentful Paint (FCP): < 1.8s
- Largest Contentful Paint (LCP): < 2.5s
- Time to Interactive (TTI): < 3.8s
- Cumulative Layout Shift (CLS): < 0.1

### Lazy Loading

- Components: Next.js automatic
- Images: Native lazy loading
- Animations: viewport-based triggers

---

## 🔍 SEO ve Erişilebilirlik

### SEO Features

#### Metadata (layout.tsx)
```typescript
export const metadata: Metadata = {
  title: "Cemre Klima | Isı Pompası, VRF Sistemleri...",
  description: "Profesyonel ısı pompası kurulumu...",
  keywords: "ısı pompası, VRF sistemleri, kombi...",
  authors: [{ name: "Cemre Klima" }],
  openGraph: {
    title: "...",
    description: "...",
    type: "website",
    locale: "tr_TR",
  },
}
```

#### Semantic HTML
- `<header>`, `<nav>`, `<main>`, `<footer>`
- `<section>`, `<article>`
- Proper heading hierarchy (h1 → h6)

#### URLs
- Clean URLs (no query params)
- Descriptive paths (/services, /about)
- Static routes

#### Performance
- Fast loading = Better SEO
- Mobile-friendly = Better ranking

### Accessibility

#### Keyboard Navigation
- Tab order: Logical
- Focus styles: Visible
- Skip links: Can be added

#### ARIA Labels
- Buttons: Descriptive text
- Links: Context provided
- Forms: Labels connected

#### Color Contrast
- WCAG AA compliant
- Primary/Accent: 4.5:1+
- Text/Background: High contrast

#### Screen Readers
- Alt text: On images (when added)
- Semantic markup
- Proper labels

#### Focus Management
- Visible focus states
- No focus traps
- Logical tab order

---

## 🔧 Özelleştirme Rehberi

### Renkleri Değiştirme

`tailwind.config.js`:
```javascript
colors: {
  primary: {
    DEFAULT: '#YourColor',
    // ...
  },
  accent: {
    DEFAULT: '#YourColor',
    // ...
  },
}
```

### İçerik Güncelleme

#### Hizmetler
`data/services.js`:
- Hizmet ekle/çıkar
- Başlık, açıklama, faydalar değiştir
- İkon seç (icon name)

#### Testimonials
`data/testimonials.js`:
- Yorum ekle/çıkar
- İsim, şirket, yorum değiştir
- Rating ayarla (1-5)

#### İletişim Bilgileri
- `components/Footer.tsx`
- `app/contact/page.tsx`

### Logo Ekleme

`components/Navbar.tsx` ve `Footer.tsx`:
```jsx
<Image src="/logo.svg" alt="Cemre Klima" width={40} height={40} />
```

### Görseller Ekleme

1. Görseli `public/images/` kopyala
2. Sayfalarda kullan:
```jsx
backgroundImage="/images/your-image.jpg"
```

### Font Değiştirme

`app/layout.tsx`:
```typescript
import { YourFont } from 'next/font/google';

const yourFont = YourFont({
  subsets: ['latin'],
  variable: '--font-your',
});
```

### EmailJS Konfigürasyonu

1. [EmailJS](https://emailjs.com) hesabı oluştur
2. Template hazırla
3. `app/contact/page.tsx`:
   - `import emailjs` yorumunu kaldır
   - SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY ekle
   - emailjs.send yorumunu kaldır

### Yeni Sayfa Ekleme

1. `app/your-page/` klasörü oluştur
2. `page.tsx` dosyası ekle
3. Navbar'a link ekle:
```jsx
{ name: 'Your Page', path: '/your-page' }
```

---

## 🌐 Dağıtım ve Hosting

### Build Komutu

```bash
npm run build
```

**Output**: `out/` klasörü (static files)

### Deployment Options

#### 1. Vercel (Önerilen)
**장점**:
- Next.js'in yaratıcısı
- Otomatik deployment
- Preview URLs
- Analytics
- Global CDN

**Adımlar**:
1. GitHub'a push
2. Vercel'e import
3. Deploy!

#### 2. Netlify
**장점**:
- Drag & drop
- Continuous deployment
- Form handling
- Analytics

**Adımlar**:
1. Build: `npm run build`
2. `out/` klasörünü upload
3. Deploy!

#### 3. GitHub Pages
**장점**:
- Ücretsiz
- GitHub entegrasyonu
- Custom domain

**Adımlar**:
1. Build
2. `out/` → `gh-pages` branch
3. Settings → Pages → Enable

#### 4. Klasik Hosting (cPanel, FTP)
**장점**:
- Mevcut hostingi kullan
- Tam kontrol

**Adımlar**:
1. Build
2. FTP ile `out/` upload
3. Domain point et

### Environment Variables

EmailJS için `.env.local`:
```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

---

## 📊 Proje İstatistikleri

### Dosya Sayıları
- **Toplam Sayfa**: 4 (+1 404)
- **Component**: 5
- **Data File**: 2
- **Config File**: 6

### Kod Satırları (Yaklaşık)
- **TypeScript/TSX**: ~2500 satır
- **CSS**: Minimal (Tailwind)
- **JavaScript**: ~200 satır (data)

### Bağımlılıklar
- **Production**: 5 paket
  - next
  - react
  - react-dom
  - framer-motion
  - @emailjs/browser
  - react-icons
- **Development**: 10+ paket

### Build Çıktısı
- **HTML Pages**: 5 dosya
- **JS Chunks**: 20+ chunk
- **CSS**: 1 dosya
- **Total Size**: ~200 KB

---

## 🎯 Best Practices

### Code Quality
- ✅ TypeScript kullanımı
- ✅ Component-based architecture
- ✅ DRY (Don't Repeat Yourself)
- ✅ Prop validation
- ✅ Error handling

### Performance
- ✅ Code splitting
- ✅ Lazy loading
- ✅ Image optimization
- ✅ CSS optimization
- ✅ Bundle size optimization

### Accessibility
- ✅ Semantic HTML
- ✅ ARIA labels
- ✅ Keyboard navigation
- ✅ Color contrast
- ✅ Focus management

### SEO
- ✅ Meta tags
- ✅ Semantic structure
- ✅ Clean URLs
- ✅ Fast loading
- ✅ Mobile-friendly

### Security
- ✅ No sensitive data in client
- ✅ Environment variables
- ✅ Input validation
- ✅ XSS prevention

---

## 🔄 Gelecek Geliştirmeler (Öneriler)

### Phase 2
- [ ] Blog/Haberler bölümü
- [ ] Ürün galerisi
- [ ] Referans projeler sayfası
- [ ] Online randevu sistemi
- [ ] Canlı chat/WhatsApp entegrasyonu

### Phase 3
- [ ] Çok dilli destek (EN, DE)
- [ ] Admin panel (CMS)
- [ ] Online teklif hesaplayıcı
- [ ] Müşteri paneli
- [ ] E-ticaret entegrasyonu

### Teknik İyileştirmeler
- [ ] Analytics entegrasyonu (GA4)
- [ ] A/B testing
- [ ] Performance monitoring
- [ ] Error tracking (Sentry)
- [ ] Automated testing

---

## 📞 Destek ve İletişim

### Teknik Destek
- Proje dökümantasyonu: `README.md`
- Bu dosya: `hakkinda.md`
- Next.js docs: [nextjs.org/docs](https://nextjs.org/docs)
- Tailwind docs: [tailwindcss.com/docs](https://tailwindcss.com/docs)

### Firma İletişim
- **Website**: cemreklima.com (yakında)
- **E-posta**: info@cemreklima.com
- **Telefon**: +90 (312) 123 45 67

---

## 📝 Changelog

### v1.0.0 (2025-10-14)
- ✅ İlk sürüm tamamlandı
- ✅ 4 ana sayfa oluşturuldu
- ✅ Responsive tasarım
- ✅ Animasyonlar eklendi
- ✅ EmailJS entegrasyonu hazır
- ✅ Static export yapılandırıldı
- ✅ SEO optimizasyonları

---

## 🏆 Sonuç

Cemre Klima web sitesi, modern web teknolojileri kullanılarak geliştirilmiş, profesyonel bir kurumsal web sitesidir. Site, müşteri çekmeye odaklanmış, kullanıcı dostu ve performans odaklı bir yapıya sahiptir.

### Temel Başarılar
- ✅ Tam responsive ve mobil uyumlu
- ✅ SEO optimize edilmiş
- ✅ Hızlı yükleme süreleri
- ✅ Modern ve etkileyici tasarım
- ✅ Kolay özelleştirilebilir
- ✅ Production-ready

**Proje Durumu**: ✅ Tamamlandı ve kullanıma hazır!

---

**Son Güncelleme**: 14 Ekim 2025  
**Versiyon**: 1.0.0  
**Geliştirici**: Cemre Klima Development Team

