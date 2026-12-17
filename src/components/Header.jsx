import { utilMenu, categoryMenu } from '../data/gnb.js'
import '../styles/header.css'

// 아직 이동할 화면이 없어서 모든 메뉴·아이콘은 눌러도 아무 일도 하지 않는 버튼이다.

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
  return (
    <header className="header">
      {/* 위 작은 줄: 유틸 메뉴 */}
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
        </div>
      </div>
    </header>
  )
}

export default Header
