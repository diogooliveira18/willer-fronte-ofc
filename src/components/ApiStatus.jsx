import { useState, useEffect } from 'react'

const API = 'http://localhost:3001'

export default function ApiStatus() {
  const [status, setStatus] = useState({ dot: '', text: 'verificando conexão...' })

  const check = async () => {
    try {
      const r = await fetch(`${API}/api`, { signal: AbortSignal.timeout(3000) })
      if (r.ok) {
        setStatus({ dot: 'online', text: 'API conectada · localhost:3001' })
      } else throw new Error()
    } catch {
      setStatus({ dot: 'offline', text: 'API offline · rode: npm run dev' })
    }
  }

  useEffect(() => {
    check()
    const interval = setInterval(check, 6000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="api-status">
      <div className={`status-dot ${status.dot}`}></div>
      <span>{status.text}</span>
    </div>
  )
}
