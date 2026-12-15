# Eryaman Acil Kurs — Web Sitesi (v2)

Tek dosyalık `eryaman_acil_kurs_web_sitesi.html` sayfasının HTML / CSS / JS olarak ayrılmış, yeni bölümler eklenmiş sürümü.

## Klasör Yapısı

```
eryaman-acil-kurs-v2/
├── index.html              Ana sayfa (sadece HTML, içinde stil ya da script yok)
├── kvkk.html               KVKK aydınlatma metni (formdaki onay kutusu buraya bağlanır)
├── 404.html                "Sayfa bulunamadı" sayfası
├── css/
│   └── style.css           Sitenin tüm stilleri (Tailwind'den derlenmiş, hazır)
├── js/
│   └── main.js             Tüm etkileşimler (menü, hesaplayıcı, geri sayım, form...)
├── src/
│   └── input.css           CSS kaynak dosyası (özel stiller burada yazılır)
├── assets/
│   ├── favicon.svg         Tarayıcı sekmesi ikonu
│   ├── video/              Acil Kütüphane videosu
│   └── img/
│       ├── logo.svg        Kurum logosu (yuvarlak)
│       ├── acil-kurs-yazi.png  Başlıktaki ACİL KURS yazı logosu
│       ├── galeri/         Kütüphane fotoğrafları
│       └── kadro/          Öğretmen fotoğrafları buraya
├── tailwind.config.js      Renk paleti (carbon, sun, gold), yazı tipleri, gölgeler
├── package.json            CSS derleme komutları
├── robots.txt, sitemap.xml Arama motorları için
└── site.webmanifest        Telefonda "Ana ekrana ekle" desteği
```

## Çalıştırma

Ek kurulum gerekmez: `index.html` dosyasını tarayıcıda açın ya da VS Code'da **Live Server** ile `Go Live` deyin.

## CSS'i Düzenleme

`css/style.css` hazır derlenmiş dosyadır. İki yol var:

1. **Kolay yol:** Küçük değişiklikleri doğrudan `css/style.css` içinde yapın.
2. **Doğru yol (Tailwind):** HTML'e yeni Tailwind sınıfı eklediyseniz ya da `src/input.css`'i değiştirdiyseniz CSS'i yeniden derleyin:
   ```bash
   npm install       # ilk seferde bir kez
   npm run dev       # kaydettikçe otomatik derler
   npm run build     # tek seferlik derleme
   ```
   > Derleme `css/style.css`'i baştan yazar; bu yüzden 2. yolu kullanıyorsanız değişiklikleri `src/input.css`'e yazın.

## Yeni Eklenen Bölümler

| Bölüm | Açıklama |
|---|---|
| Açık/Kapalı durumu | Üst barda saate göre otomatik değişir (09:00–22:00) |
| Sınav geri sayımı | 2027 TYT (19 Haziran) ve LGS (13 Haziran) canlı sayaç + rakamlarla kurum |
| Kayıt süreci | 4 adım: görüşme → seviye tespit → deneme dersi → yol haritası |
| Başarılarımız | 2026 YKS rakamları (Instagram Gurur Tablomuz): 6 öğrenci ilk 10 bin, 25 öğrenci ilk 50 bin |
| Acil Kütüphane | Instagram'daki kütüphane videosu (assets/video) + videodan alınmış 6 fotoğraf (assets/img/galeri), büyütme özellikli |
| Bursluluk bandı | Bursluluk sınavı / erken kayıt çağrısı |
| Duyurular | 2 duyuru kartı (YKS & LGS 2027 tarihleri) + açılır detay penceresi |
| S.S.S. | 4 yeni soru eklendi (toplam 8) |
| Form | İletişim tercihi, KVKK onayı, telefon doğrulama, WhatsApp ile gönder |
| Diğer | Sosyal medya ikonları, yukarı çık butonu, aktif menü vurgusu, kaydırma animasyonları, SEO (Open Graph + Google yapılandırılmış veri), erişilebilirlik iyileştirmeleri |

## Yayınlamadan Önce Doldurulması Gerekenler

- [ ] **Sosyal medya linkleri**: Instagram (@eryamanacilkurs) bağlandı; `youtube.com/` ve `facebook.com/` adreslerini kurumun hesaplarıyla değiştirin.
- [ ] **WhatsApp numarası**: Şu an sabit hat (`903122811005`). WhatsApp hattı bir cep numarasıysa `js/main.js` başındaki `KURUM.whatsapp` ile `index.html`'deki `wa.me/...` linklerini güncelleyin.
- [ ] **Alan adı**: `index.html`, `robots.txt`, `sitemap.xml` içindeki `www.eryamanacilkurs.com` yer tutucudur.
- [ ] **Paylaşım görseli**: `assets/img/og-image.png` (1200×630) ekleyin.
- [ ] **Form gönderimi**: Form şu an bilgileri bir sunucuya göndermiyor; onay mesajı gösterip WhatsApp ile gönderme seçeneği sunuyor. Gerçek gönderim için örn. [Formspree](https://formspree.io): `<form id="lead-form" action="https://formspree.io/f/XXXX" method="POST">` ve `main.js`'teki `e.preventDefault()` kısmını buna göre düzenleyin.
- [ ] **KVKK metni**: Genel bir şablondur; kurum unvanıyla güncelleyip kontrol ettirin.
- [ ] **Burs / kamp bilgileri**: Duyuru ve bursluluk bölümündeki kampanya metinlerini güncel kampanyaya göre düzenleyin.
