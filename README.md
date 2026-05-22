# Isparta Teras Evleri — Landing Page

Lavanta bahçesi kıyısında, ruhsatı hazır eko-turizm imarlı arsa yatırım projesi için tek sayfalık tanıtım/lead toplama sitesi.

🌐 **Canlı:** https://ispartaterasevleri.com (yayın sonrası)
🌐 **GitHub Pages:** https://ANIL.github.io/isparta-teras-evleri/ (sahibi tarafından güncellenecek)

## Teknik Yığın

Vanilla HTML / CSS / JavaScript. Framework, build adımı, paket yöneticisi yok. Doğrudan bir statik host üzerinde çalışır.

```
index.html        — sayfa yapısı + tüm bölümler
index.css         — design system (mor/altın koyu tema)
app.js            — etkileşim mantığı (form, etap sekmeleri, FAQ, modal, vs.)
robots.txt        — arama motoru izinleri
sitemap.xml       — site haritası
```

## Çalıştırma

Hiçbir build gerekmiyor. Yerel olarak çalıştırmak için:

```bash
python3 -m http.server 8765
# Tarayıcıda: http://localhost:8765
```

veya VS Code "Live Server" eklentisi.

## Form Akışı

Formdaki başvurular Google Apps Script webhook'una GET parametreleri ile gönderilir, bağlı bir Google Sheets dosyasına satır olarak yazılır.

- Endpoint: `app.js` içindeki `APPS_SCRIPT_URL` sabiti
- Sheets şeması: Tarih · Ad Soyad · E-posta · Telefon · Şehir · Pazarlama İzni · Kaynak
- Apps Script kodu: `google-apps-script.gs` dosyasında (referans amaçlı)

Form verisi yön değişikliği gerekirse `APPS_SCRIPT_URL` ve `google-apps-script.gs` ikisini birden güncelle.

## Yayın

`DEPLOY.md` dosyası cPanel üzerinden yayına alma talimatlarını içerir.

Alternatif olarak GitHub Pages, Cloudflare Pages, Netlify veya herhangi bir statik host doğrudan çalıştırır — kod değişikliği gerekmez.

## Yapılacaklar (siteyi tamamlamak için)

- [ ] Unsplash placeholder görsellerinin yerine gerçek proje render/fotoğraflarını koy
- [ ] Logo dosyasını ekle, favicon'u güncelle (şu an inline SVG "I" harfli geçici)
- [ ] KVKK metnini avukatla son haline getir (modal içeriği şablon)
- [ ] WhatsApp `wa.me/904440982` linkindeki numarayı gerçek cep numarasıyla değiştir (444'lü hatlar WhatsApp'a uygun değil)
- [ ] Google Analytics 4 Measurement ID'sini `index.html` head bölümündeki yorum bloğuna ekle ve yorumları aç
- [ ] (Opsiyonel) Meta Pixel için aynı işlem
- [ ] Google Search Console'a kayıt ve `sitemap.xml` bildirimi

## Erişilebilirlik & SEO

- Skip link + `aria-*` etiketleri
- `prefers-reduced-motion` desteği
- Schema.org `RealEstateListing` JSON-LD
- Open Graph + Twitter Card meta etiketleri
- Canonical URL
- Sitemap + robots.txt

## İletişim Bilgilerini Güncelleme

| Bilgi | Dosya | Aranan ifade |
|-------|-------|--------------|
| Telefon | `index.html` | `444 0 982` |
| E-posta | `index.html` | `info@ispartaterasevleri.com` |
| WhatsApp | `index.html` | `wa.me/904440982` |
| Apps Script URL | `app.js` | `APPS_SCRIPT_URL =` |

## Lisans

Tüm hakları Isparta Teras Evleri projesine aittir.
