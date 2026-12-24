// 상품 목록 화면의 정렬 4개
// compare: 두 상품의 순서를 정하는 기준. 값이 같으면 원래(기본) 순서를 지킨다.

// 실제로 파는 가격: 할인가가 있으면 할인가, 없으면 정가
export const sellingPrice = (product) => product.salePrice ?? product.price
// 할인율: 할인이 없으면 0
const saleRate = (product) => 1 - sellingPrice(product) / product.price

export const productSorts = [
  { id: 'default', name: '기본순', compare: () => 0 },
  { id: 'price-low', name: '낮은 가격순', compare: (a, b) => sellingPrice(a) - sellingPrice(b) },
  { id: 'price-high', name: '높은 가격순', compare: (a, b) => sellingPrice(b) - sellingPrice(a) },
  { id: 'sale-rate', name: '할인율순', compare: (a, b) => saleRate(b) - saleRate(a) },
]
