import { Brand } from '../../components/ui.jsx'

export default function LoginHero() {
  return (
    <section className="login-hero">
      <Brand />
      <h1>함께 만드는 팀 프로젝트, 더 스마트하게</h1>
      <p>대학생 팀 프로젝트를 위한 올인원 협업 플랫폼</p>
      <div className="mascot-card">
        <span className="mascot" aria-hidden="true">🍍</span>
        <div className="check-board">
          <span />
          <span />
          <span />
        </div>
      </div>
    </section>
  )
}
