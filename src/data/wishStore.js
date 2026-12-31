import { useSyncExternalStore } from 'react'
import { getProductState, subscribeProducts } from './productStore.js'

// 찜한 상품 id 목록. 모든 card 의 하트와 GNB 찜 숫자가 이 목록 하나를 같이 본다.
// local storage 에 기억해서 새로고침하거나 브라우저를 껐다 켜도 남는다.
const STORAGE_KEY = 'wishIds'

// 저장된 값이 없거나 망가졌으면 빈 목록. 지금 없는 상품의 id 는 세지 않는다.
// 상품을 아직 못 불러왔으면 저장된 목록을 그대로 쓴다.
function readWishIds() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (!Array.isArray(saved)) return []
    const { status, products } = getProductState()
    if (status !== 'ready') return saved
    return products.map((product) => product.id).filter((id) => saved.includes(id))
  } catch {
    return []
  }
}

let wishIds = readWishIds()
const listeners = new Set()

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function getWishIds() {
  return wishIds
}

function updateWishIds(next) {
  wishIds = next
  listeners.forEach((listener) => listener())
}

// 다른 탭에서 찜을 바꾸면 이 탭도 맞춘다 (key 가 null 이면 저장소 전체를 지운 것)
window.addEventListener('storage', (event) => {
  if (event.key === STORAGE_KEY || event.key === null) updateWishIds(readWishIds())
})

// 상품을 다 불러오면 지금 있는 상품만 남긴다
subscribeProducts(() => updateWishIds(readWishIds()))

// 찜하기 / 찜 풀기
export function toggleWish(id) {
  const next = wishIds.includes(id)
    ? wishIds.filter((wishId) => wishId !== id)
    : [...wishIds, id]
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // 저장하지 못해도 지금 화면에서는 바뀐다
  }
  updateWishIds(next)
}

// 화면에서 찜 목록을 읽는다. 목록이 바뀌면 화면도 다시 그려진다.
export function useWishIds() {
  return useSyncExternalStore(subscribe, getWishIds)
}
