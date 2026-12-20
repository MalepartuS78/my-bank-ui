import { money, formatDate } from '../utils/format'

export default function TransactionHistory({ transactions }) {
  const typeLabels = {
    withdrawal: 'Снятие из резерва',
    repayment: 'Погашение',
    deposit: 'Пополнение резерва',
  }

  const typeSigns = {
    withdrawal: '−',
    repayment: '+',
    deposit: '+',
  }

  const typeColors = {
    withdrawal: 'text-rust',
    repayment: 'text-steel-light',
    deposit: 'text-steel-light',
  }

  return (
    <div className="space-y-4">
      <p className="text-fog text-sm uppercase tracking-wide">Операции по линии</p>

      {transactions.length === 0 && (
        <p className="text-fog text-sm py-6 text-center">Пока пусто</p>
      )}

      <ul className="space-y-2">
        {transactions.map((t) => (
          <li
            key={t.id}
            className="flex items-center justify-between bg-granite-800 border border-granite-700 rounded-xl px-4 py-3"
          >
            <div>
              <p className="text-limestone text-sm">{typeLabels[t.type]}</p>
              <p className="text-fog text-xs">{formatDate(t.date)}</p>
            </div>
            <p className={`${typeColors[t.type]} font-semibold`}>
              {typeSigns[t.type]}{money.format(t.amount)}
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}