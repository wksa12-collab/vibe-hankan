import { useState } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import PriceFilter from '../components/PriceFilter.jsx'
import ProductGrid from '../components/ProductGrid.jsx'
import ProductSearch from '../components/ProductSearch.jsx'
import ProductStatus from '../components/ProductStatus.jsx'
import ProductTabs from '../components/ProductTabs.jsx'
import { useProducts } from '../data/productStore.js'
import { productPrices } from '../data/productPrices.js'
import { findProductTab, productsPath } from '../data/productTabs.js'
import { productSorts, sellingPrice } from '../data/productSorts.js'
import '../styles/products-page.css'

// 처음에 보여 줄 상품 개수. '더보기'를 누를 때마다 이만큼 더 보여 준다.
const PAGE_SIZE = 12

// 상품 목록 화면 (#/products): 제목, 카테고리 tab, 검색창, 가격대, 결과 개수, 정렬, card grid, 더보기
// 고른 tab 과 가격대는 주소(?tab=...&price=...)에서 읽으므로 새로고침해도 유지된다.
function Products() {
  const { status, products } = useProducts()
  const [searchParams] = useSearchParams()
  const location = useLocation()
  const navigate = useNavigate()
  // 고른 정렬. tab 을 바꿔도 이 화면에 있는 동안 유지된다.
  const [sortId, setSortId] = useState('default')
  // 검색창에 입력한 글자. 정렬처럼 tab 을 바꿔도 유지된다.
  const [query, setQuery] = useState('')
  // tab 이 없거나 모르는 이름이면 '전체'
  const currentTab = findProductTab(searchParams.get('tab'))
  const currentSort = productSorts.find((sort) => sort.id === sortId)
  // price 가 없거나 버튼에 없는 값이면 '전체'(null)
  const currentPrice =
    productPrices.find((price) => String(price.value) === searchParams.get('price'))?.value ?? null

  // '1,000원 코너'로 왔으면 전에 입력한 검색어를 지워 그 가격 상품이 모두 보이게 한다
  const [lastKey, setLastKey] = useState(location.key)
  if (location.key !== lastKey) {
    setLastKey(location.key)
    if (location.state?.resetSearch) setQuery('')
  }

  // 지금 보여 줄 최대 개수. tab 을 바꾸면 다시 12개부터 보여 준다.
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [lastTabId, setLastTabId] = useState(currentTab.id)
  if (currentTab.id !== lastTabId) {
    setLastTabId(currentTab.id)
    setVisibleCount(PAGE_SIZE)
  }

  // 전체 상품 보기: tab, 검색, 가격대를 모두 처음으로 (정렬은 그대로)
  const resetFilters = () => {
    setQuery('')
    navigate(productsPath('all'), { state: { keepScroll: true } })
  }

  // 앞뒤 빈칸은 빼고, 영문은 대소문자를 구분하지 않는다
  const keyword = query.trim()
  const tabItems = products.filter(currentTab.match)
  // filter 가 새 배열을 만들기 때문에 sort 를 해도 원본 데이터 순서는 바뀌지 않는다
  const items = tabItems
    .filter((product) => currentPrice === null || sellingPrice(product) === currentPrice)
    .filter((product) => product.name.toLowerCase().includes(keyword.toLowerCase()))
    .sort(currentSort.compare)

  // 검색어와 이름이 맞는 상품이 하나도 없는지 (있는데 tab·가격대 때문에 안 보이는 것과 구분한다)
  const noSearchResult =
    keyword !== '' &&
    !products.some((product) => product.name.toLowerCase().includes(keyword.toLowerCase()))

  if (status !== 'ready') {
    return (
      <main className="products-page">
        <h1 className="products-page-title">전체 상품</h1>
        <ProductStatus status={status} />
      </main>
    )
  }

  return (
    <main className="products-page">
      <h1 className="products-page-title">전체 상품</h1>
      <ProductTabs currentId={currentTab.id} currentPrice={currentPrice} />
      <div className="products-page-filter">
        <ProductSearch value={query} onChange={setQuery} />
        <PriceFilter currentId={currentTab.id} currentPrice={currentPrice} />
      </div>
      <div className="products-page-bar">
        <p className="products-page-count" role="status">
          {currentTab.name}{keyword && ` · ${keyword}`} {items.length}개
        </p>
        <select
          className="products-page-sort"
          aria-label="정렬"
          value={sortId}
          onChange={(event) => setSortId(event.target.value)}
        >
          {productSorts.map((sort) => (
            <option key={sort.id} value={sort.id}>{sort.name}</option>
          ))}
        </select>
      </div>

      {items.length > 0 && <ProductGrid key={currentTab.id} items={items.slice(0, visibleCount)} />}
      {/* 아직 안 보인 상품이 있을 때만 나온다. 예: 상품 더 보기 (12/24) */}
      {items.length > visibleCount && (
        <button
          type="button"
          className="products-page-more"
          onClick={() => setVisibleCount(visibleCount + PAGE_SIZE)}
        >
          상품 더 보기 ({visibleCount}/{items.length})
        </button>
      )}
      {tabItems.length === 0 && <p className="products-page-empty">준비 중인 상품입니다.</p>}
      {tabItems.length > 0 && items.length === 0 && (
        <div className="products-page-empty">
          <p>{noSearchResult ? `'${keyword}' 검색 결과가 없습니다.` : '조건에 맞는 상품이 없습니다.'}</p>
          <button type="button" className="products-page-reset" onClick={resetFilters}>
            전체 상품 보기
          </button>
        </div>
      )}
    </main>
  )
}

export default Products
