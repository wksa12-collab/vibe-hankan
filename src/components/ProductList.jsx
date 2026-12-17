import { products } from '../data/products.js'
import { PRODUCT_LIST_ID } from './HeroBanner.jsx'
import ProductCard from './ProductCard.jsx'
import '../styles/product.css'

// 첫 번째 콘텐츠 영역: 상품 card grid
// id 가 hero banner 의 '상품 보러 가기' 버튼이 찾아오는 위치다.
function ProductList() {
  return (
    <section id={PRODUCT_LIST_ID} className="product-list" aria-label="상품 목록">
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}

export default ProductList
