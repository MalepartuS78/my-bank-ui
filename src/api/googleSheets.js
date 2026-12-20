const API_URL = (import.meta.env.VITE_API_URL || '').trim()

function jsonp(params) {
  return new Promise((resolve, reject) => {
    if (!API_URL) {
      reject(new Error('Не задан VITE_API_URL'))
      return
    }

    const cb = 'mb_' + Date.now() + '_' + Math.floor(Math.random() * 1e6)
    const script = document.createElement('script')
    let settled = false

    const timer = setTimeout(() => {
      finish(() => reject(new Error('Сервер не отвечает')))
    }, 20000)

    function finish(fn) {
      if (settled) return
      settled = true
      clearTimeout(timer)
      delete window[cb]
      script.remove()
      fn()
    }

    window[cb] = (data) => {
      finish(() => {
        if (data && data.error) reject(new Error(data.error))
        else resolve(data)
      })
    }

    script.onerror = () => {
      finish(() => reject(new Error('Сеть недоступна')))
    }

    const query = Object.assign({ callback: cb }, params)
    script.src = API_URL + '?' + new URLSearchParams(query).toString()
    document.head.appendChild(script)
  })
}

export function fetchState() {
  return jsonp({})
}

export function sendAction(action, amount) {
  return jsonp({ action, amount })
}
