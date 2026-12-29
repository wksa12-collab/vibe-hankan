import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import AuthField from '../components/AuthField.jsx'
import { login, logout, useCurrentMember } from '../data/authStore.js'
import '../styles/auth.css'

// 로그인 화면 (#/login). 이미 로그인했으면 인사말과 로그아웃 버튼을 보여 준다.
function Login() {
  const member = useCurrentMember()
  // 회원가입을 마치고 오면 가입한 이메일이 미리 채워진다
  const signedUpEmail = useLocation().state?.signedUpEmail
  const [email, setEmail] = useState(signedUpEmail ?? '')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [sending, setSending] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (sending) return
    const nextErrors = {}
    if (!email.trim()) nextErrors.email = '이메일을 입력해 주세요.'
    if (!password) nextErrors.password = '비밀번호를 입력해 주세요.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSending(true)
    try {
      const ok = await login({ email, password })
      if (ok) setPassword('')
      else setErrors({ form: '이메일 또는 비밀번호가 맞지 않습니다.' })
    } catch {
      setErrors({ form: '이 브라우저에서는 로그인할 수 없습니다. 주소가 https 나 localhost 인지 확인해 주세요.' })
    }
    setSending(false)
  }

  if (member) {
    return (
      <main className="auth-page">
        <div className="auth-box">
          <h1 className="auth-title">{member.name}님, 반갑습니다</h1>
          <p className="auth-text">{member.email} 로 로그인했습니다.</p>
          <Link to="/products" className="auth-submit">상품 보러 가기</Link>
          <button type="button" className="auth-sub-btn" onClick={logout}>로그아웃</button>
        </div>
      </main>
    )
  }

  return (
    <main className="auth-page">
      <form className="auth-box" onSubmit={handleSubmit} noValidate>
        <h1 className="auth-title">로그인</h1>
        {signedUpEmail && <p className="auth-text" role="status">가입이 끝났습니다. 로그인해 주세요.</p>}
        <AuthField
          label="이메일"
          type="email"
          autoComplete="email"
          value={email}
          error={errors.email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <AuthField
          label="비밀번호"
          type="password"
          autoComplete="current-password"
          value={password}
          error={errors.password}
          onChange={(event) => setPassword(event.target.value)}
        />
        {errors.form && <p className="auth-error" role="alert">{errors.form}</p>}
        <button type="submit" className="auth-submit" disabled={sending}>
          {sending ? '확인 중' : '로그인'}
        </button>
        <p className="auth-text">
          아직 회원이 아니라면 <Link to="/signup">회원가입</Link>
        </p>
      </form>
    </main>
  )
}

export default Login
