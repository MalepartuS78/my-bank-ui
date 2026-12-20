import { money } from '../utils/format'

export default function Dashboard({ capital, cash, debt, limit, available, creditLine }) {
  return (
    <div className="space-y-6">
      <section className="bg-granite-800 rounded-2xl p-6 border border-granite-700">
        <p className="text-fog text-sm uppercase tracking-wide">Резервный фонд (наличные)</p>
        <p className="text-4xl font-bold text-limestone mt-1">{money.format(cash)}</p>
        <p className="text-fog text-xs mt-2">Капитал банка {money.format(capital)} · лимит 50% = {money.format(limit)}</p>
      </section>

      <section className="bg-granite-800 rounded-2xl p-6 border border-granite-700">
        <div className="flex items-center justify-between">
          <p className="text-fog text-sm uppercase tracking-wide">Кредитная линия</p>
          <span className="text-xs text-steel-light border border-steel-dark rounded-full px-2 py-0.5">{creditLine.termMonths} мес</span>
        </div>
        <div className="grid grid-cols-2 gap-4 mt-4">
          <div>
            <p className="text-fog text-xs">Доступно ещё</p>
            <p className="text-2xl font-semibold text-steel-light">{money.format(available)}</p>
          </div>
          <div>
            <p className="text-fog text-xs">Долг</p>
            <p className="text-2xl font-semibold text-rust">{money.format(debt)}</p>
          </div>
        </div>
        <div className="mt-4 h-2 bg-granite-700 rounded-full overflow-hidden">
          <div className="h-full bg-rust rounded-full transition-all duration-300" style={{ width: `${limit > 0 ? Math.min(100, (debt / limit) * 100) : 0}%` }} />
        </div>
        <p className="text-fog text-xs mt-2">Долг {debt} из лимита {limit}</p>
      </section>
    </div>
  )
}