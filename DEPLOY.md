# Isparta Teras Evleri — Yayın Talimatları

Bu rehber, siteyi cPanel hostingine yükleyip canlıya almanız için adım adım talimatları içerir.

## Yüklenecek Dosyalar

Site şu dosyalardan oluşuyor (sadece bunları yükleyin):

```
✅ index.html
✅ index.css
✅ app.js
✅ robots.txt
✅ sitemap.xml
```

**Yüklenmeyecek olanlar:**
```
❌ google-apps-script.gs   (sadece referans, sunucuya gerekmez)
❌ DEPLOY.md               (bu dosya, kişisel notunuz)
❌ ISPART~1.PDF            (PDF, sadece referans)
```

---

## 1. Adım — Domain Hazırlığı

Eğer domain'inizi (örn. `ispartaterasevleri.com`) henüz cPanel'e yönlendirmediyseniz:

1. Domain satın aldığınız panele girin (GoDaddy, NameCheap, Natro, Turhost vb.)
2. **DNS Yönetimi** veya **Nameserver** bölümünü açın
3. Hosting firmanızdan aldığınız nameserver adreslerini girin:
   - Örn: `ns1.firmaadi.com` ve `ns2.firmaadi.com`
4. DNS güncellemesi 1-24 saat sürebilir, sabırlı olun

---

## 2. Adım — cPanel'e Giriş

1. Hosting firmanızın size verdiği panel URL'ini açın
   - Genelde: `https://siteniz.com:2083` veya `https://siteniz.com/cpanel`
2. Kullanıcı adı ve şifreyle giriş yapın

---

## 3. Adım — Dosyaları Yükleme

### Yöntem A: File Manager (Önerilen, kolay)

1. cPanel ana sayfasında **"File Manager" (Dosya Yöneticisi)** simgesine tıklayın
2. Sol panelden **`public_html`** klasörünü açın
   - ⚠️ Bu klasör web sitesinin ana dizinidir. Buraya koyduklarınız `siteadi.com/dosya` adresinden erişilebilir
3. Eğer içinde dosya varsa (örn. `default.html`, `cgi-bin`) bunları seçip **silmeyin** — sadece **kendi dosyalarınızı yükleyeceksiniz**, var olanların üstüne yazılabilir
4. Sağ üstte **"Upload" (Yükle)** butonuna basın
5. Bilgisayarınızdan şu 5 dosyayı seçin ve yükleyin:
   - `index.html`
   - `index.css`
   - `app.js`
   - `robots.txt`
   - `sitemap.xml`
6. Yükleme bittikten sonra geri dönün, dosyaların `public_html` içinde olduğunu kontrol edin

### Yöntem B: FTP (Filezilla vb.)

1. Hosting firmasından FTP bilgilerinizi alın (sunucu, kullanıcı, şifre, port)
2. FileZilla'yı açın → **Site Manager** → yeni site ekleyin
3. Bağlandıktan sonra sağ panelde `/public_html/` klasörüne girin
4. Sol panelden dosyaları sürükle-bırak ile sağa taşıyın

---

## 4. Adım — SSL (HTTPS) Etkinleştirme

Site **mutlaka https** üzerinden çalışmalı (Google sıralaması + güvenlik):

1. cPanel ana sayfasında **"SSL/TLS Status"** veya **"Let's Encrypt SSL"** simgesini bulun
2. Domain'inizi seçin
3. **"Run AutoSSL"** veya **"Issue"** butonuna basın
4. 5-10 dakika içinde otomatik sertifika kurulur
5. Tarayıcıda `https://ispartaterasevleri.com` açıldığında kilit ikonu görünmeli

Bazı paneller AutoSSL'i otomatik açar. Eğer "Force HTTPS Redirect" seçeneği varsa onu da aktifleştirin — `http://` adresleri otomatik `https://`'e yönlendirilir.

---

## 5. Adım — Doğrulama Testleri

Yayına aldıktan sonra şunları test edin:

| Test | Beklenen Sonuç |
|------|----------------|
| `https://ispartaterasevleri.com` | Site açılmalı, kilit ikonu görünmeli |
| Form gönderimi | Google Sheets'e veri düşmeli |
| WhatsApp butonu | WhatsApp Web/uygulama açılmalı |
| Telefon butonu | Mobilde tel uygulaması açılmalı |
| Harita | Google Maps embed çalışmalı |
| `https://ispartaterasevleri.com/robots.txt` | "User-agent: * Allow: /" görmeli |
| `https://ispartaterasevleri.com/sitemap.xml` | XML içerik görmeli |

---

## 6. Adım — Google'da Görünmek (SEO)

### Google Search Console'a kayıt

1. https://search.google.com/search-console adresine gidin
2. **"Mülk ekle" → URL ön eki** → `https://ispartaterasevleri.com/`
3. Doğrulama: **"HTML etiketi" yöntemini seçin** → verilen meta etiketi kopyalayın
4. Bana yapıştırırsanız `index.html`'in `<head>` bölümüne ekleyebilirim
5. Doğrulandıktan sonra **Site Haritaları → Sitemap ekle** → `sitemap.xml`

### Google Analytics 4 etkinleştirme

1. https://analytics.google.com → yeni hesap → yeni mülk oluşturun
2. **Veri Akışı (Data Stream)** → Web → URL'inizi girin
3. Size **G-XXXXXXXXXX** formatında bir **Measurement ID** verecek
4. `index.html` içinde `GA4-MEASUREMENT-ID` yazan 3 yeri bu ID ile değiştirin
5. Sitenin `<head>` içindeki **GA4 yorum bloğunu açın** (`<!--` ve `-->` işaretlerini kaldırın)
6. Dosyayı tekrar cPanel'e yükleyin

---

## 7. Adım — Sonradan Güncellemeler

Kodda bir değişiklik yaparsanız (örn. yeni görsel ekleme, metin düzeltme):

1. Bilgisayarınızda dosyayı düzenleyin
2. cPanel File Manager'da `public_html` klasörüne gidin
3. Eski dosyayı seçip **Delete** edin (veya direkt üstüne yazılmasını izleyin)
4. Yeni dosyayı **Upload** ile yükleyin
5. Tarayıcıda **Ctrl+F5** (zorla yenile) yapın — bazen cache temizlenmesi gerekir

---

## Sık Karşılaşılan Sorunlar

| Sorun | Çözüm |
|-------|-------|
| Site açılmıyor "Default Parking Page" çıkıyor | DNS yönlendirmesi henüz tamamlanmamış, 24 saat bekleyin |
| Stiller bozuk geliyor | `index.css` doğru yüklenmemiş olabilir, FileManager'da kontrol edin |
| "Not Secure" uyarısı | SSL sertifikası kurulmamış, Adım 4'ü yapın |
| Form gönderiyor ama Sheets'e yazmıyor | Apps Script dağıtımı eski olabilir, "Yeni sürüm" oluşturun |
| Harita yüklenmiyor | İframe filtreleme yapan bir güvenlik eklentiniz var, sayfa hâlâ çalışır |

---

## İletişim Bilgilerini Güncelleme

İleride değişebilecek bilgiler ve hangi dosyada oldukları:

| Bilgi | Dosya | Aranan ifade |
|-------|-------|--------------|
| Telefon | `index.html` | `444 0 982` (3 yer) |
| E-posta | `index.html` | `info@ispartaterasevleri.com` (2 yer) |
| Adres | `index.html` | `Gönen Mesire Alanı Yanı` |
| WhatsApp numarası | `index.html` | `wa.me/904440982` |
| Google Apps Script URL | `app.js` | `APPS_SCRIPT_URL =` |

**İpucu:** Bilgisayarınızda bir kod editörü kurmak isterseniz **Visual Studio Code** (ücretsiz) önerilir — `Ctrl+F` ile dosya içinde arama yapabilirsiniz.

---

## Backup (Yedekleme)

Önemli: Sheets'inizdeki başvuruları ve site dosyalarını **ayda bir kez yedekleyin**.

- **Site dosyaları:** cPanel → "Backup" → "Download a Home Directory Backup"
- **Sheets verisi:** Google Sheets → Dosya → İndir → CSV
