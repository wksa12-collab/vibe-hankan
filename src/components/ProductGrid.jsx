import { useSearchParams } from 'react-router-dom'
import ProductCard from './ProductCard.jsx'
import '../styles/product.css'

// 상품 card grid. card 를 누르면 주소에 ?product=상품id 를 붙이고, ProductDetail 이 상세 modal 을 띄운다.
// 메인의 상품 섹션과 상품 목록 화면이 같이 쓴다.
function ProductGrid({ items }) {
  const [, setSearchParams] = useSearchParams()

  // tab, 가격대 같은 다른 주소 값과 보던 위치(스크롤)는 그대로 둔다
  const openDetail = (product) => {
    setSearchParams(
      (params) => {
        params.set('product', product.id)
        return params
      },
      { replace: true, state: { keepScroll: true } },
    )
  }

  return (
    <div className="product-grid">
      {items.map((product) => (
        <ProductCard key={product.id} product={product} onOpen={openDetail} />
      ))}
    </div>
  )
}

export default ProductGrid
