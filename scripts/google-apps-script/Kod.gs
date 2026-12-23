/**
 * HKMED Kariyer Mentörlüğü — site başvurularını Google Sheets'e yazan web uygulaması.
 *
 * Kurulum (tablonun sahibi yapar):
 *  1. "HKMED Kariyer Mentörlüğü Başvuruları" tablosunu açın → Uzantılar → Apps Komut Dosyası.
 *  2. Açılan düzenleyicideki kodu silip bu dosyanın tamamını yapıştırın, kaydedin.
 *  3. Dağıt → Yeni dağıtım → tür: Web uygulaması
 *       Yürütme yetkisi: Ben   |   Erişimi olanlar: Herkes
 *     → Dağıt, izinleri onaylayın, "Web uygulaması URL'si"ni (…/exec) kopyalayın.
 *  4. Bu adres sitede NEXT_PUBLIC_APPLICATION_ENDPOINT olarak tanımlanır.
 *
 * Kodu değiştirirseniz: Dağıt → Dağıtımları yönet → kalem → Sürüm: Yeni sürüm → Dağıt
 * (adres aynı kalır).
 */

/** Yazılacak sekme: "Başvurular" (adı değişse de kimliğiyle bulunur). */
var SHEET_ID = 0;
var SHEET_NAME = 'Başvurular';

/** Başlık adı → başvurudaki karşılığı. Sütunlar başlık adına göre bulunur, sırası önemli değil. */
var COLUMNS = {
  'Zaman Damgası': function (d) { return new Date(); },
  'Mentör/Menti': function (d) { return d.type === 'mentor' ? 'Mentör' : 'Menti'; },
  'Ad': function (d) { return d.firstName; },
  'Soyad': function (d) { return d.lastName; },
  'Telefon': function (d) { return d.phone; },
  'E-posta': function (d) { return d.email; },
  'Yaşadığı Şehir': function (d) { return d.city; },
  'HKFL Mezuniyet Yılı': function (d) { return Number(d.gradYear); },
  'Üniversite': function (d) { return d.university; },
  'Bölüm': function (d) { return d.department; },
  // Yalnızca menti.
  'Sınıf': function (d) { return d.classYear; },
  // Yalnızca mentör; LinkedIn isteğe bağlı.
  'Sektör': function (d) { return d.sector; },
  'LinkedIn': function (d) { return d.linkedin; },
  // Mentiler için programdan beklentileri, mentörler için mentiye katabilecekleri.
  'Beklenti / Katkı': function (d) { return d.answer; },
  // KVKK onaylarının kaydı.
  'Aydınlatma Metni': function (d) { return 'Okudum'; },
  'Açık Rıza': function (d) { return 'Onaylandı'; },
};

function doPost(e) {
  try {
    var body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    // Bot tuzağı doluysa sessizce başarılı dön, kaydetme.
    if (body.website) return json({ ok: true });
    var d = validate(body);
    if (d.error) return json({ ok: false, error: d.error });

    var lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      appendApplication(d);
    } finally {
      lock.releaseLock();
    }
    return json({ ok: true });
  } catch (err) {
    console.error(err);
    return json({ ok: false, error: 'Başvuru kaydedilemedi.' });
  }
}

/** Tarayıcıdan açıldığında çalıştığını göstermek için. */
function doGet() {
  return json({ ok: true, service: 'HKMED mentörlük başvuruları' });
}

function getSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheets = ss.getSheets();
  for (var i = 0; i < sheets.length; i++) {
    if (sheets[i].getSheetId() === SHEET_ID) return sheets[i];
  }
  return ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
}

function appendApplication(d) {
  var sheet = getSheet();
  var lastCol = Math.max(sheet.getLastColumn(), 1);
  var headers = sheet.getRange(1, 1, 1, lastCol).getValues()[0].map(function (h) { return String(h).trim(); });
  // Boş tabloda baştaki tek boş hücreyi başlık sayma.
  if (headers.length === 1 && headers[0] === '') headers = [];

  // Eksik başlıkları en sağa ekle.
  Object.keys(COLUMNS).forEach(function (name) {
    if (indexOfHeader(headers, name) === -1) {
      headers.push(name);
      sheet.getRange(1, headers.length).setValue(name).setFontWeight('bold');
    }
  });

  var row = headers.map(function () { return ''; });
  Object.keys(COLUMNS).forEach(function (name) {
    row[indexOfHeader(headers, name)] = cell(COLUMNS[name](d));
  });
  sheet.appendRow(row);
}

/** Büyük/küçük harf ve boşluk farkını yok sayarak başlığı bulur. */
function indexOfHeader(headers, name) {
  var key = name.toLocaleLowerCase('tr').replace(/\s+/g, '');
  for (var i = 0; i < headers.length; i++) {
    if (headers[i].toLocaleLowerCase('tr').replace(/\s+/g, '') === key) return i;
  }
  return -1;
}

/**
 * Metinler, Sheets tarafından formül ya da sayı olarak yorumlanmasın diye başına '
 * eklenerek yazılır (tabloda görünmez). Böylece "+90…" hata vermez, "05…" baştaki
 * sıfırını kaybetmez, "=…" ile başlayan girdiler formül olarak çalışmaz.
 */
function cell(value) {
  if (typeof value !== 'string' || value === '') return value;
  return "'" + value;
}

function str(v, max) {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

var CLASS_YEARS = ['Hazırlık', '1. Sınıf', '2. Sınıf', '3. Sınıf', '4. Sınıf', '5. Sınıf', '6. Sınıf', 'Mezun'];
var LINKEDIN_RE = /^(https?:\/\/)?([a-z]{2,3}\.)?linkedin\.com\/\S+$/i;

function validate(b) {
  if (b.type !== 'mentor' && b.type !== 'mentee') return { error: 'Geçersiz başvuru türü.' };
  var mentor = b.type === 'mentor';
  var d = {
    type: b.type,
    firstName: str(b.firstName, 60),
    lastName: str(b.lastName, 60),
    phone: str(b.phone, 20),
    email: str(b.email, 120),
    city: str(b.city, 60),
    gradYear: str(String(b.gradYear || ''), 4),
    university: str(b.university, 120),
    department: str(b.department, 120),
    answer: str(b.answer, 2000),
  };
  if (mentor) d.sector = str(b.sector, 120);
  else d.classYear = str(b.classYear, 20);
  for (var k in d) if (!d[k]) return { error: 'Eksik alan: ' + k };
  if (mentor) {
    d.linkedin = str(b.linkedin, 200);
    if (d.linkedin && !LINKEDIN_RE.test(d.linkedin)) return { error: 'Geçersiz LinkedIn adresi.' };
    d.classYear = '';
  } else {
    if (CLASS_YEARS.indexOf(d.classYear) === -1) return { error: 'Geçersiz sınıf.' };
    d.sector = '';
    d.linkedin = '';
  }
  var digits = d.phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) return { error: 'Geçersiz telefon numarası.' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) return { error: 'Geçersiz e-posta adresi.' };
  var year = Number(d.gradYear);
  if (!(year >= 1999 && year <= new Date().getFullYear())) return { error: 'Geçersiz mezuniyet yılı.' };
  if (b.consentNotice !== true || b.consentExplicit !== true) return { error: 'KVKK onayları eksik.' };
  return d;
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
