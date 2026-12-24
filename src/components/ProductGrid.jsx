import { useCallback, useState } from 'react'
import ProductCard from './ProductCard.jsx'
import ProductModal from './ProductModal.jsx'
import '../styles/product.css'

// 상품 card grid + card 를 누르면 열리는 상세 modal
// 메인의 상품 섹션과 상품 목록 화면이 같이 쓴다.
function ProductGrid({ items }) {
  // 지금 modal 로 보고 있는 상품 (없으면 null = modal 닫힘)
  const [selected, setSelected] = useState(null)
  const closeModal = useCallback(() => setSelected(null), [])

  return (
    <>
      <div className="product-grid">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} onOpen={setSelected} />
        ))}
      </div>

      {selected && <ProductModal product={selected} onClose={closeModal} />}
    </>
  )
}

export default ProductGrid
