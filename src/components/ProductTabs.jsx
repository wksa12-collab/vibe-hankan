import FilterTabs from './FilterTabs.jsx'
import { productTabs, productsPath } from '../data/productTabs.js'

// 카테고리 tab: 누르면 주소의 tab 이 바뀐다. 고른 가격대는 그대로 둔다.
function ProductTabs({ currentId, currentPrice }) {
  const items = productTabs.map((tab) => ({
    name: tab.name,
    to: productsPath(tab.id, currentPrice),
    active: tab.id === currentId,
  }))

  return <FilterTabs label="상품 카테고리" items={items} />
}

export default ProductTabs
