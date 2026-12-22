// SahebiWeb contact API — a tiny dependency-free Node HTTP service.
// Stores genuine contact submissions on disk (never publicly readable).
import { createServer } from 'node:http'
import { appendFile, mkdir, readFile } from 'node:fs/promises'
import { randomUUID, createHash } from 'node:crypto'
import { join } from 'node:path'

const PORT = Number(process.env.PORT || 4000)
const DATA_DIR = process.env.DATA_DIR || '/data'
const STORE = join(DATA_DIR, 'submissions.jsonl')
const MAX_BODY = 32 * 1024

const RATE_WINDOW_MS = 10 * 60 * 1000
const RATE_MAX = 5
const hits = new Map()

const SERVICES = new Set([
  'طراحی سایت وردپرسی',
  'بازطراحی سایت',
  'طراحی سایت با المنتور',
  'بازطراحی با کمک هوش مصنوعی',
  'بهینه‌سازی تجربه کاربری',
  'سئو و بهینه‌سازی سایت',
  'اتصال ابزارهای تحلیل و رهگیری',
  'مشاوره و موارد دیگر',
])

function send(res, status, payload) {
  const body = JSON.stringify(payload)
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
  })
  res.end(body)
}

function clientKey(req) {
  const ip =
    (req.headers['x-forwarded-for'] || '').toString().split(',')[0].trim() ||
    req.socket.remoteAddress ||
    'unknown'
  return createHash('sha256').update(ip).digest('hex').slice(0, 16)
}

function rateLimited(key) {
  const now = Date.now()
  const entry = hits.get(key)
  if (!entry || now - entry.start > RATE_WINDOW_MS) {
    hits.set(key, { start: now, count: 1 })
    return false
  }
  entry.count += 1
  return entry.count > RATE_MAX
}

function clean(value, max) {
  if (typeof value !== 'string') return ''
  return value.replace(/\u0000/g, '').trim().slice(0, max)
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0
    const chunks = []
    req.on('data', (chunk) => {
      size += chunk.length
      if (size > MAX_BODY) {
        reject(new Error('payload-too-large'))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    req.on('error', reject)
  })
}

function validate(input) {
  const errors = {}
  const name = clean(input?.name, 120)
  const contact = clean(input?.contact, 160)
  const website = clean(input?.website, 200)
  const service = clean(input?.service, 120)
  const budget = clean(input?.budget, 80)
  const message = clean(input?.message, 4000)

  if (name.length < 3) errors.name = 'نام و نام خانوادگی را کامل وارد کنید.'
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contact)
  const phoneDigits = contact
    .replace(/[\u06F0-\u06F9]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))
    .replace(/[\s\-()]/g, '')
  const isPhone = /^\+?\d{10,15}$/.test(phoneDigits)
  if (!contact) errors.contact = 'ایمیل یا شماره تماس الزامی است.'
  else if (!isEmail && !isPhone) errors.contact = 'ایمیل یا شماره تماس معتبر نیست.'
  if (message.length < 10) errors.message = 'توضیحات پروژه را کمی کامل‌تر بنویسید.'
  if (website && !/^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}([/?#]\S*)?$/i.test(website)) {
    errors.website = 'آدرس وب‌سایت معتبر نیست؛ مانند example.com'
  }
  if (service && !SERVICES.has(service)) errors.service = 'نوع خدمات انتخاب‌شده معتبر نیست.'

  return {
    errors,
    value: { name, contact, website, service, budget, message },
  }
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url || '/', 'http://localhost')

  if (url.pathname === '/api/health') {
    send(res, 200, { ok: true, service: 'sahebiweb-contact-api' })
    return
  }

  if (url.pathname === '/api/contact' && req.method === 'POST') {
    const key = clientKey(req)
    if (rateLimited(key)) {
      send(res, 429, { ok: false, error: 'تعداد درخواست‌ها زیاد است. لطفاً چند دقیقه بعد تلاش کنید.' })
      return
    }
    let payload
    try {
      payload = JSON.parse(await readBody(req))
    } catch {
      send(res, 400, { ok: false, error: 'درخواست نامعتبر است.' })
      return
    }
    if (payload?.company) {
      // Honeypot field filled by a bot: accept silently, store nothing.
      send(res, 200, { ok: true })
      return
    }
    const { errors, value } = validate(payload)
    if (Object.keys(errors).length > 0) {
      send(res, 422, { ok: false, errors })
      return
    }
    const record = {
      id: randomUUID(),
      createdAt: new Date().toISOString(),
      ...value,
    }
    try {
      await mkdir(DATA_DIR, { recursive: true })
      await appendFile(STORE, JSON.stringify(record) + '\n', { mode: 0o600 })
    } catch (error) {
      console.error('failed to persist submission', error)
      send(res, 500, { ok: false, error: 'ذخیره درخواست ممکن نشد. لطفاً دوباره تلاش کنید.' })
      return
    }
    send(res, 201, { ok: true, id: record.id })
    return
  }

  if (url.pathname === '/api/contact' && req.method === 'GET') {
    // Submissions are never exposed over HTTP.
    send(res, 405, { ok: false, error: 'این مسیر در دسترس نیست.' })
    return
  }

  send(res, 404, { ok: false, error: 'مسیر یافت نشد.' })
})

// Readiness probe helper: reports whether the store file exists (no content).
server.on('listening', async () => {
  try {
    await mkdir(DATA_DIR, { recursive: true })
    await readFile(STORE, 'utf8').catch(() => '')
  } catch {
    /* store is created on first submission */
  }
  console.log(`contact api listening on :${PORT} (store: ${STORE})`)
})

server.listen(PORT, '0.0.0.0')
