import { Link } from 'react-router-dom'
import ProductGrid from './ProductGrid.jsx'

// 메인의 상품 섹션 하나: 제목 + 상품 card grid
// 베스트, 신상품, 전체 상품이 이 부품을 같이 쓴다. (제목과 보여 줄 상품만 다르다)
// limit: 화면에 보여 줄 최대 개수 (없으면 모두)
// threeRows: 화면 폭이 바뀌어도 3줄까지만 보여 준다 (4열 12개, 2열 6개. limit 12 와 같이 쓴다)
// moreTo: 상품이 limit 보다 많을 때 제목 오른쪽 '더 보기'가 이동할 주소
function ProductList({ title, items, limit = Infinity, threeRows = false, moreTo }) {
  // 보여 줄 상품이 없으면 제목만 남지 않게 섹션을 숨긴다
  if (items.length === 0) return null

  const hasMore = moreTo && items.length > limit

  return (
    <section
      className={`product-list${threeRows ? ' product-list-three-rows' : ''}`}
      aria-label={title}
    >
      <div className="product-list-head">
        <h2 className="product-list-title">{title}</h2>
        {hasMore && (
          <Link to={moreTo} className="product-list-more" aria-label={`${title} 더 보기`}>
            더 보기 &gt;
          </Link>
        )}
      </div>
      <ProductGrid items={items.slice(0, limit)} />
    </section>
  )
}

export default ProductList
