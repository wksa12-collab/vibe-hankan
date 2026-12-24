import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// 화면이 바뀌면 맨 위부터 보이게 한다. (화면에 그리는 것은 없다)
// 상품 목록 안에서 tab 만 바꿀 때(keepScroll)는 그대로 둔다.
function ScrollToTop() {
  const location = useLocation()

  useEffect(() => {
    if (!location.state?.keepScroll) window.scrollTo(0, 0)
  }, [location])

  return null
}

export default ScrollToTop
