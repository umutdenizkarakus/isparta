/**
 * ISPARTA TERAS EVLERİ — Form Gönderim Webhook (Google Apps Script)
 * Versiyon 2: GET parametresi ile gönderim (CORS sorunsuz çalışır)
 */

function doGet(e) {
  try {
    const params = e.parameter || {};

    // Form verisi varsa Sheets'e yaz
    if (params.name) {
      const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

      const row = [
        new Date(),                                              // Tarih
        params.name          || '',                              // Ad Soyad
        params.email         || '',                              // E-posta
        params.phone         || '',                              // Telefon
        params.city          || '',                              // Şehir
        params.marketingConsent === 'true' ? 'EVET' : 'HAYIR', // Pazarlama İzni
        params.source        || 'web'                           // Kaynak
      ];

      sheet.appendRow(row);

      // OPSİYONEL: Her başvuruda e-posta bildirimi
      // Etkinleştirmek için: alttaki 11 satırın başındaki // işaretlerini kaldırın
      // const NOTIFY_EMAIL = 'info@ispartaterasevleri.com';
      // MailApp.sendEmail({
      //   to: NOTIFY_EMAIL,
      //   subject: 'Yeni Başvuru: ' + params.name,
      //   htmlBody:
      //     '<h3>Isparta Teras Evleri — Yeni Form Başvurusu</h3>' +
      //     '<p><b>Ad Soyad:</b> ' + (params.name  || '-') + '</p>' +
      //     '<p><b>E-posta:</b> '  + (params.email || '-') + '</p>' +
      //     '<p><b>Telefon:</b> '  + (params.phone || '-') + '</p>' +
      //     '<p><b>Şehir:</b> '    + (params.city  || '-') + '</p>' +
      //     '<p><b>Pazarlama:</b> '+ (params.marketingConsent === 'true' ? 'EVET' : 'HAYIR') + '</p>'
      // });
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
