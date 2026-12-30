import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { utilMenu, categoryMenu } from '../data/gnb.js'
import { findProductTab, productTabs, productsPath } from '../data/productTabs.js'
import { useCart } from '../data/cartStore.js'
import { useWishIds } from '../data/wishStore.js'
import '../styles/header.css'

// 카테고리 메뉴는 상품 목록 화면으로 이동한다.
// 로고를 누르면 메인 화면으로 이동한다.
// 검색 아이콘을 누르면 상품 목록 화면의 검색창으로 이동한다.
// 찜 아이콘의 숫자는 하트를 누른 상품 개수, 장바구니 아이콘의 숫자는 담은 상품 종류 수이다.
// 유틸 메뉴, 찜, 장바구니는 각자의 화면으로 이동하고, 고객센터는 footer 의 고객센터로 내려간다.
// 지금 보고 있는 화면의 메뉴는 aria-current 로 표시하고, header.css 에서 주 색으로 칠한다.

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

// 카테고리 메뉴 하나: 같은 이름의 tab 으로 이동한다.
// tab 이 없는 '1,000원 코너'는 tab '전체' + 가격대 1,000원으로 이동하고, 입력해 둔 검색어는 지운다.
function CategoryItem({ name, className, active, onNavigate }) {
  const tab = productTabs.find((item) => item.name === name)
  return (
    <Link
      to={tab ? productsPath(tab.id) : productsPath('all', 1000)}
      state={tab ? undefined : { resetSearch: true }}
      className={tab ? className : `${className} is-price-corner`}
      aria-current={active ? 'page' : undefined}
      onClick={onNavigate}
    >
      {name}
    </Link>
  )
}

// 유틸 메뉴 하나: 화면이 있으면 그 화면으로, 없으면(고객센터) 지금 화면의 footer 고객센터로 간다
function UtilItem({ item, className, active, onNavigate }) {
  if (item.path) {
    return (
      <Link
        to={item.path}
        className={className}
        aria-current={active ? 'page' : undefined}
        onClick={onNavigate}
      >
        {item.name}
      </Link>
    )
  }

  const goToCustomerCenter = () => {
    onNavigate?.()
    // 휴대폰 메뉴가 닫혀 스크롤이 풀린 다음에 내려간다
    setTimeout(() => {
      document.getElementById('customer-center')?.scrollIntoView({ block: 'center' })
    }, 0)
  }

  return (
    <button type="button" className={className} onClick={goToCustomerCenter}>
      {item.name}
    </button>
  )
}

function Header() {
  // 이미 상품 목록 화면이면 고른 tab 을 그대로 둔 채 검색창으로 간다
  const location = useLocation()
  const searchPath =
    location.pathname === '/products' ? `/products${location.search}` : '/products'

  // 상품 목록 화면에서 지금 고른 tab 이름 (다른 화면이면 null)
  const currentCategory =
    location.pathname === '/products'
      ? findProductTab(new URLSearchParams(location.search).get('tab')).name
      : null

  // 찜한 상품 개수
  const wishCount = useWishIds().length
  // 장바구니에 담은 상품 종류 수
  const cartCount = useCart().length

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
            {utilMenu.map((item) => (
              <li key={item.name}>
                <UtilItem item={item} className="util-btn" active={item.path === location.pathname} />
              </li>
            ))}
          </ul>
        </div>

        {/* 메인 줄: 로고 / 카테고리 / 아이콘 */}
        <div className="header-inner header-main">
          <Link to="/" className="logo">한칸살림</Link>

          <nav className="category" aria-label="카테고리">
            <ul className="category-list">
              {categoryMenu.map((name) => (
                <li key={name}>
                  <CategoryItem name={name} className="category-btn" active={name === currentCategory} />
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-icons">
            <Link to={searchPath} state={{ focusSearch: true }} className="icon-btn" aria-label="검색">
              <SearchIcon />
            </Link>
            <Link to="/mypage" className="icon-btn" aria-label={`찜 ${wishCount}개`}>
              <HeartIcon />
              <span className="icon-count">{wishCount}</span>
            </Link>
            <Link to="/cart" className="icon-btn" aria-label={`장바구니 ${cartCount}개`}>
              <CartIcon />
              <span className="icon-count">{cartCount}</span>
            </Link>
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
                  <CategoryItem
                    name={name}
                    className="drawer-category-btn"
                    active={name === currentCategory}
                    onNavigate={closeMenu}
                  />
                </li>
              ))}
            </ul>
          </nav>

          {/* 아래: 유틸 메뉴 */}
          <ul className="drawer-util">
            {utilMenu.map((item) => (
              <li key={item.name}>
                <UtilItem
                  item={item}
                  className="drawer-util-btn"
                  active={item.path === location.pathname}
                  onNavigate={closeMenu}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}

export default Header
