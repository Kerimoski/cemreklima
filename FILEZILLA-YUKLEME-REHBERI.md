# 📤 FileZilla ile Web Sitesi Yükleme Rehberi
## Cemre Klima - İzmir Isı Pompası & Klima Servisi

---

## ⚠️ ÖNEMLİ: En Yaygın Hata!

### ❌ YANLIŞ YÖNTEM:
```
/public_html/
  └── out/            ← YANLIŞ! Bu klasörü yüklemeyin!
      ├── index.html
      ├── _next/
      └── ...
```

### ✅ DOĞRU YÖNTEM:
```
/public_html/
  ├── index.html      ← DOĞRU! out/ klasörünün İÇİNDEKİLERİ yükleyin!
  ├── _next/
  ├── images/
  ├── about.html
  └── ...
```

---

## 📋 Adım Adım Yükleme Talimatları

### 1️⃣ Build Aldık (✅ YAPILDI)
```bash
npm run build
```
Bu komut `out/` klasörünü oluşturdu.

---

### 2️⃣ FileZilla'yı Aç ve Bağlan

**Hosting bilgilerinizi girin:**
- **Host:** ftp.sitenizadresi.com (veya IP)
- **Username:** FTP kullanıcı adınız
- **Password:** FTP şifreniz
- **Port:** 21 (genellikle)

**Bağlan'a tıklayın.**

---

### 3️⃣ Doğru Klasöre Git

**Sağ panel (sunucu):**
```
/ (root)
  └── public_html/     ← BURAYA girin!
      veya
  └── www/             ← veya BURAYA
      veya
  └── httpdocs/        ← veya BURAYA
```

**Not:** Hosting sağlayıcınıza göre isim değişir:
- **cPanel:** `public_html/`
- **Plesk:** `httpdocs/`
- **DirectAdmin:** `public_html/`

---

### 4️⃣ Eski Dosyaları Sil (İlk kez değilse)

**Sunucuda varsa şunları silin:**
- ❌ Eski `index.html`
- ❌ Eski `_next/` klasörü
- ❌ Eski site dosyaları

**⚠️ DİKKAT:** `.htaccess` varsa YEDEK ALIN, sonra silebilirsiniz.

---

### 5️⃣ OUT Klasörünün İÇİNDEKİLERİ Yükle

**Sol panel (bilgisayarınız):**
```
/Users/kerimoski/Desktop/cemreklima/out/
```

**Bu klasörü açın ve İÇİNDEKİ DOSYALARI seçin:**

#### ✅ Yüklenecek Dosyalar:
```
out/
  ├── .htaccess          ← Yeni eklendi (önemli!)
  ├── index.html         ← Ana sayfa
  ├── about.html
  ├── services.html
  ├── contact.html
  ├── calismalrimiz.html
  ├── gizlilik-politikasi.html
  ├── kullanim-sartlari.html
  ├── 404.html
  ├── favicon.ico
  ├── robots.txt         ← SEO için önemli
  ├── sitemap.xml        ← SEO için önemli
  ├── manifest.json
  ├── _next/             ← Tüm klasör
  ├── images/            ← Tüm klasör (87 fotoğraf)
  ├── icons/             ← Tüm klasör
  ├── file.svg
  ├── globe.svg
  ├── next.svg
  ├── vercel.svg
  └── window.svg
```

**Tüm dosyaları seçip sağ panel'e (public_html/) sürükleyin.**

---

### 6️⃣ Yükleme Sırasında

**FileZilla alt panelde göreceksiniz:**
```
✓ index.html yükleniyor... (100%)
✓ about.html yükleniyor... (100%)
✓ _next/static/chunks/... yükleniyor...
✓ images/WhatsApp Image... yükleniyor...
```

**Tüm dosyalar yüklenene kadar bekleyin.**

**Yaklaşık süre:** 2-5 dakika (internet hızınıza göre)

---

### 7️⃣ Yükleme Tamamlandıktan Sonra

**Sunucuda göreceğiniz yapı (public_html/):**
```
/public_html/
  ├── .htaccess
  ├── index.html
  ├── about.html
  ├── services.html
  ├── contact.html
  ├── calismalrimiz.html
  ├── gizlilik-politikasi.html
  ├── kullanim-sartlari.html
  ├── 404.html
  ├── favicon.ico
  ├── robots.txt
  ├── sitemap.xml
  ├── manifest.json
  ├── _next/
  │   ├── static/
  │   │   ├── chunks/
  │   │   └── css/
  │   └── ...
  ├── images/
  │   ├── WhatsApp Image 2025-10-15 at 11.59.10.jpeg
  │   ├── WhatsApp Image 2025-10-15 at 11.59.10 (1).jpeg
  │   └── ... (87 fotoğraf)
  └── icons/
```

---

### 8️⃣ Dosya İzinlerini Kontrol Et

**FileZilla'da her dosya/klasöre sağ tık → "Dosya İzinleri"**

#### Önerilen İzinler:
```
Dosyalar (.html, .css, .js, .jpg, vb.)
  ├── Sahibi: Read + Write (6)
  ├── Grup: Read (4)
  └── Diğerleri: Read (4)
  = 644

Klasörler (_next/, images/, vb.)
  ├── Sahibi: Read + Write + Execute (7)
  ├── Grup: Read + Execute (5)
  └── Diğerleri: Read + Execute (5)
  = 755
```

**Hızlı ayar:**
- Tüm dosyaları seç → Sağ tık → "Dosya İzinleri" → **644** gir
- Tüm klasörleri seç → Sağ tık → "Dosya İzinleri" → **755** gir

---

## 🌐 Test Etme

### 1. Tarayıcıda Açın
```
https://www.sitenizadresi.com
```

### 2. Sayfaları Test Edin
```
✓ Ana Sayfa: https://www.sitenizadresi.com/
✓ Hizmetler: https://www.sitenizadresi.com/services
✓ Çalışmalar: https://www.sitenizadresi.com/calismalrimiz
✓ Hakkımızda: https://www.sitenizadresi.com/about
✓ İletişim: https://www.sitenizadresi.com/contact
```

### 3. Görseller Yükleniyor mu?
```
✓ Logo görünüyor mu?
✓ Arka plan görselleri var mı?
✓ Çalışmalarımız sayfasında fotoğraflar yükleniyor mu?
```

### 4. Google Analytics Çalışıyor mu?
```
F12 → Console → "gtag" yazıp Enter
Hata yoksa Google Analytics aktif!
```

---

## ❓ Sorun Giderme

### 🔴 Problem: "Site açılmıyor - 404 hatası"
**Çözüm:**
1. `index.html` dosyası `public_html/` klasörünün içinde mi kontrol edin
2. Dosya adı tam olarak `index.html` mi? (büyük/küçük harf önemli)

---

### 🔴 Problem: "Ana sayfa açılıyor ama diğer sayfalar 404"
**Çözüm:**
1. `.htaccess` dosyasını yüklediğinizden emin olun
2. Hosting'de "mod_rewrite" modülü aktif mi kontrol edin (cPanel'den)

---

### 🔴 Problem: "CSS/Stiller yüklenmiyor - sayfa düz görünüyor"
**Çözüm:**
1. `_next/` klasörünü yüklediğinizden emin olun
2. Tarayıcı cache'ini temizleyin (Ctrl+Shift+R veya Cmd+Shift+R)
3. FileZilla'da `_next/static/` klasörünü kontrol edin

---

### 🔴 Problem: "Fotoğraflar yüklenmiyor"
**Çözüm:**
1. `images/` klasörünü yüklediğinizden emin olun
2. 87 fotoğrafın hepsi yüklendi mi kontrol edin
3. Dosya izinleri 644 mi?

---

### 🔴 Problem: "Google Analytics çalışmıyor"
**Çözüm:**
1. Google Analytics hesabınızda tracking ID doğru mu: `G-1JL7Q7E5D8`
2. Site yeni yayınlandıysa 24-48 saat bekleyin
3. Real-time bölümünü kontrol edin

---

## 📞 Acil Destek

**Hosting sağlayıcınızın destek hattını arayın:**
```
"Merhaba, web sitemi yükledim ama açılmıyor.
public_html klasörüne static HTML dosyaları yükledim.
mod_rewrite aktif mi kontrol edebilir misiniz?"
```

---

## ✅ Başarı Kontrolü

Site çalışıyorsa şunları görmelisiniz:

```
✅ Ana sayfa açılıyor
✅ Navbar menüsü çalışıyor
✅ Sayfalar arası geçişler sorunsuz
✅ Fotoğraflar yükleniyor
✅ Stil/tasarım düzgün
✅ Mobil görünüm responsive
✅ Telefon butonu tıklanabiliyor
✅ WhatsApp butonu çalışıyor
✅ İletişim formu gönderiliyor
✅ Google Analytics kayıt yapıyor
```

---

## 🎉 Tebrikler!

**Siteniz artık yayında!**

### Son Adımlar:

1. **Google Search Console'a kayıt yapın:**
   ```
   https://search.google.com/search-console
   Sitemap ekleyin: https://www.sitenizadresi.com/sitemap.xml
   ```

2. **Google Analytics'i kontrol edin:**
   ```
   https://analytics.google.com
   Real-time → Şu anda 1 aktif kullanıcı (siz!)
   ```

3. **Google My Business kaydı yapın:**
   ```
   https://business.google.com
   Adres: Barış, 152/4. Sk. no:5 B, 35370 Buca/İzmir
   ```

4. **Sosyal medyada paylaşın:**
   ```
   Instagram: @cemreklima35
   "Web sitemiz yayında! 🎉"
   ```

---

**İyi çalışmalar! 🚀**

Cemre Klima | İzmir Isı Pompası & Klima Servisi
☎ 0551 417 55 24

