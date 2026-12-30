import { Link } from 'react-router-dom'
import ProductGrid from '../components/ProductGrid.jsx'
import { products } from '../data/products.js'
import { useWishIds } from '../data/wishStore.js'
import '../styles/simple-page.css'

// 마이페이지 화면 (#/mypage): 찜한 상품 목록
function MyPage() {
  const wishIds = useWishIds()
  const items = products.filter((product) => wishIds.includes(product.id))

  return (
    <main className="simple-page">
      <h1 className="simple-page-title">마이페이지</h1>
      <section aria-labelledby="wish-title">
        <h2 id="wish-title" className="simple-page-subtitle">찜한 상품 {items.length}개</h2>
        {/* 상세를 보다가 마지막 찜을 풀어도 상세가 갑자기 닫히지 않게 grid 는 항상 둔다 */}
        <ProductGrid items={items} />
        {items.length === 0 && (
          <>
            <p className="simple-page-text simple-page-empty">찜한 상품이 없습니다.</p>
            <Link to="/products" className="simple-page-btn">필요한 것 찾기</Link>
          </>
        )}
      </section>
    </main>
  )
}

export default MyPage
