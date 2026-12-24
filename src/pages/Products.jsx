import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductGrid from '../components/ProductGrid.jsx'
import ProductTabs from '../components/ProductTabs.jsx'
import { products } from '../data/products.js'
import { productTabs } from '../data/productTabs.js'
import { productSorts } from '../data/productSorts.js'
import '../styles/products-page.css'

// 상품 목록 화면 (#/products): 제목, 카테고리 tab, 결과 개수, 정렬, card grid
// 고른 tab 은 주소(?tab=...)에서 읽으므로 새로고침해도 유지된다.
function Products() {
  const [searchParams] = useSearchParams()
  // 고른 정렬. tab 을 바꿔도 이 화면에 있는 동안 유지된다.
  const [sortId, setSortId] = useState('default')
  const tabId = searchParams.get('tab')
  // tab 이 없거나 모르는 이름이면 '전체'
  const currentTab = productTabs.find((tab) => tab.id === tabId) ?? productTabs[0]
  const currentSort = productSorts.find((sort) => sort.id === sortId)
  // filter 가 새 배열을 만들기 때문에 sort 를 해도 원본 데이터 순서는 바뀌지 않는다
  const items = products.filter(currentTab.match).sort(currentSort.compare)

  return (
    <main className="products-page">
      <h1 className="products-page-title">전체상품</h1>
      <ProductTabs currentId={currentTab.id} />
      <div className="products-page-bar">
        <p className="products-page-count" role="status">
          {currentTab.name} {items.length}개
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

      {items.length > 0 ? (
        <ProductGrid key={currentTab.id} items={items} />
      ) : (
        <p className="products-page-empty">준비 중인 상품입니다</p>
      )}
    </main>
  )
}

export default Products
