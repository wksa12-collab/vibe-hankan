import { useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductModal from './ProductModal.jsx'
import { useProducts } from '../data/productStore.js'

// 주소에 ?product=상품id 가 있으면 보던 화면 위에 그 상품의 상세 modal 을 띄운다.
// 주소에 남으므로 새로고침하거나 주소로 바로 열어도 나온다. (예: #/products?product=mug)
function ProductDetail() {
  const { products } = useProducts()
  const [searchParams, setSearchParams] = useSearchParams()
  const product = products.find((item) => item.id === searchParams.get('product'))

  // 닫기: 주소에서 product 만 뺀다. 보던 위치(스크롤)는 그대로 둔다.
  const close = useCallback(() => {
    setSearchParams(
      (params) => {
        params.delete('product')
        return params
      },
      { replace: true, state: { keepScroll: true } },
    )
  }, [setSearchParams])

  return product ? <ProductModal key={product.id} product={product} onClose={close} /> : null
}

export default ProductDetail
