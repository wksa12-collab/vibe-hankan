import { useEffect, useRef, useState } from 'react'
import { utilMenu, categoryMenu } from '../data/gnb.js'
import '../styles/header.css'

// 아직 이동할 화면이 없어서 모든 메뉴·아이콘은 눌러도 아무 일도 하지 않는 버튼이다.
// (햄버거 버튼과 drawer 닫기 버튼만 동작한다)

// 휴대폰 화면 기준 (header.css 의 @media 와 같은 값)
const MOBILE_QUERY = '(max-width: 767px)'

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <line x1="16" y1="16" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        d="M3 4h2.5l2 11h11l2-8H7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9" cy="19.5" r="1.4" fill="currentColor" />
      <circle cx="17" cy="19.5" r="1.4" fill="currentColor" />
    </svg>
  )
}

function Header() {
  // 스크롤을 조금이라도 내리면 true → 아래 옅은 그림자
  const [scrolled, setScrolled] = useState(false)
  // 휴대폰 메뉴(drawer) 열림 여부
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)
  const closeButtonRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // 넓은 화면으로 바뀌면 drawer 를 닫는다
  useEffect(() => {
    const media = window.matchMedia(MOBILE_QUERY)
    const onChange = () => {
      if (!media.matches) setMenuOpen(false)
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  // drawer 가 열려 있는 동안: 뒤 화면 스크롤 막기, Esc 로 닫기, 닫기 버튼에 초점
  useEffect(() => {
    if (!menuOpen) return
    const menuButton = menuButtonRef.current
    closeButtonRef.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
      menuButton?.focus()
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className={scrolled ? 'header is-scrolled' : 'header'}>
        {/* 위 작은 줄: 유틸 메뉴 (스크롤을 내리면 화면 위로 밀려 숨는다) */}
        <div className="header-util">
          <ul className="header-inner util-list">
            {utilMenu.map((name) => (
              <li key={name}>
                <button type="button" className="util-btn">{name}</button>
              </li>
            ))}
          </ul>
        </div>

        {/* 메인 줄: 로고 / 카테고리 / 아이콘 */}
        <div className="header-inner header-main">
          <button type="button" className="logo">한칸살림</button>

          <nav className="category" aria-label="카테고리">
            <ul className="category-list">
              {categoryMenu.map((name) => (
                <li key={name}>
                  <button type="button" className="category-btn">{name}</button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-icons">
            <button type="button" className="icon-btn" aria-label="검색">
              <SearchIcon />
            </button>
            <button type="button" className="icon-btn" aria-label="찜 0개">
              <HeartIcon />
              <span className="icon-count">0</span>
            </button>
            <button type="button" className="icon-btn" aria-label="장바구니 0개">
              <CartIcon />
              <span className="icon-count">0</span>
            </button>
            {/* 휴대폰 화면에서만 보이는 햄버거 버튼 */}
            <button
              type="button"
              ref={menuButtonRef}
              className="icon-btn menu-btn"
              aria-label="메뉴 열기"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      {/* 휴대폰 메뉴: 오른쪽에서 밀려 나오는 drawer. 바깥(어두운 배경)이나 X 를 누르면 닫힌다 */}
      <div className={menuOpen ? 'drawer is-open' : 'drawer'}>
        <div className="drawer-backdrop" onClick={closeMenu} aria-hidden="true" />
        <div
          id="mobile-menu"
          className="drawer-panel"
          role="dialog"
          aria-modal="true"
          aria-label="메뉴"
        >
          <div className="drawer-top">
            <button
              type="button"
              ref={closeButtonRef}
              className="drawer-close"
              aria-label="메뉴 닫기"
              onClick={closeMenu}
            >
              <CloseIcon />
            </button>
          </div>

          {/* 위: 카테고리 메뉴 */}
          <nav aria-label="카테고리">
            <ul className="drawer-category">
              {categoryMenu.map((name) => (
                <li key={name}>
                  <button type="button" className="drawer-category-btn">{name}</button>
                </li>
              ))}
            </ul>
          </nav>

          {/* 아래: 유틸 메뉴 */}
          <ul className="drawer-util">
            {utilMenu.map((name) => (
              <li key={name}>
                <button type="button" className="drawer-util-btn">{name}</button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}

export default Header
