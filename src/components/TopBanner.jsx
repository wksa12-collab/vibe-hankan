import { useState } from 'react'
import '../styles/top-banner.css'

// GNB 위 띠배너. X 를 누르면 사라지고, 닫은 것을 session storage 에 기억한다.
// (새로고침해도 닫힌 채로 있고, 브라우저 탭을 닫았다가 새로 열면 다시 보인다)
const STORAGE_KEY = 'topBannerClosed'

// 브라우저가 저장소를 막아 두면 오류가 나므로, 그때는 기억하지 않고 그냥 넘어간다
function readClosed() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

function saveClosed() {
  try {
    sessionStorage.setItem(STORAGE_KEY, 'true')
  } catch {
    // 저장하지 못해도 지금 화면에서는 닫힌다
  }
}

function TopBanner() {
  const [closed, setClosed] = useState(readClosed)

  if (closed) return null

  const handleClose = () => {
    saveClosed()
    setClosed(true)
  }

  return (
    <aside className="top-banner" aria-label="혜택 안내">
      <div className="top-banner-inner">
        <p className="top-banner-text">첫 주문 배송비 무료</p>
        <button type="button" className="top-banner-close" aria-label="띠배너 닫기" onClick={handleClose}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </aside>
  )
}

export default TopBanner
