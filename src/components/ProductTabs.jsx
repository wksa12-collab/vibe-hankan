import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { productTabs, productsPath } from '../data/productTabs.js'

// 카테고리 tab: 누르면 주소의 tab 이 바뀌고, 고른 tab 은 주 색이 된다.
function ProductTabs({ currentId }) {
  const listRef = useRef(null)

  // 휴대폰에서 고른 tab 이 화면 밖에 있으면 보이는 곳까지 옆으로 민다
  useEffect(() => {
    const list = listRef.current
    const active = list?.querySelector('[aria-current]')
    if (!active) return
    const listBox = list.getBoundingClientRect()
    const activeBox = active.getBoundingClientRect()
    list.scrollLeft += activeBox.left - listBox.left - (listBox.width - activeBox.width) / 2
  }, [currentId])

  return (
    <nav aria-label="상품 카테고리">
      <ul ref={listRef} className="product-tabs">
        {productTabs.map((tab) => (
          <li key={tab.id}>
            {/* keepScroll: tab 만 바꿀 때는 보던 위치를 그대로 둔다 (ScrollToTop 참고) */}
            <Link
              to={productsPath(tab.id)}
              state={{ keepScroll: true }}
              className="product-tab"
              aria-current={tab.id === currentId ? 'true' : undefined}
            >
              {tab.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default ProductTabs
