import { useState } from 'react'
import Logo from './Logo.jsx'
import Toast from './Toast.jsx'

const API = 'http://localhost:3001'

export default function RegisterScreen({ onGoLogin }) {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState(null)

  const doRegister = async () => {
    setToast(null)
    if (!nome || !email || !senha) {
      setToast({ msg: 'Preencha todos os campos.', type: 'error' })
      return
    }
    if (senha.length < 4) {
      setToast({ msg: 'A senha deve ter ao menos 4 caracteres.', type: 'error' })
      return
    }
    setLoading(true)
    try {
      const r = await fetch(`${API}/api/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, email, senha }),
      })
      const data = await r.json()
      if (r.ok) {
        setToast({ msg: 'Conta criada com sucesso! Faça login.', type: 'success' })
        setTimeout(() => onGoLogin(email), 1400)
      } else {
        setToast({ msg: data.erro || 'Erro ao criar conta.', type: 'error' })
      }
    } catch {
      setToast({ msg: 'Não foi possível conectar à API. Verifique se o servidor está rodando.', type: 'error' })
    } finally {
      setLoading(false)
    }
  }

  const handleKey = (e) => { if (e.key === 'Enter') doRegister() }

  return (
    <div className="screen-wrapper">
      <div className="card">
        <Logo gradId="grad-register" />

        <h2 className="screen-title">Criar conta</h2>
        <p className="screen-sub">Rápido, seguro e gratuito</p>

        <Toast {...(toast || {})} />

        <div className="field">
          <label>Nome completo</label>
          <div className="input-wrap">
            <span className="input-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="4"/><path d="M6 20v-2a6 6 0 0 1 12 0v2"/></svg>
            </span>
            <input
              type="text"
              placeholder="João Silva"
              autoComplete="name"
              value={nome}
              onChange={e => setNome(e.target.value)}
              onKeyDown={handleKey}
            />
          </div>
        </div>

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
              placeholder="mínimo 4 caracteres"
              autoComplete="new-password"
              value={senha}
              onChange={e => setSenha(e.target.value)}
              onKeyDown={handleKey}
            />
          </div>
        </div>

        <button className="btn-primary" onClick={doRegister} disabled={loading}>
          {loading ? <><span className="spinner"></span>Aguarde...</> : 'Criar minha conta'}
        </button>

        <div className="divider">ou</div>

        <div className="switch-link">
          Já tem conta? <button onClick={() => onGoLogin(null)}>Fazer login</button>
        </div>
      </div>
    </div>
  )
}
