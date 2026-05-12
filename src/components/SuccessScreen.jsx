export default function SuccessScreen({ user, onBack }) {
  return (
    <div className="screen-wrapper">
      <div className="card">
        <div className="success-icon-wrap">
          <div className="success-circle">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <polyline
                className="check-svg"
                points="8,21 16,29 32,13"
                stroke="white"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="40"
                strokeDashoffset="40"
                style={{ animation: 'drawCheck 0.4s ease 0.3s forwards' }}
              />
            </svg>
          </div>
        </div>

        <h2 className="success-title">Login efetuado com sucesso!</h2>
        <p className="success-sub">
          Parabéns! Sua identidade foi verificada.<br />
          Bem-vindo ao Fluxo Bank.
        </p>
        <p className="user-welcome">
          Olá, {user?.nome || user?.email}! 👋
        </p>

        <button className="btn-primary" onClick={onBack}>
          Voltar à tela inicial
        </button>

        <button className="btn-ghost" style={{ marginTop: 12 }} onClick={onBack}>
          Fazer logout
        </button>
      </div>
    </div>
  )
}
