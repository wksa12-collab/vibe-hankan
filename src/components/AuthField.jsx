import { useId, useState } from 'react'

// 로그인·회원가입 입력 칸 하나: 이름표, 입력 칸, 빨간 안내 글
// type 이 password 면 오른쪽에 비밀번호 보기 눈 아이콘이 나온다.
function AuthField({ label, type = 'text', error, ...inputProps }) {
  const id = useId()
  const [visible, setVisible] = useState(false)
  const isPassword = type === 'password'

  return (
    <div className="auth-field">
      <label htmlFor={id}>{label}</label>
      <div className="auth-input-wrap">
        <input
          id={id}
          type={isPassword && visible ? 'text' : type}
          className={isPassword ? 'auth-input has-eye' : 'auth-input'}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          {...inputProps}
        />
        {isPassword && (
          <button
            type="button"
            className="auth-eye"
            aria-label={`${label} 보기`}
            aria-pressed={visible}
            onClick={() => setVisible(!visible)}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
                <circle cx="12" cy="12" r="3" />
                {/* 가려져 있을 때는 눈에 빗금 */}
                {!visible && <path d="M4 4l16 16" />}
              </g>
            </svg>
          </button>
        )}
      </div>
      {error && <p id={`${id}-error`} className="auth-error">{error}</p>}
    </div>
  )
}

export default AuthField
