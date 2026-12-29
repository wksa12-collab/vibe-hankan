import HeroBanner from '../components/HeroBanner.jsx'
import CategoryShortcut from '../components/CategoryShortcut.jsx'
import ProductList from '../components/ProductList.jsx'
import UsageGuide from '../components/UsageGuide.jsx'
import { products } from '../data/products.js'
import { productsPath } from '../data/productTabs.js'

// 상품 데이터의 isBest / isNew 표시로 고른다
const bestProducts = products.filter((product) => product.isBest)
const newProducts = products.filter((product) => product.isNew)

// 베스트, 신상품은 메인에서 4개까지만 보여 준다
const HOME_LIMIT = 4
// 전체 상품은 3줄(4열 x 3줄 = 12개)까지만 보여 주고, 나머지는 '더 보기'로 상품 목록 화면에서 본다
const HOME_ALL_LIMIT = 12

function Home() {
  return (
    <>
      <HeroBanner />
      <CategoryShortcut />
      <ProductList title="베스트" items={bestProducts} limit={HOME_LIMIT} moreTo={productsPath('best')} />
      <ProductList title="신상품" items={newProducts} limit={HOME_LIMIT} moreTo={productsPath('new')} />
      <ProductList
        title="전체 상품"
        items={products}
        limit={HOME_ALL_LIMIT}
        threeRows
        moreTo={productsPath('all')}
      />
      <UsageGuide />
    </>
  )
}

export default Home
