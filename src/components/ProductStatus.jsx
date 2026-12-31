import { loadProducts } from '../data/productStore.js'
import '../styles/products-page.css'

// 상품이 아직 없을 때 상품 자리에 나오는 안내: 불러오는 중 / 실패 + 다시 시도 버튼
function ProductStatus({ status }) {
  return (
    <div className="products-page-empty" role="status">
      {status === 'error' ? (
        <>
          <p>상품을 불러오지 못했어요. 잠시 후 다시 시도해 주세요</p>
          <button type="button" className="products-page-reset" onClick={loadProducts}>
            다시 시도
          </button>
        </>
      ) : (
        <p>상품을 불러오는 중이에요</p>
      )}
    </div>
  )
}

export default ProductStatus
