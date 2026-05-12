import { useState } from 'react'
import Logo from './Logo.jsx'
import Toast from './Toast.jsx'
import ApiStatus from './ApiStatus.jsx'

const API = 'http://localhost:3001'

export default function LoginScreen({ onSuccess, onGoRegister, prefillEmail = '' }) {
  const [email, setEmail] = useState(prefillEmail)
  const [senha, setSenha] = useState('')
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState(null)

  const doLogin = async () => {
    setToast(null)
    if (!email || !senha) {
      setToast({ msg: 'Preencha todos os campos.', type: 'error' })
      return
    }
    setLoading(true)
    try {
      const r = await fetch(`${API}/api/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, senha }),
      })
      const data = await r.json()
      if (r.ok) {
        onSuccess(data.usuario)
      } else {
        setToast({ msg: data.erro || 'Credenciais inválidas.', type: 'error' })
      }
    } catch {
      setToast({ msg: 'Não foi possível conectar à API. Verifique se o servidor está rodando.', type: 'error' })
    } finally {
      setLoading(false)
    }
  }

  const handleKey = (e) => { if (e.key === 'Enter') doLogin() }

  return (
    <div className="screen-wrapper">
      <div className="card">
        <Logo gradId="grad-login" />
        <ApiStatus />

        <h2 className="screen-title">Bem-vindo de volta</h2>
        <p className="screen-sub">Acesse sua conta para continuar</p>

        <Toast {...(toast || {})} />

        <div className="field">
          <label>E-mail</label>
          <div className="input-wrap">
            <span className="input-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            </span>
            <input
              type="email"
              placeholder="seu@email.com"
              autoComplete="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              onKeyDown={handleKey}
            />
          </div>
        </div>

        <div className="field">
          <label>Senha</label>
          <div className="input-wrap">
            <span className="input-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            </span>
            <input
              type="password"
              placeholder="••••••••"
              autoComplete="current-password"
              value={senha}
              onChange={e => setSenha(e.target.value)}
              onKeyDown={handleKey}
            />
          </div>
        </div>

        <button className="btn-primary" onClick={doLogin} disabled={loading}>
          {loading ? <><span className="spinner"></span>Aguarde...</> : 'Entrar na conta'}
        </button>

        <div className="divider">ou</div>

        <div className="switch-link">
          Não tem conta? <button onClick={onGoRegister}>Criar conta gratuita</button>
        </div>
      </div>
    </div>
  )
}
