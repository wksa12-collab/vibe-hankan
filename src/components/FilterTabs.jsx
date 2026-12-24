import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

// 옆으로 늘어선 고르기 버튼 줄: 카테고리 tab 과 가격대 버튼이 같이 쓴다.
// items: { name: 글자, to: 누르면 바뀔 주소, active: 지금 고른 것인지 }
function FilterTabs({ label, items }) {
  const listRef = useRef(null)
  const activeName = items.find((item) => item.active)?.name

  // 휴대폰에서 고른 버튼이 화면 밖에 있으면 보이는 곳까지 옆으로 민다
  useEffect(() => {
    const list = listRef.current
    const active = list?.querySelector('[aria-current]')
    if (!active) return
    const listBox = list.getBoundingClientRect()
    const activeBox = active.getBoundingClientRect()
    list.scrollLeft += activeBox.left - listBox.left - (listBox.width - activeBox.width) / 2
  }, [activeName])

  return (
    <nav className="filter-tabs" aria-label={label}>
      <ul ref={listRef} className="product-tabs">
        {items.map((item) => (
          <li key={item.name}>
            {/* keepScroll: 고르기만 바꿀 때는 보던 위치를 그대로 둔다 (ScrollToTop 참고) */}
            <Link
              to={item.to}
              state={{ keepScroll: true }}
              className="product-tab"
              aria-current={item.active ? 'true' : undefined}
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default FilterTabs
