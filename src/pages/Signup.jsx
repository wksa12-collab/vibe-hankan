import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import AuthField from '../components/AuthField.jsx'
import { signup, useCurrentMember } from '../data/authStore.js'
import '../styles/auth.css'

const PASSWORD_MIN = 8

// 잘못 쓴 칸마다 안내 글을 만든다. 모두 맞으면 빈 객체
function checkForm({ name, email, password, passwordCheck }) {
  const errors = {}
  if (!name.trim()) errors.name = '이름을 입력해 주세요.'
  if (!email.trim()) errors.email = '이메일을 입력해 주세요.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = '이메일 모양을 확인해 주세요. (예: hankan@example.com)'
  if (!password) errors.password = '비밀번호를 입력해 주세요.'
  else if (password.length < PASSWORD_MIN) errors.password = `비밀번호는 ${PASSWORD_MIN}자 이상이어야 합니다.`
  if (!passwordCheck) errors.passwordCheck = '비밀번호를 한 번 더 입력해 주세요.'
  else if (password !== passwordCheck) errors.passwordCheck = '비밀번호가 서로 다릅니다.'
  return errors
}

// 회원가입 화면 (#/signup). 가입하면 로그인 화면으로 간다.
function Signup() {
  const member = useCurrentMember()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', passwordCheck: '' })
  const [errors, setErrors] = useState({})
  const [sending, setSending] = useState(false)

  // 이미 로그인했으면 로그인 화면(인사말, 로그아웃)으로 보낸다
  if (member) return <Navigate to="/login" replace />

  // 입력 칸 하나에 필요한 값 묶음
  const field = (key) => ({
    value: form[key],
    error: errors[key],
    onChange: (event) => setForm({ ...form, [key]: event.target.value }),
  })

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (sending) return
    const nextErrors = checkForm(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSending(true)
    try {
      if (await signup(form)) {
        navigate('/login', { replace: true, state: { signedUpEmail: form.email.trim() } })
        return
      }
      setErrors({ email: '이미 가입한 이메일입니다.' })
    } catch {
      setErrors({ form: '이 브라우저에서는 가입할 수 없습니다. 주소가 https 나 localhost 인지 확인해 주세요.' })
    }
    setSending(false)
  }

  return (
    <main className="auth-page">
      <form className="auth-box" onSubmit={handleSubmit} noValidate>
        <h1 className="auth-title">회원가입</h1>
        <p className="auth-notice">연습용 사이트입니다. 실제 이름, 이메일, 비밀번호는 쓰지 마세요.</p>
        <AuthField label="이름" autoComplete="name" {...field('name')} />
        <AuthField label="이메일" type="email" autoComplete="email" {...field('email')} />
        <AuthField
          label="비밀번호"
          type="password"
          autoComplete="new-password"
          placeholder={`${PASSWORD_MIN}자 이상`}
          {...field('password')}
        />
        <AuthField label="비밀번호 확인" type="password" autoComplete="new-password" {...field('passwordCheck')} />
        {errors.form && <p className="auth-error" role="alert">{errors.form}</p>}
        <button type="submit" className="auth-submit" disabled={sending}>
          {sending ? '가입 중' : '회원가입'}
        </button>
        <p className="auth-text">
          이미 회원이라면 <Link to="/login">로그인</Link>
        </p>
      </form>
    </main>
  )
}

export default Signup
