/**
 * Mentör / Menti başvurularını Excel dosyasına yazan küçük yerel sunucu.
 *
 *   npm run basvuru-sunucusu
 *
 * POST http://localhost:4000/basvuru  →  basvurular/mentorluk-basvurulari.xlsx
 * Canlıda başvurular Google Sheets'e yazılır (scripts/google-apps-script/Kod.gs);
 * bu sunucu yerel deneme içindir ve aynı sütun yapısını kullanır.
 * Dosya kişisel veri içerir: git'e eklenmez.
 *
 * Ortam değişkenleri: PORT (varsayılan 4000), ALLOWED_ORIGINS (virgülle ayrılmış,
 * varsayılan http://localhost:3000), BASVURU_DOSYASI (Excel dosyasının yolu).
 */

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ExcelJS from 'exceljs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.env.PORT ?? 4000);
const FILE = path.resolve(process.env.BASVURU_DOSYASI ?? path.join(ROOT, 'basvurular', 'mentorluk-basvurulari.xlsx'));
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS ?? 'http://localhost:3000,http://127.0.0.1:3000')
  .split(',')
  .map((s) => s.trim());
const MAX_BODY = 20_000;

// Google Sheets'teki "HKMED Kariyer Mentörlüğü Başvuruları" tablosuyla aynı yapı.
const SHEET = 'Başvurular';
const TYPE_LABEL = { mentor: 'Mentör', mentee: 'Menti' };
const CLASS_YEARS = ['Hazırlık', '1. Sınıf', '2. Sınıf', '3. Sınıf', '4. Sınıf', '5. Sınıf', '6. Sınıf', 'Mezun'];
const LINKEDIN_RE = /^(https?:\/\/)?([a-z]{2,3}\.)?linkedin\.com\/\S+$/i;

const COLUMNS = [
  { header: 'Zaman Damgası', key: 'date', width: 20 },
  { header: 'Mentör/Menti', key: 'type', width: 14 },
  { header: 'Ad', key: 'firstName', width: 16 },
  { header: 'Soyad', key: 'lastName', width: 16 },
  { header: 'Telefon', key: 'phone', width: 18 },
  { header: 'E-posta', key: 'email', width: 28 },
  { header: 'Yaşadığı Şehir', key: 'city', width: 16 },
  { header: 'HKFL Mezuniyet Yılı', key: 'gradYear', width: 20 },
  { header: 'Üniversite', key: 'university', width: 30 },
  { header: 'Bölüm', key: 'department', width: 28 },
  { header: 'Sınıf', key: 'classYear', width: 12 },
  { header: 'Sektör', key: 'sector', width: 22 },
  { header: 'LinkedIn', key: 'linkedin', width: 32 },
  { header: 'Beklenti / Katkı', key: 'answer', width: 60 },
  { header: 'Aydınlatma Metni', key: 'consentNotice', width: 17 },
  { header: 'Açık Rıza', key: 'consentExplicit', width: 12 },
];

/**
 * Excel tarihleri saat dilimi taşımaz; ExcelJS UTC yazar. Dosyada sunucunun yerel
 * saati (Türkiye) görünsün diye fark eklenir.
 */
const localNow = () => {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
};

const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

function validate(body) {
  const type = body?.type;
  if (type !== 'mentor' && type !== 'mentee') return { error: 'Geçersiz başvuru türü.' };
  const data = {
    firstName: str(body.firstName, 60),
    lastName: str(body.lastName, 60),
    phone: str(body.phone, 20),
    email: str(body.email, 120),
    city: str(body.city, 60),
    gradYear: str(String(body.gradYear ?? ''), 4),
    university: str(body.university, 120),
    department: str(body.department, 120),
    answer: str(body.answer, 2000),
  };
  if (type === 'mentor') data.sector = str(body.sector, 120);
  else data.classYear = str(body.classYear, 20);
  for (const [k, v] of Object.entries(data)) if (!v) return { error: `Eksik alan: ${k}` };
  if (type === 'mentor') {
    data.linkedin = str(body.linkedin, 200);
    if (data.linkedin && !LINKEDIN_RE.test(data.linkedin)) return { error: 'Geçersiz LinkedIn adresi.' };
  } else if (!CLASS_YEARS.includes(data.classYear)) {
    return { error: 'Geçersiz sınıf.' };
  }
  const digits = data.phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) return { error: 'Geçersiz telefon numarası.' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return { error: 'Geçersiz e-posta adresi.' };
  const year = Number(data.gradYear);
  if (!Number.isInteger(year) || year < 1999 || year > new Date().getFullYear()) return { error: 'Geçersiz mezuniyet yılı.' };
  if (body.consentNotice !== true || body.consentExplicit !== true) return { error: 'KVKK onayları eksik.' };
  return { type, data };
}

async function loadWorkbook() {
  const wb = new ExcelJS.Workbook();
  if (fs.existsSync(FILE)) await wb.xlsx.readFile(FILE);
  let ws = wb.getWorksheet(SHEET);
  if (!ws) {
    ws = wb.addWorksheet(SHEET, { views: [{ state: 'frozen', ySplit: 1 }] });
    ws.columns = COLUMNS;
    ws.getRow(1).font = { bold: true, color: { argb: 'FFFFFFFF' } };
    ws.getRow(1).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF0F2342' } };
  } else {
    // Okunan dosyada sütun anahtarları kaybolur; satır eklemeden önce yeniden tanımlanır.
    COLUMNS.forEach((c, i) => { ws.getColumn(i + 1).key = c.key; });
  }
  return wb;
}

// Aynı anda gelen başvurular dosyayı bozmasın diye yazmalar sıraya alınır.
let queue = Promise.resolve();
function appendRow(type, data) {
  const job = queue.then(async () => {
    const wb = await loadWorkbook();
    const ws = wb.getWorksheet(SHEET);
    const row = ws.addRow({
      date: localNow(),
      firstName: data.firstName,
      lastName: data.lastName,
      phone: data.phone,
      email: data.email,
      city: data.city,
      classYear: data.classYear ?? '',
      sector: data.sector ?? '',
      linkedin: data.linkedin ?? '',
      gradYear: Number(data.gradYear),
      university: data.university,
      department: data.department,
      answer: data.answer,
      type: TYPE_LABEL[type],
      consentNotice: 'Okudum',
      consentExplicit: 'Onaylandı',
    });
    row.getCell('date').numFmt = 'dd.mm.yyyy hh:mm';
    row.getCell('answer').alignment = { wrapText: true, vertical: 'top' };
    fs.mkdirSync(path.dirname(FILE), { recursive: true });
    const tmp = `${FILE}.tmp`;
    await wb.xlsx.writeFile(tmp);
    fs.renameSync(tmp, FILE);
  });
  queue = job.catch(() => {});
  return job;
}

function send(res, status, body, origin) {
  const headers = { 'Content-Type': 'application/json; charset=utf-8' };
  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Access-Control-Allow-Methods'] = 'POST, OPTIONS';
    headers['Access-Control-Allow-Headers'] = 'Content-Type';
    headers.Vary = 'Origin';
  }
  res.writeHead(status, headers);
  res.end(body === null ? '' : JSON.stringify(body));
}

const server = http.createServer((req, res) => {
  const origin = req.headers.origin;
  if (req.url !== '/basvuru') return send(res, 404, { ok: false, error: 'Bulunamadı' }, origin);
  if (req.method === 'OPTIONS') return send(res, 204, null, origin);
  if (req.method !== 'POST') return send(res, 405, { ok: false, error: 'Yalnızca POST' }, origin);
  if (origin && !ALLOWED_ORIGINS.includes(origin)) return send(res, 403, { ok: false, error: 'İzin verilmeyen kaynak' }, origin);

  let raw = '';
  let tooBig = false;
  req.setEncoding('utf8');
  req.on('data', (chunk) => {
    raw += chunk;
    if (raw.length > MAX_BODY) { tooBig = true; req.destroy(); }
  });
  req.on('end', async () => {
    if (tooBig) return;
    let body;
    try { body = JSON.parse(raw); } catch { return send(res, 400, { ok: false, error: 'Geçersiz JSON' }, origin); }
    // Bot tuzağı doluysa kaydetmeden başarılı dön.
    if (body?.website) return send(res, 200, { ok: true }, origin);
    const result = validate(body);
    if (result.error) return send(res, 400, { ok: false, error: result.error }, origin);
    try {
      await appendRow(result.type, result.data);
      console.log(`✓ ${TYPE_LABEL[result.type]} başvurusu kaydedildi: ${result.data.firstName} ${result.data.lastName}`);
      send(res, 200, { ok: true }, origin);
    } catch (err) {
      console.error('Excel yazılamadı:', err);
      // En sık sebep: dosya Excel'de açık ve kilitli.
      send(res, 500, { ok: false, error: 'Başvuru kaydedilemedi.' }, origin);
    }
  });
});

server.listen(PORT, () => {
  console.log(`Başvuru sunucusu: http://localhost:${PORT}/basvuru`);
  console.log(`Excel dosyası:    ${FILE}`);
});
