import HeroBanner from '../components/HeroBanner.jsx'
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
      <HeroBanner />
      <CategoryShortcut />
      <ProductList title="베스트" items={bestProducts} />
      <ProductList title="신상품" items={newProducts} />
      <ProductList title="전체 상품" items={products} />
      <UsageGuide />
    </>
  )
}

export default Home
