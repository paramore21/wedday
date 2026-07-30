// node scripts/parse-guests.js
// Reads src/assets/base.csv → writes src/assets/guests.json

const fs = require('fs')
const path = require('path')

const CSV  = path.join(__dirname, '../src/assets/base.csv')
const OUT  = path.join(__dirname, '../src/assets/guests.json')

// ── CSV parser (handles quoted fields with commas) ────────────────────────────
function parseLine(line) {
  const cells = []
  let cur = '', inQ = false
  for (const ch of line) {
    if (ch === '"') { inQ = !inQ }
    else if (ch === ',' && !inQ) { cells.push(cur.trim()); cur = '' }
    else { cur += ch }
  }
  cells.push(cur.trim())
  return cells
}

function parseCSV(text) {
  const lines = text.replace(/\r/g, '').split('\n').filter(l => l.trim())
  const headers = parseLine(lines[0])
  return lines.slice(1).map(line => {
    const vals = parseLine(line)
    const row = {}
    headers.forEach((h, i) => { row[h.trim()] = vals[i] ?? '' })
    return row
  })
}

// ── Name extraction ───────────────────────────────────────────────────────────
// Words that are not personal names
const NOT_NAMES = new Set([
  'и', 'апа', 'абы', 'абый', 'аги', 'аки', 'акя',
  'тетя', 'дядя', 'супруга', 'муж', 'сын', 'дочь',
  'сожительница', 'дети', 'татачка', 'абый', 'ата',
])

function extractNames(fio) {
  // Extract potential name from parens as fallback (e.g. "татачка (Мубаяна)")
  const parenMatch = fio.match(/\(([^)]+)\)/)
  const parenName  = parenMatch ? parenMatch[1].trim() : null

  // Remove parens and trailing conjunction
  const cleaned = fio
    .replace(/\([^)]*\)/g, '')
    .replace(/\s+и\s*$/, '')
    .trim()

  const parts = cleaned
    .split(/\s+и\s+|,\s*|\s+/)
    .map(w => w.trim())
    .filter(w => w && !NOT_NAMES.has(w.toLowerCase()))

  // If main extraction yielded nothing but parens had a name, use it
  if (parts.length === 0 && parenName && !NOT_NAMES.has(parenName.toLowerCase())) {
    return [parenName]
  }
  return parts
}

// ── Gender detection for single guests ───────────────────────────────────────
// Russian/Tatar/Uzbek male names that happen to end in -а/-я
const KNOWN_MALE = new Set([
  'илья', 'никита', 'даня', 'саша', 'коля', 'ваня', 'юра',
  'серёжа', 'дима', 'паша', 'миша', 'вася', 'рома', 'вова',
  'женя', 'лёша', 'гоша', 'петя', 'костя', 'андрюша',
  'папа', 'дедушка',
])

function gender(name) {
  const lower = (name || '').toLowerCase()
  if (KNOWN_MALE.has(lower)) return 'm'
  if (lower.endsWith('а') || lower.endsWith('я')) return 'f'
  return 'm' // default
}

// ── Greeting builder ──────────────────────────────────────────────────────────
function buildGreeting(names, count, g, displayName) {
  // Multiple guests
  if (count > 1 || names.length > 1) {
    // If we extracted enough names, join them; otherwise fall back to cleaned displayName
    const list = names.length >= 2
      ? names.slice(0, 4).join(', ')
      : displayName.replace(/\([^)]*\)/g, '').replace(/\s+и\s*$/, '').trim()
    return `Дорогие ${list}`
  }
  // Single guest
  const first = names[0] || displayName.split(/\s+/)[0]
  return g === 'f' ? `Дорогая ${first}` : `Дорогой ${first}`
}

// ── Main ──────────────────────────────────────────────────────────────────────
const raw  = fs.readFileSync(CSV, 'utf8').replace(/^﻿/, '') // strip BOM
const rows = parseCSV(raw).filter(r => r['Invite ID'])

const guests = {}
const dupes  = []

for (const row of rows) {
  const id    = row['Invite ID']
  const fio   = row['ФИО'] || ''
  const count = Math.max(1, parseInt(row['количество']) || 1)
  const names = extractNames(fio)
  const g     = count === 1 ? gender(names[0] || fio) : null

  const rsvpRaw = (row['Придет'] || '').trim().toLowerCase()
  const rsvp    = rsvpRaw === 'нет' ? 'no'
                : rsvpRaw === 'да'  ? 'yes'
                : null

  if (guests[id]) dupes.push(id)

  guests[id] = {
    id,
    displayName   : fio,
    names,
    count,
    gender        : g,
    greeting      : buildGreeting(names, count, g, fio),
    hasInvitation : row['Пригласительный'].toLowerCase() === 'yes',
    foreign       : row['Иностранный'].toLowerCase() === 'да',
    // RSVP status (pre-filled from CSV if known, otherwise null = unknown)
    rsvp,
    // Reservation fields — filled by host after confirmations
    tableNumber   : null,
    seatNotes     : '',
    dietary       : '',
    notes         : '',
  }
}

fs.writeFileSync(OUT, JSON.stringify(guests, null, 2), 'utf8')

console.log(`✓  ${Object.keys(guests).length} guest records → ${path.relative(process.cwd(), OUT)}`)
if (dupes.length) console.warn(`⚠  Duplicate IDs (last entry kept): ${dupes.join(', ')}`)
