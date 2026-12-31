import { useSyncExternalStore } from 'react'
import { supabase } from '../lib/supabase.js'

// Supabase 의 products 표에서 불러온 상품. 모든 화면이 이 상품 하나를 같이 쓴다.
// status: 'loading' 불러오는 중 / 'ready' 다 불러옴 / 'error' 실패
let state = { status: 'loading', products: [] }
const listeners = new Set()

function update(next) {
  state = next
  listeners.forEach((listener) => listener())
}

export function subscribeProducts(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function getProductState() {
  return state
}

// DB 칸 이름을 화면 코드가 쓰는 이름으로 바꾼다
function toProduct(row) {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    price: row.price,
    salePrice: row.sale_price,
    stock: row.stock,
    image: row.image,
    description: row.description,
    isNew: row.is_new,
    isBest: row.is_best,
  }
}

// 상품 불러오기: 사이트가 열릴 때 한 번(main.jsx), '다시 시도'를 누를 때 한 번 더
export async function loadProducts() {
  update({ status: 'loading', products: [] })
  try {
    if (!supabase) throw new Error('Supabase 에 접속할 수 없습니다.')
    const { data, error } = await supabase
      .from('products')
      .select('id, name, category, price, sale_price, stock, image, description, is_new, is_best')
      .order('sort_order')
    if (error) throw error
    update({ status: 'ready', products: data.map(toProduct) })
  } catch (error) {
    console.error('상품 불러오기 실패', error)
    update({ status: 'error', products: [] })
  }
}

// 화면에서 상품을 읽는다. 다 불러오면 화면도 다시 그려진다.
export function useProducts() {
  return useSyncExternalStore(subscribeProducts, getProductState)
}
