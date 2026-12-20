export const money = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
})

export const formatDate = (val) => {
  if (!val) return ''

  // Если приходит YYYY-MM-DD
  if (typeof val === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(val.trim())) {
    const [y, m, d] = val.trim().split('-')
    return `${d}.${m}.${y}`
  }

  // Если приходит длинная строка из Apps Script вроде "Tue Dec 01 2026 00:00:00 GMT+0500..."
  const d = new Date(val)
  if (Number.isNaN(d.getTime())) return String(val)

  const dd = String(d.getDate()).padStart(2, '0')
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const yyyy = d.getFullYear()
  return `${dd}.${mm}.${yyyy}`
}
