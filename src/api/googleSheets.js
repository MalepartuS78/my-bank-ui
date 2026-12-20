const API_URL = import.meta.env.VITE_API_URL

function jsonp(params) {
  return new Promise((resolve, reject) => {
    const cb = 'mb_' + Date.now() + '_' + Math.floor(Math.random() * 1e6)
    const script = document.createElement('script')
    const timer = setTimeout(() => {
      cleanup()
      reject(new Error('Сервер не отвечает'))
    }, 8000)
    function cleanup() {
      clearTimeout(timer)
      delete window[cb]
      script.remove()
    }
    window[cb] = (data) => {
      cleanup()
      if (data && data.error) reject(new Error(data.error))
      else resolve(data)
    }
    script.onerror = () => { cleanup(); reject(new Error('Сеть недоступна')) }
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