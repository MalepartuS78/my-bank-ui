import { useState } from 'react'
import { money, formatDate } from '../utils/format'

export default function CreditLine({ debt, limit, available, creditLine, busy, onWithdraw, onRepay, onDeposit }) {
  const [withdrawAmount, setWithdrawAmount] = useState('')
  const [repayAmount, setRepayAmount] = useState('')
  const [depositAmount, setDepositAmount] = useState('')

  const start = new Date(creditLine.openedAt)
  const end = new Date(creditLine.deadline)
  const now = new Date()
  const totalMs = end - start
  const elapsedMs = now - start
  const timeProgress = Math.min(100, Math.max(0, (elapsedMs / totalMs) * 100))
  const daysLeft = Math.ceil((end - now) / (1000 * 60 * 60 * 24))

  const wValue = Number(withdrawAmount) || 0
  const rValue = Number(repayAmount) || 0
  const dValue = Number(depositAmount) || 0

  return (
    <div className="space-y-6">
      <section className="bg-granite-800 rounded-2xl p-6 border border-granite-700">
        <p className="text-fog text-sm uppercase tracking-wide">Текущий долг</p>
        <p className="text-5xl font-bold text-rust mt-1">{money.format(debt)}</p>

        <div className="grid grid-cols-2 gap-4 mt-6">
          <div>
            <p className="text-fog text-xs">Доступно ещё</p>
            <p className="text-xl font-semibold text-steel-light">{money.format(available)}</p>
          </div>
          <div>
            <p className="text-fog text-xs">Лимит (50%)</p>
            <p className="text-xl font-semibold text-limestone">{money.format(limit)}</p>
          </div>
        </div>
      </section>

      <section className="bg-granite-800 rounded-2xl p-6 border border-granite-700">
        <div className="flex items-center justify-between">
          <p className="text-fog text-sm uppercase tracking-wide">Срок</p>
          <span className="text-xs text-steel-light">{daysLeft} дн. до {formatDate(creditLine.deadline)}</span>
        </div>

        <div className="mt-4 h-2 bg-granite-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-steel rounded-full transition-all duration-300"
            style={{ width: `${timeProgress}%` }}
          />
        </div>
        <p className="text-fog text-xs mt-2">
          Открыто {formatDate(creditLine.openedAt)} · срок {creditLine.termMonths} мес
        </p>
      </section>

      <section className="bg-granite-800 rounded-2xl p-6 border border-granite-700 space-y-4">
        <div>
          <p className="text-fog text-sm uppercase tracking-wide mb-2">Взять из резерва</p>
          <input
            type="number"
            inputMode="numeric"
            value={withdrawAmount}
            onChange={(e) => setWithdrawAmount(e.target.value)}
            placeholder="Сумма"
            className="w-full bg-granite-700 border border-granite-700 rounded-xl px-4 py-3 text-limestone placeholder-fog focus:outline-none focus:border-steel"
          />
          <button
            onClick={() => { onWithdraw(wValue); setWithdrawAmount('') }}
            disabled={busy || wValue <= 0 || wValue > available}
            className="w-full mt-2 bg-steel text-limestone font-semibold py-3 rounded-xl active:bg-steel-dark disabled:opacity-40"
          >
            Взять
          </button>
        </div>

        <div className="border-t border-granite-700 pt-4">
          <p className="text-fog text-sm uppercase tracking-wide mb-2">Погасить задолженность</p>
          <input
            type="number"
            inputMode="numeric"
            value={repayAmount}
            onChange={(e) => setRepayAmount(e.target.value)}
            placeholder="6000 — минимальный платёж"
            className="w-full bg-granite-700 border border-granite-700 rounded-xl px-4 py-3 text-limestone placeholder-fog focus:outline-none focus:border-steel"
          />
          <button
            onClick={() => { onRepay(rValue); setRepayAmount('') }}
            disabled={busy || rValue <= 0 || rValue > debt}
            className="w-full mt-2 border border-rust text-rust font-semibold py-3 rounded-xl active:bg-granite-700 disabled:opacity-40"
          >
            Погасить
          </button>
        </div>

        <div className="border-t border-granite-700 pt-4">
          <p className="text-fog text-sm uppercase tracking-wide mb-2">Внести депозит</p>
          <input
            type="number"
            inputMode="numeric"
            value={depositAmount}
            onChange={(e) => setDepositAmount(e.target.value)}
            placeholder="Сумма"
            className="w-full bg-granite-700 border border-granite-700 rounded-xl px-4 py-3 text-limestone placeholder-fog focus:outline-none focus:border-steel"
          />
          <button
            onClick={() => { onDeposit(dValue); setDepositAmount('') }}
            disabled={busy || dValue <= 0}
            className="w-full mt-2 border border-steel text-steel-light font-semibold py-3 rounded-xl active:bg-granite-700 disabled:opacity-40"
          >
            Внести
          </button>
        </div>
      </section>
    </div>
  )
}