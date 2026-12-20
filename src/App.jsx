import { useState, useEffect } from 'react'
import { mockState } from './data/mockData'
import { fetchState, sendAction } from './api/googleSheets'
import Dashboard from './components/Dashboard'
import CreditLine from './components/CreditLine'
import TransactionHistory from './components/TransactionHistory'

const tabs = [
  { id: 'home', label: 'Главная' },
  { id: 'line', label: 'Линия' },
  { id: 'history', label: 'История' },
]

export default function App() {
  const [activeTab, setActiveTab] = useState('home')
  const [state, setState] = useState(null)
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [offline, setOffline] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    fetchState()
      .then((data) => {
        setState(data)
        setOffline(false)
        setErrorMsg('')
      })
      .catch((err) => {
        console.error('[bank] fetchState failed:', err)
        const tx = mockState.transactions
        const debt = tx.reduce((s, t) =>
          t.type === 'withdrawal' ? s + t.amount :
          t.type === 'repayment' ? s - t.amount : s, 0)
        const limit = Math.floor(mockState.capital * 0.5)
        setState({
          capital: mockState.capital, debt, limit,
          cash: mockState.capital - debt, available: limit - debt,
          creditLine: mockState.creditLine, transactions: tx,
        })
        setOffline(true)
        setErrorMsg(err && err.message ? err.message : 'офлайн')
      })
      .finally(() => setLoading(false))
  }, [])

  async function run(action, amount) {
    setBusy(true)
    try {
      const fresh = await sendAction(action, amount)
      setState(fresh)
      setOffline(false)
      setErrorMsg('')
    } catch (err) {
      console.error('[bank] sendAction failed:', err)
      setOffline(true)
      setErrorMsg(err && err.message ? err.message : 'офлайн')
    } finally {
      setBusy(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-fog">Загружаем банк…</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="px-6 py-5 border-b border-granite-700 flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-steel flex items-center justify-center font-bold text-limestone">МБ</div>
        <h1 className="text-lg font-semibold tracking-wide text-limestone">Личный банк</h1>
        {offline && (
          <span className="ml-auto text-xs text-rust" title={errorMsg}>
            офлайн{errorMsg ? `: ${errorMsg}` : ''}
          </span>
        )}
      </header>

      <main className="flex-1 px-6 py-8 overflow-y-auto">
        {activeTab === 'home' && (
          <Dashboard
            capital={state.capital} cash={state.cash} debt={state.debt}
            limit={state.limit} available={state.available} creditLine={state.creditLine}
          />
        )}
        {activeTab === 'line' && (
          <CreditLine
            debt={state.debt} limit={state.limit} available={state.available}
            creditLine={state.creditLine} busy={busy}
            onWithdraw={(a) => run('withdraw', a)}
            onRepay={(a) => run('repay', a)}
            onDeposit={(a) => run('deposit', a)}
          />
        )}
        {activeTab === 'history' && <TransactionHistory transactions={state.transactions} />}
      </main>

      <nav className="border-t border-granite-700 bg-granite-800 flex">
        {tabs.map((tab) => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={'flex-1 py-4 text-sm font-medium ' + (activeTab === tab.id ? 'text-steel-light' : 'text-fog')}>
            {tab.label}
          </button>
        ))}
      </nav>
    </div>
  )
}
