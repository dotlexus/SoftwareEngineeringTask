import LoginForm from './login/LoginForm.jsx'
import LoginHero from './login/LoginHero.jsx'

export default function LoginPage({ onCreateTeam, onNavigate }) {
  return (
    <main className="login-page">
      <LoginHero />
      <LoginForm onCreateTeam={onCreateTeam} onNavigate={onNavigate} />
    </main>
  )
}
