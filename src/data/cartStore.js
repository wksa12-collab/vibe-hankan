import { useSyncExternalStore } from 'react'
import { getProductState, subscribeProducts } from './productStore.js'

// 장바구니 목록: [{ id: 상품 id, quantity: 수량 }]
// 담기 버튼, GNB 숫자, 장바구니 화면이 이 목록 하나를 같이 본다. (wishStore.js 와 같은 방식)
// local storage 에 기억해서 새로고침하거나 브라우저를 껐다 켜도 남는다.
const STORAGE_KEY = 'cartItems'

// 수량은 1개부터 재고까지만
function fitQuantity(product, quantity) {
  return Math.min(Math.max(1, Math.floor(quantity) || 1), product.stock)
}

// 저장된 값이 없거나 망가졌으면 빈 목록. 지금 없거나 품절된 상품은 뺀다.
// 상품을 아직 못 불러왔으면 저장된 목록을 그대로 쓴다.
function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (!Array.isArray(saved)) return []
    const { status, products } = getProductState()
    if (status !== 'ready') return saved.filter((item) => item?.id)
    return products
      .filter((product) => product.stock > 0)
      .flatMap((product) => {
        const item = saved.find((savedItem) => savedItem?.id === product.id)
        return item ? [{ id: product.id, quantity: fitQuantity(product, item.quantity) }] : []
      })
  } catch {
    return []
  }
}

let cartItems = readCart()
const listeners = new Set()

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function getCart() {
  return cartItems
}

function updateCart(next) {
  cartItems = next
  listeners.forEach((listener) => listener())
}

function saveCart(next) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // 저장하지 못해도 지금 화면에서는 바뀐다
  }
  updateCart(next)
}

// 다른 탭에서 장바구니를 바꾸면 이 탭도 맞춘다 (key 가 null 이면 저장소 전체를 지운 것)
window.addEventListener('storage', (event) => {
  if (event.key === STORAGE_KEY || event.key === null) updateCart(readCart())
})

// 상품을 다 불러오면 지금 살 수 있는 상품만 남긴다
subscribeProducts(() => updateCart(readCart()))

// 장바구니에서 빼기
export function removeFromCart(id) {
  saveCart(cartItems.filter((item) => item.id !== id))
}

// 담기(1개) / 다시 누르면 빼기. 품절 상품은 담지 않는다.
export function toggleCart(product) {
  if (cartItems.some((item) => item.id === product.id)) removeFromCart(product.id)
  else if (product.stock > 0) saveCart([...cartItems, { id: product.id, quantity: 1 }])
}

// 수량 바꾸기
export function setCartQuantity(product, quantity) {
  saveCart(
    cartItems.map((item) =>
      item.id === product.id ? { ...item, quantity: fitQuantity(product, quantity) } : item,
    ),
  )
}

// 화면에서 장바구니 목록을 읽는다. 목록이 바뀌면 화면도 다시 그려진다.
export function useCart() {
  return useSyncExternalStore(subscribe, getCart)
}
