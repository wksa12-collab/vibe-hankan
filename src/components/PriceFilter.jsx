import FilterTabs from './FilterTabs.jsx'
import { productPrices } from '../data/productPrices.js'
import { productsPath } from '../data/productTabs.js'

// 가격대 버튼: 누르면 주소의 price 가 바뀐다. 고른 카테고리 tab 은 그대로 둔다.
function PriceFilter({ currentId, currentPrice }) {
  const items = productPrices.map((price) => ({
    name: price.name,
    to: productsPath(currentId, price.value),
    active: price.value === currentPrice,
  }))

  return <FilterTabs label="가격대" items={items} />
}

export default PriceFilter
