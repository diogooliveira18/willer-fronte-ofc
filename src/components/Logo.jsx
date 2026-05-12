export default function Logo({ gradId = 'grad1' }) {
  return (
    <div className="logo-wrap">
      <svg className="logo-icon" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#4a9eff', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#1a6ef5', stopOpacity: 1 }} />
          </linearGradient>
        </defs>
        <path
          d="M 22 10 Q 22 10 62 10 Q 78 10 78 24 Q 78 36 62 38 L 42 40 L 42 52 L 66 52 Q 74 52 74 60 Q 74 66 66 66 L 42 66 L 42 90 Q 42 95 36 95 Q 30 95 30 90 L 30 66 L 30 40 L 30 16 Q 30 10 22 10 Z"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 38 22 L 65 22 Q 70 22 70 28 Q 70 33 65 34 L 38 36"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.5"
        />
      </svg>
      <div className="logo-text">
        <span className="name">Fluxo</span>
        <span className="sub">Bank</span>
      </div>
    </div>
  )
}
