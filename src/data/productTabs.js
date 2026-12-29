// 상품 목록 화면의 카테고리 tab 7개
// id 는 주소에 남는 이름이다. (예: #/products?tab=kitchen)
// match: 그 tab 에서 보여 줄 상품인지 고르는 기준
export const productTabs = [
  { id: 'all', name: '전체', match: () => true },
  { id: 'storage', name: '수납', match: (product) => product.category === '수납' },
  { id: 'kitchen', name: '주방', match: (product) => product.category === '주방' },
  { id: 'bath', name: '욕실', match: (product) => product.category === '욕실' },
  { id: 'stationery', name: '문구', match: (product) => product.category === '문구' },
  { id: 'best', name: '베스트', match: (product) => product.isBest },
  { id: 'new', name: '신상품', match: (product) => product.isNew },
]

// 주소의 tab 이름으로 tab 을 찾는다. 없거나 모르는 이름이면 '전체'
export function findProductTab(tabId) {
  return productTabs.find((tab) => tab.id === tabId) ?? productTabs[0]
}

// tab 과 가격대가 선택된 상품 목록 화면 주소. '전체'인 것은 주소에 붙이지 않는다.
// 예: productsPath('kitchen', 2000) → /products?tab=kitchen&price=2000
export function productsPath(tabId, price = null) {
  const params = new URLSearchParams()
  if (tabId !== 'all') params.set('tab', tabId)
  if (price !== null) params.set('price', price)
  const search = params.toString()
  return search ? `/products?${search}` : '/products'
}
