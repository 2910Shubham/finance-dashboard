const fs = require('fs')
const path = require('path')
const mongoose = require('mongoose')

function loadEnv(filePath) {
  if (!fs.existsSync(filePath)) return
  const content = fs.readFileSync(filePath, 'utf-8')
  const lines = content.split(/\r?\n/)
  for (const line of lines) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const idx = trimmed.indexOf('=')
    if (idx === -1) continue
    const key = trimmed.slice(0, idx).trim()
    let value = trimmed.slice(idx + 1).trim()
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1)
    }
    if (!process.env[key]) process.env[key] = value
  }
}

function parseArgs(argv) {
  const args = {}
  for (const arg of argv) {
    if (!arg.startsWith('--')) continue
    const [key, rawValue] = arg.slice(2).split('=')
    if (!key) continue
    args[key] = rawValue ?? true
  }
  return args
}

function getMonthsBetween(start, end) {
  const months = []
  const current = new Date(start.getFullYear(), start.getMonth(), 1)
  const last = new Date(end.getFullYear(), end.getMonth(), 1)
  while (current <= last) {
    months.push({ year: current.getFullYear(), month: current.getMonth() })
    current.setMonth(current.getMonth() + 1)
  }
  return months
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function randomDateInMonth(year, month) {
  const lastDay = new Date(year, month + 1, 0).getDate()
  const day = randomInt(1, lastDay)
  const date = new Date(year, month, day)
  date.setHours(randomInt(8, 20), randomInt(0, 59), randomInt(0, 59), 0)
  return date
}

async function main() {
  const root = path.resolve(__dirname, '..')
  loadEnv(path.join(root, '.env.local'))

  const args = parseArgs(process.argv.slice(2))
  const totalRaw = parseInt(args.total || '120', 10)
  const total = Number.isFinite(totalRaw) ? Math.max(100, totalRaw) : 120

  const startDate = args.start ? new Date(String(args.start)) : new Date('2025-11-01T00:00:00')
  const endDate = args.end ? new Date(String(args.end)) : new Date()

  if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
    throw new Error('Invalid start or end date. Use format YYYY-MM-DD')
  }

  const uri = process.env.MONGODB_URI
  if (!uri) {
    throw new Error('MONGODB_URI is not set. Add it to .env.local or export it before running.')
  }

  await mongoose.connect(uri)

  const User = mongoose.models.User || mongoose.model('User', new mongoose.Schema({}, { strict: false }), 'users')
  const FinancialRecord =
    mongoose.models.FinancialRecord ||
    mongoose.model('FinancialRecord', new mongoose.Schema({}, { strict: false }), 'financialrecords')

  const users = await User.find({}).select('_id')
  if (!users.length) {
    throw new Error('No users found. Create at least one user before seeding records.')
  }

  const months = getMonthsBetween(startDate, endDate)
  const perMonth = Math.floor(total / months.length)
  let remainder = total % months.length

  const incomeCategories = ['salary', 'freelance', 'bonus', 'interest', 'investments', 'rental']
  const expenseCategories = ['groceries', 'rent', 'utilities', 'transport', 'shopping', 'food', 'health', 'education']
  const notesPool = [
    'Monthly payout',
    'Auto-logged',
    'Scheduled payment',
    'Invoice cleared',
    'Quick entry',
    'Recurring charge',
  ]

  const records = []

  for (const { year, month } of months) {
    const count = perMonth + (remainder > 0 ? 1 : 0)
    if (remainder > 0) remainder -= 1

    for (let i = 0; i < count; i += 1) {
      const isIncome = Math.random() < 0.4
      const category = isIncome
        ? incomeCategories[randomInt(0, incomeCategories.length - 1)]
        : expenseCategories[randomInt(0, expenseCategories.length - 1)]

      const amount = isIncome ? randomInt(25000, 250000) : randomInt(200, 60000)
      const date = randomDateInMonth(year, month)
      const createdBy = users[randomInt(0, users.length - 1)]._id
      const notes = Math.random() < 0.3 ? notesPool[randomInt(0, notesPool.length - 1)] : ''

      records.push({
        amount,
        type: isIncome ? 'income' : 'expense',
        category,
        date,
        notes,
        createdBy,
        deletedAt: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      })
    }
  }

  await FinancialRecord.insertMany(records, { ordered: false })
  console.log(`Seeded ${records.length} records from ${startDate.toISOString().slice(0, 10)}.`)

  await mongoose.disconnect()
}

main().catch((error) => {
  console.error('Seed error:', error.message)
  process.exit(1)
})
