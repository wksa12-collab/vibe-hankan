import { useCallback, useState } from 'react'
import ProductCard from './ProductCard.jsx'
import ProductModal from './ProductModal.jsx'
import '../styles/product.css'

// 상품 섹션 하나: 제목 + 상품 card grid
// 베스트, 신상품, 전체 상품이 이 부품을 같이 쓴다. (제목과 보여 줄 상품만 다르다)
// id 는 버튼을 눌러 찾아올 위치가 필요할 때 쓴다.
function ProductList({ id, title, items }) {
  // 지금 modal 로 보고 있는 상품 (없으면 null = modal 닫힘)
  const [selected, setSelected] = useState(null)
  const closeModal = useCallback(() => setSelected(null), [])

  // 보여 줄 상품이 없으면 제목만 남지 않게 섹션을 숨긴다
  if (items.length === 0) return null

  return (
    <section id={id} className="product-list" aria-label={title}>
      <h2 className="product-list-title">{title}</h2>
      <div className="product-grid">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} onOpen={setSelected} />
        ))}
      </div>

      {selected && <ProductModal product={selected} onClose={closeModal} />}
    </section>
  )
}

export default ProductList
