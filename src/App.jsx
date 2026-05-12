import { useState } from 'react'
import LoginScreen from './components/LoginScreen.jsx'
import RegisterScreen from './components/RegisterScreen.jsx'
import SuccessScreen from './components/SuccessScreen.jsx'

export default function App() {
  const [screen, setScreen] = useState('login')
  const [currentUser, setCurrentUser] = useState(null)
  const [prefillEmail, setPrefillEmail] = useState('')

  const handleLoginSuccess = (user) => {
    setCurrentUser(user)
    setScreen('success')
  }

  const handleGoRegister = () => {
    setScreen('register')
  }

  const handleGoLogin = (email = null) => {
    if (email) setPrefillEmail(email)
    setScreen('login')
  }

  const handleBack = () => {
    setCurrentUser(null)
    setScreen('login')
  }

  return (
    <>
      <div className="orb orb-1" />
      <div className="orb orb-2" />

      {screen === 'login' && (
        <LoginScreen
          key={prefillEmail}
          onSuccess={handleLoginSuccess}
          onGoRegister={handleGoRegister}
          prefillEmail={prefillEmail}
        />
      )}
      {screen === 'register' && (
        <RegisterScreen onGoLogin={handleGoLogin} />
      )}
      {screen === 'success' && (
        <SuccessScreen user={currentUser} onBack={handleBack} />
      )}
    </>
  )
}
