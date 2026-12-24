import Header from '../components/Header.jsx'
import HeroBanner, { PRODUCT_LIST_ID } from '../components/HeroBanner.jsx'
import CategoryShortcut from '../components/CategoryShortcut.jsx'
import ProductList from '../components/ProductList.jsx'
import UsageGuide from '../components/UsageGuide.jsx'
import { products } from '../data/products.js'

// 상품 데이터의 isBest / isNew 표시로 고른다
const bestProducts = products.filter((product) => product.isBest)
const newProducts = products.filter((product) => product.isNew)

function Home() {
  return (
    <>
      <Header />
      <HeroBanner />
      <CategoryShortcut />
      <ProductList title="베스트" items={bestProducts} />
      <ProductList title="신상품" items={newProducts} />
      {/* hero banner 의 '상품 보러 가기' 버튼이 찾아오는 위치 */}
      <ProductList id={PRODUCT_LIST_ID} title="전체 상품" items={products} />
      <UsageGuide />
    </>
  )
}

export default Home
