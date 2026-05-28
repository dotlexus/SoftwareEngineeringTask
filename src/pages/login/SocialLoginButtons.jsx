import { GoogleIcon } from '../../components/icons.jsx'

export default function SocialLoginButtons() {
  return (
    <div className="social-row">
      <button className="social-login google" type="button" aria-label="구글로 로그인">
        <GoogleIcon />
      </button>
      <button className="social-login naver" type="button" aria-label="네이버로 로그인">
        <span aria-hidden="true">N</span>
      </button>
      <button className="social-login kakao" type="button" aria-label="카카오톡으로 로그인">
        <span aria-hidden="true">Talk</span>
      </button>
    </div>
  )
}
