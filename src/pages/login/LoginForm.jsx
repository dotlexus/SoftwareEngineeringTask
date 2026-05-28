import { useState } from 'react'
import SocialLoginButtons from './SocialLoginButtons.jsx'

export default function LoginForm({ onCreateTeam, onNavigate }) {
  const [loginForm, setLoginForm] = useState({ id: '', password: '' })
  const [inviteCode, setInviteCode] = useState('')
  const [teamForm, setTeamForm] = useState({
    name: '',
    course: '',
    deadline: '2026-05-18',
  })
  const [mode, setMode] = useState('login')
  const [onboardingMode, setOnboardingMode] = useState('join')
  const [message, setMessage] = useState('')

  const updateLoginForm = (field, value) => {
    setLoginForm((current) => ({ ...current, [field]: value }))
    setMessage('')
  }

  const login = (event) => {
    event.preventDefault()

    const id = loginForm.id.trim()
    const password = loginForm.password.trim()

    if (id === 'test1' && password === '1234') {
      onNavigate('/dashboard')
      return
    }

    if (id === 'test2' && password === '1234') {
      setMode('onboarding')
      setMessage('')
      return
    }

    setMessage('아이디 또는 비밀번호가 올바르지 않습니다.')
  }

  const joinWithCode = () => {
    if (inviteCode.trim().toUpperCase() !== 'PA-9582') {
      setMessage('초대 코드를 다시 확인해주세요. 예시 코드는 PA-9582입니다.')
      return
    }

    onNavigate('/dashboard')
  }

  const updateTeamForm = (field, value) => {
    setTeamForm((current) => ({ ...current, [field]: value }))
    setMessage('')
  }

  const createTeam = () => {
    if (!teamForm.name.trim() || !teamForm.course.trim()) {
      setMessage('팀 이름과 수업 이름을 모두 입력해주세요.')
      return
    }

    onCreateTeam?.(teamForm)
  }

  if (mode === 'onboarding') {
    return (
      <section className="login-card onboarding-card" aria-label="팀 시작하기">
        <h2>팀 시작하기</h2>
        <p>{onboardingMode === 'join' ? '공유받은 초대 코드로 기존 팀에 참여하세요.' : '팀 이름과 수업 이름을 입력해 새 팀을 만드세요.'}</p>
        <div className="onboarding-tabs">
          <button
            className={onboardingMode === 'join' ? 'active' : ''}
            type="button"
            onClick={() => {
              setOnboardingMode('join')
              setMessage('')
            }}
          >
            초대 코드 입력
          </button>
          <button
            className={onboardingMode === 'create' ? 'active' : ''}
            type="button"
            onClick={() => {
              setOnboardingMode('create')
              setMessage('')
            }}
          >
            팀 생성하기
          </button>
        </div>
        {onboardingMode === 'join' ? (
          <label>
            <span>공유받은 초대 코드</span>
            <input
              type="text"
              placeholder="PA-9582"
              value={inviteCode}
              onChange={(event) => {
                setInviteCode(event.target.value)
                setMessage('')
              }}
            />
          </label>
        ) : (
          <>
            <label>
              <span>팀 이름</span>
              <input
                type="text"
                placeholder="예: 캡스톤 디자인 A팀"
                value={teamForm.name}
                onChange={(event) => updateTeamForm('name', event.target.value)}
              />
            </label>
            <label>
              <span>수업 이름</span>
              <input
                type="text"
                placeholder="예: 경영정보시스템 (2026-1)"
                value={teamForm.course}
                onChange={(event) => updateTeamForm('course', event.target.value)}
              />
            </label>
          </>
        )}
        {message && <p className="login-message">{message}</p>}
        <button
          className="primary-button full"
          type="button"
          onClick={onboardingMode === 'join' ? joinWithCode : createTeam}
        >
          {onboardingMode === 'join' ? '팀 참여하기' : '새 팀 만들기'}
        </button>
        <button className="text-button" type="button" onClick={() => setMode('login')}>다른 계정으로 로그인</button>
      </section>
    )
  }

  return (
    <form className="login-card" aria-label="로그인" onSubmit={login}>
      <h2>로그인</h2>
      <p>계정으로 로그인하여 계속하세요.</p>
      <label>
        <span>이메일 또는 학번</span>
        <input
          type="text"
          placeholder="test1 또는 test2"
          value={loginForm.id}
          onChange={(event) => updateLoginForm('id', event.target.value)}
        />
      </label>
      <label>
        <span>비밀번호</span>
        <input
          type="password"
          placeholder="1234"
          value={loginForm.password}
          onChange={(event) => updateLoginForm('password', event.target.value)}
        />
      </label>
      <div className="login-options">
        <label className="check-label">
          <input type="checkbox" />
          로그인 상태 유지
        </label>
        <button type="button">비밀번호 찾기</button>
      </div>
      {message && <p className="login-message">{message}</p>}
      <button className="primary-button full" type="submit">
        로그인
      </button>
      <div className="divider">또는 다른 계정으로 로그인</div>
      <SocialLoginButtons />
      <p className="signup-text">계정이 없으신가요? <button type="button">회원가입</button></p>
    </form>
  )
}
